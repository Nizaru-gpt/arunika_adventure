import React from 'react';
import { Heart, Star, ShoppingCart, Clock } from 'lucide-react';

const ProductCard = ({ 
  product, 
  isFavorite, 
  onToggleFavorite, 
  onAddToCart 
}) => {
  return (
    <div className="card-hover bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-[#DCD7C9]">
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        <button 
          onClick={() => onToggleFavorite(product.id)}
          className="absolute top-3 right-3 p-2 bg-white/80 rounded-full hover:bg-white transition-all"
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'text-red-500 fill-current' : 'text-[#3F4E4F]'}`} />
        </button>
        <div className="absolute bottom-3 left-3">
          <div className="flex items-center space-x-1 bg-white/90 px-2 py-1 rounded">
            <Star className="w-3 h-3 text-yellow-500 fill-current" />
            <span className="text-xs font-semibold">{product.rating}</span>
            <span className="text-xs text-gray-500">({product.reviews || 0})</span>
          </div>
        </div>
        
        {!product.inStock && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
            Stok Habis
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-[#2C3639]">{product.name}</h3>
          <span className="text-xs bg-[#DCD7C9] text-[#2C3639] px-2 py-1 rounded">{product.brand}</span>
        </div>
        <p className="text-[#3F4E4F] text-sm mb-3">{product.description}</p>
        
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-[#2C3639] mb-1">Fitur Utama:</h4>
          <ul className="text-xs text-[#3F4E4F] space-y-1">
            {product.features?.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-start">
                <span className="w-1 h-1 bg-[#A27B5C] rounded-full mt-2 mr-2 flex-shrink-0"></span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-[#3F4E4F]">Beli:</span>
            <span className="font-bold text-[#2C3639]">Rp {product.price.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-[#3F4E4F]">Sewa/hari:</span>
            <span className="font-bold text-[#A27B5C]">Rp {product.rentPrice.toLocaleString()}</span>
          </div>
        </div>

        <div className="space-y-2">
          <button 
            onClick={() => onAddToCart(product, 'buy')}
            disabled={!product.inStock}
            className={`w-full py-2 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all ${
              product.inStock 
                ? 'bg-[#2C3639] hover:bg-[#2C3639]/80 text-white' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{product.inStock ? 'Beli Sekarang' : 'Stok Habis'}</span>
          </button>
          <button 
            onClick={() => onAddToCart(product, 'rent', 3)}
            disabled={!product.inStock}
            className={`w-full py-2 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all ${
              product.inStock 
                ? 'bg-[#A27B5C] hover:bg-[#A27B5C]/80 text-white' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{product.inStock ? 'Sewa 3 Hari' : 'Tidak Tersedia'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;