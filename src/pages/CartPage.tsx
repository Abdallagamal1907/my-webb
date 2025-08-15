import React from 'react';
import { ArrowLeft, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartPageProps {
  onBack: () => void;
  onCheckout: () => void;
}

const CartPage: React.FC<CartPageProps> = ({ onBack, onCheckout }) => {
  const { state, dispatch } = useCart();

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const removeItem = (id: string, size: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: `${id}-${size}` });
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen pt-24 bg-cream-50">
        <div className="container mx-auto px-6">
          <button
            onClick={onBack}
            className="inline-flex items-center space-x-2 text-neutral-600 hover:text-maroon-600 transition-colors duration-200 mb-8"
          >
            <ArrowLeft size={20} />
            <span>Continue Shopping</span>
          </button>
          
          <div className="text-center py-16">
            <ShoppingBag size={64} className="text-neutral-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-neutral-800 mb-4">Your cart is empty</h2>
            <p className="text-neutral-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
            <button
              onClick={onBack}
              className="inline-flex items-center space-x-2 bg-maroon-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-maroon-700 transition-all duration-200"
            >
              <span>Start Shopping</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 bg-cream-50">
      <div className="container mx-auto px-6">
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-neutral-600 hover:text-maroon-600 transition-colors duration-200 mb-8"
        >
          <ArrowLeft size={20} />
          <span>Continue Shopping</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <h1 className="text-3xl font-bold text-neutral-800 mb-6">Shopping Cart</h1>
            
            {state.items.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex flex-col sm:flex-row gap-6">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full sm:w-24 h-32 sm:h-24 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-neutral-800">{item.name}</h3>
                      <button
                        onClick={() => removeItem(item.id, item.selectedSize)}
                        className="p-1 text-neutral-400 hover:text-red-500 transition-colors duration-200"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    
                    <p className="text-neutral-600 mb-2">Size: {item.selectedSize}</p>
                    <p className="text-lg font-bold text-maroon-600 mb-4">${item.price}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-neutral-300 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(0, item.quantity - 1))}
                          className="p-2 hover:bg-neutral-100 transition-colors duration-200"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-4 py-2 font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-neutral-100 transition-colors duration-200"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      
                      <div className="text-lg font-bold text-neutral-800">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl p-6 shadow-sm h-fit">
            <h2 className="text-xl font-bold text-neutral-800 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-neutral-600">Subtotal</span>
                <span className="font-medium">${state.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Tax</span>
                <span className="font-medium">${(state.total * 0.08).toFixed(2)}</span>
              </div>
              <div className="border-t border-neutral-200 pt-4">
                <div className="flex justify-between">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-lg font-bold text-maroon-600">
                    ${(state.total * 1.08).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
            
            <button
              onClick={onCheckout}
              className="w-full bg-maroon-600 text-white py-4 rounded-full font-semibold hover:bg-maroon-700 transition-all duration-200 transform hover:scale-105"
            >
              Proceed to Checkout
            </button>
            
            <p className="text-xs text-neutral-500 text-center mt-4">
              Secure checkout with 256-bit SSL encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;