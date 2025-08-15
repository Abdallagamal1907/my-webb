import React from 'react';
import { CheckCircle, Download, Home, Package } from 'lucide-react';
import { Customer } from '../types/Product';
import { useCart } from '../context/CartContext';

interface OrderConfirmationPageProps {
  customer: Customer;
  onBackToHome: () => void;
}

const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({ customer, onBackToHome }) => {
  const { state, dispatch } = useCart();
  const orderNumber = `ORD-${Date.now().toString().slice(-6)}`;

  React.useEffect(() => {
    // Clear cart after successful order
    dispatch({ type: 'CLEAR_CART' });
  }, [dispatch]);

  return (
    <div className="min-h-screen pt-24 bg-cream-50">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-2xl p-8 shadow-sm mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} className="text-green-600" />
            </div>
            
            <h1 className="text-3xl font-bold text-neutral-800 mb-4">Order Confirmed!</h1>
            <p className="text-lg text-neutral-600 mb-6">
              Thank you for your order. We'll send you a confirmation email shortly.
            </p>
            
            <div className="bg-neutral-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-neutral-600 mb-1">Order Number</p>
              <p className="font-mono font-bold text-lg text-maroon-600">{orderNumber}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div>
                <h3 className="font-semibold text-neutral-800 mb-2">Shipping Information</h3>
                <div className="text-sm text-neutral-600 space-y-1">
                  <p>{customer.name}</p>
                  <p>{customer.email}</p>
                  <p>{customer.phone}</p>
                  <p>{customer.address}</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-neutral-800 mb-2">Order Summary</h3>
                <div className="text-sm text-neutral-600 space-y-1">
                  <p>Items: {state.items.reduce((sum, item) => sum + item.quantity, 0)}</p>
                  <p>Subtotal: ${state.total.toFixed(2)}</p>
                  <p>Tax: ${(state.total * 0.08).toFixed(2)}</p>
                  <p className="font-semibold text-neutral-800">Total: ${(state.total * 1.08).toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
            <h2 className="text-xl font-bold text-neutral-800 mb-4">What's Next?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle size={24} className="text-blue-600" />
                </div>
                <h3 className="font-medium text-neutral-800 mb-1">Order Processing</h3>
                <p className="text-sm text-neutral-600">We're preparing your items</p>
              </div>
              
              <div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Package size={24} className="text-yellow-600" />
                </div>
                <h3 className="font-medium text-neutral-800 mb-1">Shipping</h3>
                <p className="text-sm text-neutral-600">Your order will ship in 2-3 days</p>
              </div>
              
              <div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Home size={24} className="text-green-600" />
                </div>
                <h3 className="font-medium text-neutral-800 mb-1">Delivery</h3>
                <p className="text-sm text-neutral-600">Expected delivery in 5-7 days</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onBackToHome}
              className="inline-flex items-center justify-center space-x-2 bg-maroon-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-maroon-700 transition-all duration-200 transform hover:scale-105"
            >
              <Home size={20} />
              <span>Continue Shopping</span>
            </button>
            
            <button className="inline-flex items-center justify-center space-x-2 bg-white text-maroon-600 border border-maroon-600 px-8 py-3 rounded-full font-semibold hover:bg-maroon-50 transition-all duration-200">
              <Download size={20} />
              <span>Download Receipt</span>
            </button>
          </div>
          
          <p className="text-sm text-neutral-500 mt-8">
            Need help? Contact us at <a href="mailto:support@luxefashion.com" className="text-maroon-600 hover:underline">support@luxefashion.com</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;