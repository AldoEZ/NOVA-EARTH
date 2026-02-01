import { useState } from 'react';
import { Map, PlusCircle, Bell, Award, TrendingUp, ShoppingBag, BookOpen, Menu, X, Droplet } from 'lucide-react';

import { ReportForm } from '@/app/components/ReportForm';
import { AlertsPanel } from '@/app/components/AlertsPanel';
import { RewardsPanel } from '@/app/components/RewardsPanel';
import { ImpactDashboard } from '@/app/components/ImpactDashboard';
import { Marketplace } from '@/app/components/Marketplace';
import { ResourcesPanel } from '@/app/components/ResourcesPanel';
import { Button } from '@/app/components/ui/button';
import { Toaster } from '@/app/components/ui/sonner';

import LoginComponent from './components/login';

import MapView from "./components/MapView";

import nedLogo from "../data/ned_logo.jpeg";

type View = 'map' | 'report' | 'alerts' | 'rewards' | 'impact' | 'marketplace' | 'resources';

const navigation = [
  { id: 'map' as View, icon: Map, label: 'Mapa', color: 'text-blue-600' },
  { id: 'report' as View, icon: PlusCircle, label: 'Reportar', color: 'text-green-600' },
  { id: 'alerts' as View, icon: Bell, label: 'Alertas', color: 'text-red-600' },
  { id: 'rewards' as View, icon: Award, label: 'Recompensas', color: 'text-purple-600' },
  { id: 'marketplace' as View, icon: ShoppingBag, label: 'Tienda', color: 'text-orange-600' },
  { id: 'impact' as View, icon: TrendingUp, label: 'Impacto', color: 'text-cyan-600' },
  { id: 'resources' as View, icon: BookOpen, label: 'Recursos', color: 'text-amber-600' }
];

export default function App() {
  const [currentView, setCurrentView] = useState<View>('map');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Estado de login: abre al iniciar la app
  const [loginOpen, setLoginOpen] = useState(true);
  // Guarda usuario minimal (puedes expandir)
  const [user, setUser] = useState<{ email: string } | null>(null);

  const renderView = () => {
    switch (currentView) {
      case 'map':
        return <MapView />;
      case 'report':
        return <ReportForm />;
      case 'alerts':
        return <AlertsPanel />;
      case 'rewards':
        return <RewardsPanel />;
      case 'impact':
        return <ImpactDashboard />;
      case 'marketplace':
        return <Marketplace />;
      case 'resources':
        return <ResourcesPanel />;
      default:
        return <MapView />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" />

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-white flex items-center justify-center border border-gray-200">
                <img
                  src={nedLogo}
                  alt="NED Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <h1 className="text-xl font-bold text-gray-900">Nova Earth</h1>
                <p className="text-xs text-gray-600 hidden sm:block">
                  Plataforma comunitaria para el cuidado del agua
                </p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                      isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? item.color : ''}`} />
                    <span className="text-sm">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <nav className="max-w-7xl mx-auto px-4 py-3 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                      isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? item.color : ''}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderView()}
      </main>

      {/* Login: abre al iniciar la app y se cierra sólo cuando onSuccess se dispara */}
      <LoginComponent
        open={loginOpen}
        onSuccess={(data) => { setUser({ email: data.email }); setLoginOpen(false); }}
      />

      {/* Quick Action Button (Mobile) */}
      <div className="lg:hidden fixed bottom-6 right-6 z-30">
        <Button
          size="lg"
          className="rounded-full shadow-2xl h-14 w-14 p-0"
          onClick={() => setCurrentView('report')}
        >
          <PlusCircle className="w-6 h-6" />
        </Button>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                {/* Logo NED */}
                <div className="w-8 h-8 rounded-lg overflow-hidden bg-white flex items-center justify-center border border-gray-200">
                  <img
                    src={nedLogo}
                    alt="NED Logo"
                    className="w-full h-full object-contain"
                  />
                </div>

                <h3 className="font-semibold">Nova Earth</h3>
              </div>

              <p className="text-sm text-gray-600">
                Plataforma comunitaria para la gestión inteligente del agua en la Ciudad de México
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Funcionalidades</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Reportes de problemas hídricos</li>
                <li>• Alertas tempranas por colonia</li>
                <li>• Sistema de incentivos y puntos</li>
                <li>• Impacto comunitario en tiempo real</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Patrocinadores potenciales</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Empresas con huella hídrica</li>
                <li>• Desarrolladoras inmobiliarias</li>
                <li>• Instituciones financieras (ESG)</li>
                <li>• Retail y consumo masivo</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
            <p>© 2026 Nova Earth.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
