import { useEffect, useMemo, useRef, useState } from "react";
import mapboxgl, { LngLatBoundsLike, Map as MapboxMap, Marker } from "mapbox-gl";

import {
  Droplet,
  AlertTriangle,
  Waves,
  Trash2,
  Ban,
  DollarSign,
  MapPin,
  TrendingUp,
  Filter,
} from "lucide-react";

import { Report, ReportType } from "@/types/water-action";
import { mockReports } from "@/data/mock-data";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";

import "mapbox-gl/dist/mapbox-gl.css";

// Límites CDMX
const CDMX_BOUND: [[number, number], [number, number]] = [
  [-99.347406, 19.607522],
  [-98.953115, 19.186692],
];

// Centro CDMX
const CDMX_CENTER: [number, number] = [19.4326, -99.1332];

const reportTypeConfig: Record<
  ReportType,
  { icon: typeof Droplet; label: string; color: string }
> = {
  leak: { icon: Droplet, label: "Fuga", color: "#3b82f6" },
  "no-water": { icon: AlertTriangle, label: "Sin agua", color: "#ef4444" },
  "dirty-water": { icon: Waves, label: "Agua sucia", color: "#f59e0b" },
  sewer: { icon: Trash2, label: "Alcantarilla", color: "#a855f7" },
  waste: { icon: Ban, label: "Desperdicio", color: "#f97316" },
  theft: { icon: DollarSign, label: "Robo", color: "#6b7280" },
};

const severityColors = {
  low: "#22c55e",
  medium: "#eab308",
  high: "#f97316",
  critical: "#dc2626",
};

function getSeverityLabel(severity: string) {
  switch (severity) {
    case "critical":
      return "Crítico";
    case "high":
      return "Alto";
    case "medium":
      return "Medio";
    default:
      return "Bajo";
  }
}

// Marcador HTML para Mapbox (similar a tu icono de Leaflet)
function createMarkerElement(type: ReportType, severity: string) {
  const config = reportTypeConfig[type];
  const color = config.color;
  const borderColor = severityColors[severity as keyof typeof severityColors] ?? "#999";

  const el = document.createElement("div");
  el.style.width = "40px";
  el.style.height = "40px";
  el.style.backgroundColor = color;
  el.style.border = `4px solid ${borderColor}`;
  el.style.borderRadius = "999px";
  el.style.display = "flex";
  el.style.alignItems = "center";
  el.style.justifyContent = "center";
  el.style.boxShadow = "0 4px 6px rgba(0,0,0,0.3)";
  el.style.cursor = "pointer";

  // Icono simple en SVG (gota por defecto)
  el.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
      ${getIconPath(type)}
    </svg>
  `;

  return el;
}

function getIconPath(type: ReportType): string {
  switch (type) {
    case "leak":
      return '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>';
    case "no-water":
      return '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>';
    case "dirty-water":
      return '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>';
    case "sewer":
      return '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>';
    case "waste":
      return '<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>';
    case "theft":
      return '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>';
    default:
      return "";
  }
}

export default function MapView() {
  const mapContainer = useRef<HTMLDivElement | null>(null);

  const mapRef = useRef<MapboxMap | null>(null);
  const markersRef = useRef<Marker[]>([]);

  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [filterType, setFilterType] = useState<ReportType | "all">("all");

  const filteredReports = useMemo(() => {
    return filterType === "all"
      ? mockReports
      : mockReports.filter((r) => r.type === filterType);
  }, [filterType]);

  // Centro promedio (como en tu Leaflet)
  const mapCenter = useMemo(() => {
    if (filteredReports.length === 0) return CDMX_CENTER;

    const avgLat =
      filteredReports.reduce((sum, r) => sum + r.location.lat, 0) /
      filteredReports.length;

    const avgLng =
      filteredReports.reduce((sum, r) => sum + r.location.lng, 0) /
      filteredReports.length;

    return [avgLat, avgLng] as [number, number];
  }, [filteredReports]);

  // 1) Inicializa Mapbox
  useEffect(() => {
    if (!mapContainer.current) return;
    if (mapRef.current) return; // evita doble render en StrictMode

    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      bounds: CDMX_BOUND as LngLatBoundsLike,
      fitBoundsOptions: { padding: 40 },
      minZoom: 10,
    });

    mapRef.current = map;

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // 2) Actualiza marcadores cuando cambian los filtros
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Limpia marcadores anteriores
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // Crea marcadores nuevos
    filteredReports.forEach((report) => {
      const el = createMarkerElement(report.type, report.severity);

      el.addEventListener("click", () => {
        setSelectedReport(report);
      });

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat([report.location.lng, report.location.lat])
        .addTo(map);

      markersRef.current.push(marker);
    });
  }, [filteredReports]);

  // 3) Mover el mapa al centro de reportes filtrados
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    map.flyTo({
      center: [mapCenter[1], mapCenter[0]], // Mapbox usa [lng, lat]
      zoom: Math.max(map.getZoom(), 12),
      essential: true,
    });
  }, [mapCenter]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
      {/* MAPA */}
      <div className="lg:col-span-2 relative">
        <Card className="h-[600px] overflow-hidden relative">
          {/* Filter buttons */}
          <div className="absolute top-4 right-4 z-[10] flex flex-wrap gap-2 max-w-xs bg-white/95 backdrop-blur p-2 rounded-lg shadow-lg">
            <Button
              variant={filterType === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterType("all")}
              className="text-xs"
            >
              <Filter className="w-3 h-3 mr-1" />
              Todos
            </Button>

            {Object.entries(reportTypeConfig).map(([type, config]) => {
              const Icon = config.icon;
              return (
                <Button
                  key={type}
                  variant={filterType === type ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterType(type as ReportType)}
                  className="text-xs"
                >
                  <Icon className="w-3 h-3 mr-1" />
                  {config.label}
                </Button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 z-[10] bg-white/95 backdrop-blur px-3 py-2 rounded-lg shadow-lg">
            <p className="text-xs font-semibold mb-1">Severidad</p>
            <div className="flex gap-2">
              <div className="flex items-center gap-1">
                <div
                  className="w-3 h-3 rounded-full border-2"
                  style={{ borderColor: severityColors.low }}
                />
                <span className="text-xs">Baja</span>
              </div>
              <div className="flex items-center gap-1">
                <div
                  className="w-3 h-3 rounded-full border-2"
                  style={{ borderColor: severityColors.medium }}
                />
                <span className="text-xs">Media</span>
              </div>
              <div className="flex items-center gap-1">
                <div
                  className="w-3 h-3 rounded-full border-2"
                  style={{ borderColor: severityColors.high }}
                />
                <span className="text-xs">Alta</span>
              </div>
              <div className="flex items-center gap-1">
                <div
                  className="w-3 h-3 rounded-full border-2"
                  style={{ borderColor: severityColors.critical }}
                />
                <span className="text-xs">Crítica</span>
              </div>
            </div>
          </div>

          {/* Contenedor Mapbox */}
          <div ref={mapContainer} className="h-full w-full" />
        </Card>
      </div>

      {/* SIDEBAR */}
      <div className="overflow-y-auto">
        {selectedReport ? (
          <Card className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                {(() => {
                  const config = reportTypeConfig[selectedReport.type];
                  const Icon = config.icon;

                  return (
                    <div
                      className="p-2 rounded-lg"
                      style={{ backgroundColor: config.color + "20" }}
                    >
                      <Icon className="w-5 h-5" style={{ color: config.color }} />
                    </div>
                  );
                })()}

                <div>
                  <h3 className="font-semibold">{selectedReport.title}</h3>
                  <Badge
                    variant={
                      selectedReport.severity === "critical"
                        ? "destructive"
                        : selectedReport.severity === "high"
                        ? "default"
                        : selectedReport.severity === "medium"
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {getSeverityLabel(selectedReport.severity)}
                  </Badge>
                </div>
              </div>

              <Button variant="ghost" size="sm" onClick={() => setSelectedReport(null)}>
                ✕
              </Button>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-1">Descripción</p>
                <p className="text-sm">{selectedReport.description}</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Ubicación</p>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div className="text-sm">
                    <p>{selectedReport.location.address}</p>
                    <p className="text-gray-600">{selectedReport.location.colonia}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-600">Reportado por</p>
                  <p className="font-medium">{selectedReport.reportedBy}</p>
                </div>
                <div>
                  <p className="text-gray-600">Estado</p>
                  <Badge variant="outline">
                    {selectedReport.status === "pending"
                      ? "Pendiente"
                      : selectedReport.status === "verified"
                      ? "Verificado"
                      : selectedReport.status === "in-progress"
                      ? "En proceso"
                      : "Resuelto"}
                  </Badge>
                </div>
              </div>

              {selectedReport.estimatedLiters && (
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Droplet className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-600">Pérdida estimada</p>
                      <p className="font-semibold text-blue-900">
                        {selectedReport.estimatedLiters.toLocaleString()} litros
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    {selectedReport.upvotes} personas confirmaron
                  </span>
                </div>
                <Button size="sm" variant="outline">
                  Confirmar
                </Button>
              </div>

              <div className="flex gap-2 pt-2">
                <Button className="flex-1">Reportar actualización</Button>
                <Button variant="outline" className="flex-1">
                  Compartir
                </Button>
              </div>
            </div>
          </Card>
        ) : (
          <Card className="p-6 text-center">
            <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Selecciona un reporte</h3>
            <p className="text-sm text-gray-600">
              Haz clic en cualquier marcador del mapa para ver los detalles
            </p>

            <div className="mt-4 text-left space-y-2">
              <p className="text-xs font-semibold text-gray-700">Reportes activos</p>

              {filteredReports.slice(0, 3).map((report) => {
                const config = reportTypeConfig[report.type];
                const Icon = config.icon;

                return (
                  <button
                    key={report.id}
                    onClick={() => setSelectedReport(report)}
                    className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors text-left"
                  >
                    <div
                      className="p-1.5 rounded"
                      style={{ backgroundColor: config.color + "20" }}
                    >
                      <Icon className="w-4 h-4" style={{ color: config.color }} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{report.title}</p>
                      <p className="text-xs text-gray-500">{report.location.colonia}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
