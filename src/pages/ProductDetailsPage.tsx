import React, { useState } from 'react';
import { ArrowLeft, Heart, Share2, Plus, Minus, ShoppingBag, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import { Product } from '../types/Product';
import { useCart } from '../context/CartContext';

interface ProductDetailsPageProps {
  product: Product | null;
  onBack: () => void;
}

const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({ product, onBack }) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const { dispatch } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <p className="text-xl text-neutral-600">Product not found</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }

    dispatch({
      type: 'ADD_ITEM',
      payload: { product, size: selectedSize, quantity }
    });

    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen pt-24 bg-cream-50">
      <div className="container mx-auto px-6">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-neutral-600 hover:text-maroon-600 transition-colors duration-200 mb-8"
        >
          <ArrowLeft size={20} />
          <span>Back to Products</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-200">
                <Heart size={20} className="text-maroon-600" />
              </button>
              <button className="absolute top-4 right-16 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-200">
                <Share2 size={20} className="text-maroon-600" />
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-neutral-800 mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-neutral-600">(124 reviews)</span>
              </div>
              <p className="text-4xl font-bold text-maroon-600">${product.price}</p>
            </div>

            <div>
              <p className="text-neutral-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-semibold text-neutral-800 mb-3">Size</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-lg font-medium transition-all duration-200 ${
                      selectedSize === size
                        ? 'border-maroon-600 bg-maroon-600 text-white'
                        : 'border-neutral-300 hover:border-maroon-300 hover:bg-neutral-50'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-semibold text-neutral-800 mb-3">Quantity</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-neutral-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-neutral-100 transition-colors duration-200"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-neutral-100 transition-colors duration-200"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <div className="text-lg font-semibold text-neutral-800">
                  Total: ${(product.price * quantity).toFixed(2)}
                </div>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                className={`w-full flex items-center justify-center space-x-2 py-4 rounded-full font-semibold transition-all duration-300 ${
                  isAddedToCart
                    ? 'bg-green-600 text-white'
                    : 'bg-maroon-600 text-white hover:bg-maroon-700 transform hover:scale-105'
                }`}
              >
                <ShoppingBag size={20} />
                <span>{isAddedToCart ? 'Added to Cart!' : 'Add to Cart'}</span>
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-200">
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Truck size={24} className="text-maroon-600" />
                </div>
                <p className="text-xs text-neutral-600">Free Shipping</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Shield size={24} className="text-maroon-600" />
                </div>
                <p className="text-xs text-neutral-600">2 Year Warranty</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <RotateCcw size={24} className="text-maroon-600" />
                </div>
                <p className="text-xs text-neutral-600">30 Day Returns</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;