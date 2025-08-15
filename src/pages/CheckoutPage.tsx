import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Lock, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Customer } from '../types/Product';

interface CheckoutPageProps {
  onBack: () => void;
  onOrderComplete: (customer: Customer) => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ onBack, onOrderComplete }) => {
  const { state } = useCart();
  const [customer, setCustomer] = useState<Customer>({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onOrderComplete(customer);
  };

  const isFormValid = customer.name && customer.email && customer.phone && customer.address;

  return (
    <div className="min-h-screen pt-24 bg-cream-50">
      <div className="container mx-auto px-6">
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-neutral-600 hover:text-maroon-600 transition-colors duration-200 mb-8"
        >
          <ArrowLeft size={20} />
          <span>Back to Cart</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Customer Information */}
          <div>
            <h1 className="text-3xl font-bold text-neutral-800 mb-8">Checkout</h1>
            
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="flex items-center space-x-2 mb-6">
                <Lock size={20} className="text-green-600" />
                <span className="text-sm text-green-600 font-medium">Secure Checkout</span>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:border-maroon-500 focus:outline-none transition-colors duration-200"
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:border-maroon-500 focus:outline-none transition-colors duration-200"
                    placeholder="Enter your email address"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:border-maroon-500 focus:outline-none transition-colors duration-200"
                    placeholder="Enter your phone number"
                  />
                </div>
                
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-neutral-700 mb-2">
                    Shipping Address *
                  </label>
                  <textarea
                    id="address"
                    required
                    rows={3}
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:border-maroon-500 focus:outline-none transition-colors duration-200 resize-none"
                    placeholder="Enter your complete shipping address"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={!isFormValid || isProcessing}
                  className="w-full flex items-center justify-center space-x-2 bg-maroon-600 text-white py-4 rounded-full font-semibold hover:bg-maroon-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard size={20} />
                      <span>Complete Order</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
              <h2 className="text-xl font-bold text-neutral-800 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {state.items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between items-center py-2">
                    <div className="flex-1">
                      <h3 className="font-medium text-neutral-800">{item.name}</h3>
                      <p className="text-sm text-neutral-600">Size: {item.selectedSize} • Qty: {item.quantity}</p>
                    </div>
                    <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div className="space-y-2 border-t border-neutral-200 pt-4">
                <div className="flex justify-between">
                  <span className="text-neutral-600">Subtotal</span>
                  <span>${state.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Tax</span>
                  <span>${(state.total * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t border-neutral-200">
                  <span>Total</span>
                  <span className="text-maroon-600">${(state.total * 1.08).toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            {/* Security Features */}
            <div className="bg-neutral-100 rounded-2xl p-6">
              <h3 className="font-semibold text-neutral-800 mb-4">Secure Payment</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Check size={16} className="text-green-600" />
                  <span className="text-sm text-neutral-600">SSL Encrypted Checkout</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check size={16} className="text-green-600" />
                  <span className="text-sm text-neutral-600">30-Day Money Back Guarantee</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check size={16} className="text-green-600" />
                  <span className="text-sm text-neutral-600">Free Shipping & Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;