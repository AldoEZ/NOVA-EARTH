import { useState } from 'react';
import { ShoppingCart, Star, Droplet, Filter, Tag } from 'lucide-react';
import { mockProducts, mockUserProgress } from '@/data/mock-data';
import { Product } from '@/types/water-action';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { toast } from 'sonner';

const categories = [
  { value: 'all', label: 'Todos los productos' },
  { value: 'ahorro', label: 'Ahorro de agua' },
  { value: 'deteccion', label: 'Detección de fugas' },
  { value: 'almacenamiento', label: 'Almacenamiento' },
  { value: 'captacion', label: 'Captación pluvial' }
];

export function Marketplace() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredProducts = selectedCategory === 'all'
    ? mockProducts
    : mockProducts.filter(p => p.category === selectedCategory);

  const handlePurchase = (product: Product, usePoints: boolean) => {
    if (usePoints) {
      if (!product.pointsPrice || mockUserProgress.totalPoints < product.pointsPrice) {
        toast.error('No tienes suficientes puntos');
        return;
      }
      toast.success(
        <div>
          <p className="font-semibold">¡Producto canjeado!</p>
          <p className="text-sm">Usaste {product.pointsPrice} puntos</p>
        </div>
      );
    } else {
      toast.success(
        <div>
          <p className="font-semibold">¡Agregado al carrito! 🛒</p>
          <p className="text-sm">{product.name}</p>
        </div>
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold mb-2">Tienda de Soluciones</h2>
          <p className="text-gray-600">
            Productos que te ayudan a ahorrar agua y detectar fugas
          </p>
        </div>
        <Card className="p-4 bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="flex items-center gap-3">
            <Star className="w-8 h-8 text-yellow-500" />
            <div>
              <p className="text-sm text-gray-600">Tus puntos</p>
              <p className="text-2xl font-bold text-blue-600">
                {mockUserProgress.totalPoints}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="w-4 h-4 text-gray-500" />
        {categories.map((cat) => (
          <Button
            key={cat.value}
            variant={selectedCategory === cat.value ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(cat.value)}
          >
            {cat.label}
          </Button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => {
          const canAfford = product.pointsPrice && mockUserProgress.totalPoints >= product.pointsPrice;
          
          return (
            <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              {/* Product Image */}
              <div className="h-48 bg-gray-100 relative overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-3 right-3 bg-white/90 backdrop-blur text-gray-900">
                  {product.category === 'ahorro' && '💧 Ahorro'}
                  {product.category === 'deteccion' && '🔍 Detección'}
                  {product.category === 'almacenamiento' && '🪣 Almacenamiento'}
                  {product.category === 'captacion' && '🌧️ Captación'}
                </Badge>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="font-semibold mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {product.description}
                </p>

                {/* Water Savings */}
                <div className="flex items-center gap-2 mb-4 p-2 bg-blue-50 rounded-lg">
                  <Droplet className="w-4 h-4 text-blue-600" />
                  <span className="text-xs font-semibold text-blue-900">
                    {product.waterSavings}
                  </span>
                </div>

                {/* Pricing */}
                <div className="border-t pt-4">
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-xs text-gray-600">Precio</p>
                      <p className="font-semibold text-lg">${product.price}</p>
                    </div>
                    {product.pointsPrice && (
                      <div>
                        <p className="text-xs text-gray-600">Con puntos</p>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <p className={`font-semibold text-lg ${canAfford ? 'text-green-600' : 'text-gray-400'}`}>
                            {product.pointsPrice}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handlePurchase(product, false)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-1" />
                      Comprar
                    </Button>
                    {product.pointsPrice && (
                      <Button 
                        size="sm"
                        disabled={!canAfford}
                        onClick={() => handlePurchase(product, true)}
                        className={canAfford ? 'bg-green-600 hover:bg-green-700' : ''}
                      >
                        <Star className="w-4 h-4 mr-1" />
                        Canjear
                      </Button>
                    )}
                  </div>

                  {product.pointsPrice && !canAfford && (
                    <p className="text-xs text-red-600 mt-2 text-center">
                      Faltan {product.pointsPrice - mockUserProgress.totalPoints} puntos
                    </p>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Special Offers */}
      <Card className="p-6 bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-300">
        <div className="flex items-start gap-4">
          <Tag className="w-8 h-8 text-orange-600" />
          <div className="flex-1">
            <h3 className="font-semibold mb-2 text-lg">🔥 Oferta de Temporada</h3>
            <p className="text-sm text-gray-700 mb-3">
              Productos seleccionados con 20% de descuento en puntos hasta fin de mes
            </p>
            <Badge variant="outline" className="bg-white">
              Válido hasta 28 de febrero
            </Badge>
          </div>
        </div>
      </Card>

      {/* Info Card */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold mb-3">¿Cómo ganar más puntos?</h3>
        <ul className="space-y-2 text-sm">
          <li className="flex items-start gap-2">
            <span className="text-blue-600">•</span>
            <span>Reporta problemas de agua y gana hasta 150 puntos por reporte verificado</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600">•</span>
            <span>Completa retos diarios y semanales de ahorro</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600">•</span>
            <span>Participa en competencias comunitarias</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600">•</span>
            <span>Comparte conocimiento y educa a otros usuarios</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
