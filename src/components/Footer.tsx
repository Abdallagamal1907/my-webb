import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 text-neutral-300">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-maroon-600 to-maroon-800 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">L</span>
              </div>
              <span className="text-2xl font-bold text-white">LUXE</span>
            </div>
            <p className="text-sm leading-relaxed">
              Discover premium fashion with uncompromising quality and timeless elegance. 
              Where luxury meets everyday sophistication.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 bg-neutral-800 hover:bg-maroon-600 rounded-full transition-colors duration-200">
                <Facebook size={16} />
              </button>
              <button className="p-2 bg-neutral-800 hover:bg-maroon-600 rounded-full transition-colors duration-200">
                <Instagram size={16} />
              </button>
              <button className="p-2 bg-neutral-800 hover:bg-maroon-600 rounded-full transition-colors duration-200">
                <Twitter size={16} />
              </button>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['About Us', 'Size Guide', 'Returns', 'Shipping Info', 'Privacy Policy'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm hover:text-white transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-6">Categories</h3>
            <ul className="space-y-3">
              {['Women', 'Men', 'Kids', 'Accessories', 'Sale'].map((category) => (
                <li key={category}>
                  <a href="#" className="text-sm hover:text-white transition-colors duration-200">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-maroon-400" />
                <span className="text-sm">123 Fashion Ave, Style City, SC 12345</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-maroon-400" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-maroon-400" />
                <span className="text-sm">hello@luxefashion.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-neutral-800 mt-12 pt-8 text-center">
          <p className="text-sm">&copy; 2025 LUXE Fashion. All rights reserved. Crafted with passion for style.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;