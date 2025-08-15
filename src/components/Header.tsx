import React from 'react';
import { ShoppingBag, Menu, Search, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const { state } = useCart();
  
  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Products', id: 'products' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-10 h-10 bg-gradient-to-br from-maroon-600 to-maroon-800 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-2xl font-bold text-maroon-800">LUXE</span>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium transition-colors duration-200 hover:text-maroon-600 ${
                  currentPage === item.id ? 'text-maroon-600' : 'text-neutral-700'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>
          
          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-neutral-100 rounded-full transition-colors duration-200">
              <Search size={20} className="text-neutral-700" />
            </button>
            <button className="p-2 hover:bg-neutral-100 rounded-full transition-colors duration-200">
              <User size={20} className="text-neutral-700" />
            </button>
            <button 
              onClick={() => onNavigate('cart')}
              className="relative p-2 hover:bg-neutral-100 rounded-full transition-colors duration-200"
            >
              <ShoppingBag size={20} className="text-neutral-700" />
              {state.items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-maroon-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {state.items.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 hover:bg-neutral-100 rounded-full transition-colors duration-200">
              <Menu size={20} className="text-neutral-700" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;