import { Users, Clock, Package, ChevronRight } from 'lucide-react';

interface Product {
  name: string;
  price: number;
  originalPrice?: number;
  players: string;
  age: string;
  duration: string;
  description: string;
  condition?: string;
  image?: string;
}

interface ProductCardProps {
  product: Product;
  isDiscounted?: boolean;
  onSelect?: (product: Product) => void;
}

function ProductCard({ product, isDiscounted, onSelect }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-blue-100 hover:border-blue-300">
      {/* Imagen con overlay */}
      <div className="relative h-48 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center overflow-hidden">
        {product.image ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
        ) : (
          <Package className="w-20 h-20 text-blue-300 group-hover:scale-125 transition-transform duration-300" />
        )}
        
        {/* Badge de oferta */}
        <div className="absolute top-2 right-2 z-10">
          {isDiscounted && (
            <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
              ¡OFERTA!
            </div>
          )}
        </div>

        {/* Overlay oscuro */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/40 to-transparent group-hover:from-black/60 transition-all duration-300"></div>
      </div>

      {/* Contenido */}
      <div className="p-4">
        {/* Nombre */}
        <h3 className="text-lg font-bold text-blue-900 mb-2 line-clamp-2 group-hover:text-blue-700 transition-colors">
          {product.name}
        </h3>

        {/* Condición */}
        {product.condition && (
          <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full mb-2 font-semibold">
            {product.condition}
          </span>
        )}

        {/* Precio destacado */}
        <div className="mb-3 p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
          <p className="text-gray-600 text-xs font-semibold mb-0.5 uppercase tracking-wider">Precio</p>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-black text-blue-900">
              ${product.price.toLocaleString('es-CL')}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice.toLocaleString('es-CL')}
              </span>
            )}
          </div>
        </div>

        {/* Detalles del juego */}
        <div className="space-y-2 mb-4 pb-4 border-b border-gray-200 text-xs">
          <div className="flex items-center text-gray-700 hover:text-blue-900 transition-colors">
            <Users className="w-4 h-4 mr-2 text-blue-900 flex-shrink-0" />
            <span className="font-medium">{product.players}</span>
          </div>
          <div className="flex items-center text-gray-700 hover:text-blue-900 transition-colors">
            <Clock className="w-4 h-4 mr-2 text-green-600 flex-shrink-0" />
            <span className="font-medium">{product.duration}</span>
          </div>
          <div className="flex items-center text-gray-700 hover:text-blue-900 transition-colors">
            <span className="text-base mr-2">🎂</span>
            <span className="font-medium">Edad: {product.age}</span>
          </div>
        </div>

        {/* Descripción preview */}
        <p className="text-gray-600 text-xs leading-relaxed mb-3 line-clamp-2 h-10">
          {product.description}
        </p>

        {/* Botón Consultar */}
        <button
          onClick={() => onSelect?.(product)}
          className="w-full bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-800 hover:to-blue-700 text-white font-bold py-2.5 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-1 group/btn text-sm"
        >
          Consultar
          <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
