import { useState } from 'react';
import { Droplet, AlertTriangle, Waves, Trash2, Ban, DollarSign, MapPin, Camera, Send } from 'lucide-react';
import { ReportType, Severity } from '@/types/water-action';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Textarea } from '@/app/components/ui/textarea';
import { Label } from '@/app/components/ui/label';
import { toast } from 'sonner';

const reportTypes: { value: ReportType; icon: typeof Droplet; label: string; description: string }[] = [
  { value: 'leak', icon: Droplet, label: 'Fuga de agua', description: 'Fuga visible en tubería o calle' },
  { value: 'no-water', icon: AlertTriangle, label: 'Falta de agua', description: 'Sin agua o baja presión' },
  { value: 'dirty-water', icon: Waves, label: 'Agua sucia', description: 'Agua con color, olor o sedimentos' },
  { value: 'sewer', icon: Trash2, label: 'Alcantarilla tapada', description: 'Coladera obstruida o inundación' },
  { value: 'waste', icon: Ban, label: 'Desperdicio', description: 'Uso excesivo de agua' },
  { value: 'theft', icon: DollarSign, label: 'Toma clandestina', description: 'Robo de agua (anónimo)' }
];

export function ReportForm() {
  const [selectedType, setSelectedType] = useState<ReportType | null>(null);
  const [severity, setSeverity] = useState<Severity>('medium');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    address: '',
    colonia: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedType) {
      toast.error('Selecciona el tipo de reporte');
      return;
    }

    if (!formData.title || !formData.description || !formData.address) {
      toast.error('Completa todos los campos requeridos');
      return;
    }

    // Simulate successful report
    const points = severity === 'critical' ? 150 : severity === 'high' ? 100 : severity === 'medium' ? 75 : 50;
    
    toast.success(
      <div>
        <p className="font-semibold">¡Reporte enviado con éxito!</p>
        <p className="text-sm">Ganaste {points} puntos 🎉</p>
      </div>
    );

    // Reset form
    setSelectedType(null);
    setSeverity('medium');
    setFormData({ title: '', description: '', address: '', colonia: '' });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-2">Nuevo Reporte</h2>
        <p className="text-gray-600 mb-6">
          Ayuda a tu comunidad reportando problemas relacionados con el agua
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Report Type Selection */}
          <div>
            <Label className="text-base mb-3 block">Tipo de reporte *</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {reportTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = selectedType === type.value;
                return (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setSelectedType(type.value)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      isSelected 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Icon className={`w-6 h-6 mb-2 ${isSelected ? 'text-blue-600' : 'text-gray-600'}`} />
                    <p className="font-semibold text-sm">{type.label}</p>
                    <p className="text-xs text-gray-500 mt-1">{type.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedType && (
            <>
              {/* Severity Selection */}
              <div>
                <Label className="text-base mb-3 block">Severidad *</Label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { value: 'low' as Severity, label: 'Baja', color: 'border-green-500 bg-green-50 text-green-700' },
                    { value: 'medium' as Severity, label: 'Media', color: 'border-yellow-500 bg-yellow-50 text-yellow-700' },
                    { value: 'high' as Severity, label: 'Alta', color: 'border-orange-500 bg-orange-50 text-orange-700' },
                    { value: 'critical' as Severity, label: 'Crítica', color: 'border-red-500 bg-red-50 text-red-700' }
                  ].map((level) => (
                    <button
                      key={level.value}
                      type="button"
                      onClick={() => setSeverity(level.value)}
                      className={`p-3 rounded-lg border-2 font-semibold text-sm transition-all ${
                        severity === level.value ? level.color : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {level.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div>
                <Label htmlFor="title">Título del reporte *</Label>
                <Input
                  id="title"
                  placeholder="Ej: Fuga grande en la esquina"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="mt-1.5"
                />
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">Descripción *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe el problema con el mayor detalle posible..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="mt-1.5"
                />
              </div>

              {/* Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="address">Dirección *</Label>
                  <div className="relative mt-1.5">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <Input
                      id="address"
                      placeholder="Calle y número"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="colonia">Colonia</Label>
                  <Input
                    id="colonia"
                    placeholder="Ej: Roma Norte"
                    value={formData.colonia}
                    onChange={(e) => setFormData({ ...formData, colonia: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <Label>Foto *</Label>
                <div className="mt-1.5 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors cursor-pointer">
                  <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Haz clic para subir una foto</p>
                  <p className="text-xs text-gray-500 mt-1">Las fotos ayudan a verificar reportes más rápido</p>
                </div>
              </div>

              {/* Anonymous option for theft reports */}
              {selectedType === 'theft' && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <input type="checkbox" id="anonymous" className="rounded" defaultChecked />
                    <Label htmlFor="anonymous" className="cursor-pointer">
                      Reportar de forma anónima
                    </Label>
                  </div>
                  <p className="text-xs text-amber-700">
                    Tu identidad estará protegida. Este tipo de reportes requieren verificación adicional.
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1" size="lg">
                  <Send className="w-4 h-4 mr-2" />
                  Enviar Reporte
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setSelectedType(null);
                    setFormData({ title: '', description: '', address: '', colonia: '' });
                  }}
                  size="lg"
                >
                  Cancelar
                </Button>
              </div>

              {/* Points Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900">
                  <span className="font-semibold">Ganarás puntos</span> por este reporte. 
                  Los reportes verificados ganan el doble de puntos.
                </p>
              </div>
            </>
          )}
        </form>
      </Card>
    </div>
  );
}
