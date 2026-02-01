import { useState } from 'react';
import { Book, Phone, MapPin, AlertCircle, Wrench, HelpCircle, CheckCircle, Search } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';

const guides = [
  {
    id: '1',
    icon: AlertCircle,
    title: '¿Qué hacer si no hay agua?',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    steps: [
      'Verifica que no sea un corte programado en la app',
      'Revisa tu tinaco o cisterna',
      'Contacta a tus vecinos para confirmar',
      'Reporta en la app si es un problema generalizado',
      'Llama al SACMEX: 5654-3210'
    ]
  },
  {
    id: '2',
    icon: Wrench,
    title: '¿Cómo detectar una fuga en casa?',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    steps: [
      'Cierra todas las llaves y asegúrate de que nadie use agua',
      'Anota el número actual de tu medidor',
      'Espera 1 hora sin usar agua',
      'Revisa el medidor de nuevo',
      'Si cambió, tienes una fuga. Revisa WC, llaves y tuberías'
    ]
  },
  {
    id: '3',
    icon: AlertCircle,
    title: '¿Qué hacer si el agua sale sucia?',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    steps: [
      'NO la uses para beber o cocinar',
      'Deja correr el agua 2-3 minutos',
      'Si persiste, reporta inmediatamente en la app',
      'Usa agua embotellada mientras se resuelve',
      'Documenta con fotos para el reporte'
    ]
  },
  {
    id: '4',
    icon: Wrench,
    title: '¿Cómo reportar una fuga en la calle?',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    steps: [
      'Toma una foto clara de la fuga',
      'Marca la ubicación exacta en el mapa',
      'Describe la severidad (pequeña, mediana, grande)',
      'Envía el reporte en la app',
      'Comparte con vecinos para que confirmen'
    ]
  }
];

const emergencyContacts = [
  { name: 'SACMEX (Sistema de Aguas)', phone: '55-8957-4950', description: 'Reportes de fugas y falta de agua' },
  { name: 'Emergencias', phone: '911', description: 'Emergencias de todo tipo.' },
  { name: 'Locatel', phone: '55-5658-1111', description: 'Información general y quejas' },
  { name: 'Pipas de emergencia', phone: '55-5654-3210', description: 'Solicitud de pipas en caso de desabasto' }
];

const waterPoints = [
  { name: 'Centro de Distribución Roma', address: 'Av. Álvaro Obregón 123', colonia: 'Roma Norte', type: 'Permanente' },
  { name: 'Pipa Móvil Condesa', address: 'Parque México', colonia: 'Condesa', type: 'Temporal' },
  { name: 'Centro Comunitario Polanco', address: 'Calle Arquímedes 45', colonia: 'Polanco', type: 'Permanente' },
  { name: 'Alcaldía Cuauhtémoc', address: 'Aldama y Mina s/n', colonia: 'Buenavista', type: 'Emergencias' }
];

export function ResourcesPanel() {
  const [selectedGuide, setSelectedGuide] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGuides = guides.filter(guide =>
    guide.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentGuide = selectedGuide ? guides.find(g => g.id === selectedGuide) : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold mb-2">Recursos y Ayuda</h2>
        <p className="text-gray-600">
          Guías prácticas, contactos de emergencia y puntos de apoyo
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
        <Input
          placeholder="Busca una guía..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Quick Action Guides */}
      <div>
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Book className="w-5 h-5" />
          Guías de Acción Rápida
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredGuides.map((guide) => {
            const Icon = guide.icon;
            const isSelected = selectedGuide === guide.id;
            
            return (
              <Card
                key={guide.id}
                className={`p-4 cursor-pointer transition-all ${
                  isSelected ? 'ring-2 ring-blue-500 shadow-lg' : 'hover:shadow-md'
                }`}
                onClick={() => setSelectedGuide(isSelected ? null : guide.id)}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${guide.bgColor}`}>
                    <Icon className={`w-6 h-6 ${guide.color}`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">{guide.title}</h4>
                    <p className="text-xs text-gray-600">
                      {isSelected ? 'Haz clic para cerrar' : 'Haz clic para ver los pasos'}
                    </p>
                  </div>
                </div>

                {isSelected && (
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm font-semibold mb-3 text-gray-700">Pasos a seguir:</p>
                    <ol className="space-y-2">
                      {guide.steps.map((step, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${guide.bgColor} ${guide.color} font-semibold text-xs`}>
                            {index + 1}
                          </div>
                          <span className="pt-0.5">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>

      {/* Leak Detector Tool */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-300">
        <div className="flex items-start gap-4 mb-4">
          <div className="p-3 bg-blue-600 rounded-lg">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-2">Detector de Fugas en Casa</h3>
            <p className="text-sm text-gray-700 mb-4">
              Responde estas preguntas para saber si tienes una fuga oculta
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-white p-4 rounded-lg">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" className="mt-1" />
              <div>
                <p className="font-semibold text-sm">¿Tu recibo de agua ha aumentado sin razón?</p>
                <p className="text-xs text-gray-600">Aumento de más del 20% sin cambiar hábitos</p>
              </div>
            </label>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" className="mt-1" />
              <div>
                <p className="font-semibold text-sm">¿Oyes agua corriendo cuando todo está cerrado?</p>
                <p className="text-xs text-gray-600">Especialmente en la noche o madrugada</p>
              </div>
            </label>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" className="mt-1" />
              <div>
                <p className="font-semibold text-sm">¿Tu WC se rellena solo ocasionalmente?</p>
                <p className="text-xs text-gray-600">Incluso sin usar el baño</p>
              </div>
            </label>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" className="mt-1" />
              <div>
                <p className="font-semibold text-sm">¿Hay manchas de humedad en paredes o pisos?</p>
                <p className="text-xs text-gray-600">Sin causa aparente como lluvia</p>
              </div>
            </label>
          </div>
        </div>

        <Button className="w-full mt-4" size="lg">
          <CheckCircle className="w-4 h-4 mr-2" />
          Analizar Resultados
        </Button>
      </Card>

      {/* Emergency Contacts */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5" />
          Contactos de Emergencia
        </h3>
        <div className="space-y-3">
          {emergencyContacts.map((contact, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <Phone className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold text-sm">{contact.name}</p>
                <p className="text-xs text-gray-600 mb-2">{contact.description}</p>
                <a 
                  href={`tel:${contact.phone}`}
                  className="text-blue-600 font-semibold text-sm hover:underline"
                >
                  {contact.phone}
                </a>
              </div>
              <Button size="sm" variant="outline">
                Llamar
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Water Distribution Points */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Puntos de Abastecimiento Cercanos
        </h3>
        <div className="space-y-3">
          {waterPoints.map((point, index) => (
            <div key={index} className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <MapPin className="w-5 h-5 text-green-600 mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-sm">{point.name}</p>
                  <Badge variant="outline" className="text-xs">
                    {point.type}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600">{point.address}</p>
                <p className="text-xs text-gray-500">{point.colonia}</p>
              </div>
              <Button size="sm" variant="outline">
                <MapPin className="w-4 h-4 mr-1" />
                Ver mapa
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Tips Card */}
      <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
        <h3 className="font-semibold mb-3">💡 Consejos Rápidos</h3>
        <ul className="space-y-2 text-sm">
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
            <span>Almacena siempre 2-3 días de agua de reserva en casa</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
            <span>Revisa tu medidor mensualmente para detectar fugas ocultas</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
            <span>Reporta fugas inmediatamente, cada minuto cuenta</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
            <span>Mantente informado con las alertas de tu colonia</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
