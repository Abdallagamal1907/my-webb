import React from 'react';
import { Eye, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types/Product';

interface ProductCardProps {
  product: Product;
  onViewProduct: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewProduct, onAddToCart }) => {
  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4">
          <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-white hover:scale-110">
            <Heart size={16} className="text-maroon-600" />
          </button>
        </div>
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex space-x-3">
            <button
              onClick={() => onViewProduct(product)}
              className="p-3 bg-white rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-200 hover:scale-110"
            >
              <Eye size={18} className="text-maroon-600" />
            </button>
            {onAddToCart && (
              <button
                onClick={() => onAddToCart(product)}
                className="p-3 bg-maroon-600 text-white rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-maroon-700 hover:scale-110"
              >
                <ShoppingCart size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-neutral-800 group-hover:text-maroon-600 transition-colors duration-200 line-clamp-2">
            {product.name}
          </h3>
        </div>
        <p className="text-2xl font-bold text-maroon-600 mb-4">
          ${product.price}
        </p>
        <button
          onClick={() => onViewProduct(product)}
          className="w-full bg-neutral-900 text-white py-3 rounded-full font-medium hover:bg-maroon-600 transition-all duration-200 transform hover:scale-105"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProductCard;