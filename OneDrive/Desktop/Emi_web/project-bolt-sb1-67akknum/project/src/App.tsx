import { ShoppingCart, Package, Truck, X, Mail, Phone, Sparkles, Star, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import ProductCard from './components/ProductCard';
import { products } from './data/products';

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

function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

      <header className="relative z-20 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white shadow-2xl">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white/10 rounded-full backdrop-blur-sm">
                <Package className="w-10 h-10" />
              </div>
              <div>
                <h1 className="text-5xl font-black bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">Kari Games</h1>
                <p className="text-blue-200 text-lg font-light">De San Fernando al mundo</p>
              </div>
            </div>
            <div className="p-3 bg-white/10 rounded-full backdrop-blur-sm hover:bg-white/20 transition-colors">
              <ShoppingCart className="w-8 h-8" />
            </div>
          </div>
        </div>
      </header>

      <style>{`
        @keyframes bounce-down {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(12px);
          }
        }
        .animate-bounce-down {
          animation: bounce-down 2s infinite;
        }
      `}</style>

      <section className="relative z-10 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-32 overflow-hidden">
        {/* Decorative stars */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <Star key={i} className="absolute w-6 h-6 text-white" style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }} />
          ))}
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex justify-center mb-6">
            <Sparkles className="w-12 h-12 text-yellow-300 animate-spin" />
          </div>
          <h2 className="text-6xl font-black mb-6 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent drop-shadow-lg">
            Bienvenidos a Kari Games
          </h2>
          <p className="text-2xl text-blue-100 max-w-2xl mx-auto font-light leading-relaxed mb-12">
            Descubre nuestra selección premium de juegos de mesa para toda la familia.
            Nuevos, sellados y listos para disfrutar momentos inolvidables.
          </p>
          
          {/* Flecha animada indicando scroll */}
          <div className="flex justify-center">
            <ChevronDown className="w-10 h-10 text-yellow-300 animate-bounce-down" />
          </div>
        </div>
      </section>

      <section className="relative z-10 container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-500 p-8 mb-16 rounded-2xl shadow-lg backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-green-100 rounded-full">
              <Truck className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <p className="text-green-900 font-bold text-lg">
                🚚 Entregas gratis en San Fernando • 🌍 Envíos disponibles a todo Chile
              </p>
              <p className="text-green-700 text-sm mt-1">Recibe tus juegos de forma segura y rápida</p>
            </div>
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-blue-900 mb-2 bg-gradient-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent">
            Nuestro Catálogo
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-900 to-blue-700 mx-auto rounded-full"></div>
        </div>

        {/* Juegos Nuevos */}
        <div className="mb-20">
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-2 bg-blue-900 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-4xl font-bold text-blue-900">Juegos Nuevos y Sellados</h3>
            <div className="flex-grow h-1 bg-gradient-to-r from-blue-900 to-transparent rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.new.map((product, index) => (
              <div key={index} className="transform hover:scale-105 transition-transform duration-300">
                <ProductCard product={product} onSelect={setSelectedProduct} />
              </div>
            ))}
          </div>
        </div>

        {/* Ofertas Especiales */}
        <div>
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-2 bg-red-600 rounded-lg">
              <Star className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-4xl font-bold text-red-600">Ofertas Especiales</h3>
            <div className="flex-grow h-1 bg-gradient-to-r from-red-600 to-transparent rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.discounted.map((product, index) => (
              <div key={index} className="transform hover:scale-105 transition-transform duration-300">
                <ProductCard product={product} isDiscounted onSelect={setSelectedProduct} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal elegante de detalles del producto */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[95vh] overflow-y-auto border border-blue-200">
            {/* Encabezado con imagen */}
            <div className="relative h-96 bg-gradient-to-br from-blue-900 to-blue-800 overflow-hidden">
              {selectedProduct.image && (
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              )}
              {/* Overlay oscuro */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent"></div>
              
              {/* Botón cerrar */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-200 transform hover:scale-110"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Título sobre imagen */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h2 className="text-4xl font-black text-white drop-shadow-lg">{selectedProduct.name}</h2>
              </div>
            </div>

            {/* Contenido principal */}
            <div className="p-8">
              {/* Descripción */}
              <div className="mb-10 pb-10 border-b-2 border-gray-200">
                <h3 className="text-2xl font-bold text-blue-900 mb-3">Descripción</h3>
                <p className="text-gray-700 leading-relaxed text-lg">{selectedProduct.description}</p>
              </div>

              {/* CONTACTO PRIMERO */}
              <div className="mb-10 pb-10 border-b-2 border-blue-200 bg-gradient-to-r from-blue-50 to-white p-6 rounded-xl">
                <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                  <Mail className="w-7 h-7 text-blue-900" />
                  Contacto
                </h3>
                <div className="space-y-3">
                  <a
                    href="mailto:contacto@karigames.cl"
                    className="flex items-center space-x-4 p-4 bg-white rounded-lg hover:bg-blue-100 transition-all duration-200 border-2 border-blue-300 hover:border-blue-500 shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    <div className="text-3xl">📧</div>
                    <div>
                      <p className="text-gray-600 text-sm font-semibold">Email</p>
                      <p className="text-blue-900 font-bold text-lg">contacto@karigames.cl</p>
                    </div>
                  </a>
                  <a
                    href="tel:+56987654321"
                    className="flex items-center space-x-4 p-4 bg-white rounded-lg hover:bg-blue-100 transition-all duration-200 border-2 border-green-300 hover:border-green-500 shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    <div className="text-3xl">📱</div>
                    <div>
                      <p className="text-gray-600 text-sm font-semibold">Celular</p>
                      <p className="text-blue-900 font-bold text-lg">+56 9 8765 4321</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* PRECIO SEGUNDO */}
              <div className="mb-10 pb-10 border-b-2 border-blue-200 bg-gradient-to-r from-yellow-50 to-white p-6 rounded-xl">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Precio</h3>
                <div className="flex items-center justify-between">
                  <span className="text-6xl font-black text-blue-900">
                    ${selectedProduct.price.toLocaleString('es-CL')}
                  </span>
                  {selectedProduct.originalPrice && (
                    <span className="text-2xl text-gray-400 line-through">
                      ${selectedProduct.originalPrice.toLocaleString('es-CL')}
                    </span>
                  )}
                </div>
              </div>

              {/* DATOS DEL JUEGO AL FINAL */}
              <div className="bg-gradient-to-r from-blue-50 to-white p-6 rounded-xl border-2 border-blue-200">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">Información del Juego</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-900 hover:shadow-lg transition-shadow">
                    <p className="text-gray-600 text-sm font-semibold mb-2">👥 Jugadores</p>
                    <p className="text-blue-900 font-bold text-lg">{selectedProduct.players}</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500 hover:shadow-lg transition-shadow">
                    <p className="text-gray-600 text-sm font-semibold mb-2">🎂 Edad</p>
                    <p className="text-blue-900 font-bold text-lg">{selectedProduct.age}</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500 hover:shadow-lg transition-shadow">
                    <p className="text-gray-600 text-sm font-semibold mb-2">⏱️ Duración</p>
                    <p className="text-blue-900 font-bold text-lg">{selectedProduct.duration}</p>
                  </div>
                </div>
              </div>

              {/* Botón cerrar al final */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="w-full mt-8 bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-800 hover:to-blue-700 text-white font-bold py-4 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg text-lg"
              >
                Cerrar Detalles
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="relative z-10 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white py-12 mt-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Package className="w-8 h-8" />
            <h3 className="text-3xl font-black">Kari Games</h3>
          </div>
          <p className="text-blue-200 mb-2 text-lg">Tu tienda de juegos de mesa de confianza</p>
          <p className="text-blue-300">San Fernando • Chile 🎲</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
