import { Bell, AlertCircle, CheckCircle, TrendingUp, Calendar, Droplet, Info } from 'lucide-react';
import { mockColoniaAlerts } from '@/data/mock-data';
import { AlertLevel } from '@/types/water-action';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { useState } from 'react';

const alertLevelConfig: Record<AlertLevel, { 
  color: string; 
  bgColor: string; 
  icon: typeof CheckCircle;
  label: string;
  description: string;
}> = {
  green: {
    color: 'text-green-700',
    bgColor: 'bg-green-100 border-green-500',
    icon: CheckCircle,
    label: 'Normal',
    description: 'Servicio de agua funcionando normalmente'
  },
  yellow: {
    color: 'text-yellow-700',
    bgColor: 'bg-yellow-100 border-yellow-500',
    icon: AlertCircle,
    label: 'Vigilancia',
    description: 'Situación bajo observación, toma precauciones'
  },
  red: {
    color: 'text-red-700',
    bgColor: 'bg-red-100 border-red-500',
    icon: AlertCircle,
    label: 'Alerta',
    description: 'Situación crítica, toma acción inmediata'
  }
};

export function AlertsPanel() {
  const [selectedColonia, setSelectedColonia] = useState(mockColoniaAlerts[0].colonia);

  const currentAlert = mockColoniaAlerts.find(a => a.colonia === selectedColonia) || mockColoniaAlerts[0];
  const config = alertLevelConfig[currentAlert.level];
  const Icon = config.icon;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold mb-2">Semáforo Hídrico</h2>
        <p className="text-gray-600">
          Monitoreo en tiempo real del estado del agua en tu colonia
        </p>
      </div>

      {/* Colonia Selector */}
      <Card className="p-4">
        <Label className="text-sm font-semibold mb-2 block">Selecciona tu colonia</Label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {mockColoniaAlerts.map((alert) => (
            <button
              key={alert.colonia}
              onClick={() => setSelectedColonia(alert.colonia)}
              className={`p-3 rounded-lg border-2 transition-all text-left ${
                selectedColonia === alert.colonia
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold">{alert.colonia}</span>
                <div
                  className={`w-3 h-3 rounded-full ${
                    alert.level === 'green' ? 'bg-green-500' :
                    alert.level === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                />
              </div>
              <span className="text-xs text-gray-500">{alert.activeReports} reportes</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Main Alert Card */}
      <Card className={`border-4 ${config.bgColor}`}>
        <div className="p-6">
          <div className="flex items-start gap-4 mb-4">
            <div className={`p-3 rounded-full ${config.bgColor}`}>
              <Icon className={`w-8 h-8 ${config.color}`} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-2xl font-bold">{currentAlert.colonia}</h3>
                <Badge variant={
                  currentAlert.level === 'red' ? 'destructive' :
                  currentAlert.level === 'yellow' ? 'default' : 'outline'
                } className="text-xs">
                  {config.label}
                </Badge>
              </div>
              <p className="text-sm text-gray-600">{config.description}</p>
            </div>
          </div>

          {/* Reason */}
          <div className="mb-4 p-4 bg-white rounded-lg">
            <div className="flex items-start gap-2">
              <Info className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-sm font-semibold mb-1">¿Por qué este nivel?</p>
                <p className="text-sm text-gray-700">{currentAlert.reason}</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-white p-3 rounded-lg">
              <p className="text-xs text-gray-600 mb-1">Reportes activos</p>
              <p className="text-2xl font-bold">{currentAlert.activeReports}</p>
            </div>
            <div className="bg-white p-3 rounded-lg">
              <p className="text-xs text-gray-600 mb-1">Última actualización</p>
              <p className="text-sm font-semibold">
                {new Date(currentAlert.lastUpdated).toLocaleTimeString('es-MX', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <p className="font-semibold mb-3 flex items-center gap-2">
              <Droplet className="w-4 h-4" />
              Recomendaciones
            </p>
            <ul className="space-y-2">
              {currentAlert.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-2 text-sm bg-white p-3 rounded-lg">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    currentAlert.level === 'red' ? 'bg-red-100 text-red-600' :
                    currentAlert.level === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-green-100 text-green-600'
                  }`}>
                    {index + 1}
                  </div>
                  <span className="pt-0.5">{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Button */}
          <div className="mt-4 flex gap-2">
            <Button className="flex-1">
              <Bell className="w-4 h-4 mr-2" />
              Recibir alertas
            </Button>
            <Button variant="outline" className="flex-1">
              Compartir
            </Button>
          </div>
        </div>
      </Card>

      {/* Upcoming Alerts */}
      <Card className="p-4">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Próximas alertas preventivas
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold">Probable tandeo esta semana</p>
              <p className="text-xs text-gray-600 mt-1">
                Nivel de presas bajo + baja precipitación
              </p>
              <div className="flex items-center gap-2 mt-2">
                <TrendingUp className="w-3 h-3 text-yellow-600" />
                <span className="text-xs text-yellow-700">Confianza: 75%</span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <Info className="w-5 h-5 text-blue-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold">Mantenimiento programado</p>
              <p className="text-xs text-gray-600 mt-1">
                Corte de agua temporal el miércoles 5 de febrero
              </p>
              <div className="flex items-center gap-2 mt-2">
                <Calendar className="w-3 h-3 text-blue-600" />
                <span className="text-xs text-blue-700">6:00 AM - 2:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* All Colonias Overview */}
      <Card className="p-4">
        <h3 className="font-semibold mb-4">Vista general de colonias</h3>
        <div className="space-y-2">
          {mockColoniaAlerts.map((alert) => {
            const alertConfig = alertLevelConfig[alert.level];
            const AlertIcon = alertConfig.icon;
            return (
              <button
                key={alert.colonia}
                onClick={() => setSelectedColonia(alert.colonia)}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  alert.level === 'green' ? 'bg-green-100' :
                  alert.level === 'yellow' ? 'bg-yellow-100' : 'bg-red-100'
                }`}>
                  <AlertIcon className={`w-5 h-5 ${alertConfig.color}`} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{alert.colonia}</p>
                  <p className="text-xs text-gray-600">{alert.reason}</p>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="text-xs">
                    {alert.activeReports} reportes
                  </Badge>
                </div>
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function Label({ children, className, ...props }: { children: React.ReactNode; className?: string; [key: string]: any }) {
  return <label className={className} {...props}>{children}</label>;
}
