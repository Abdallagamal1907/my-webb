import React, { useState, useEffect } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import CategorySlider from '../components/CategorySlider';
import { products } from '../data/products';
import { Product } from '../types/Product';

interface HomePageProps {
  onViewProduct: (product: Product) => void;
  onNavigate: (page: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onViewProduct, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [animatedProducts, setAnimatedProducts] = useState<Set<string>>(new Set());

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const featuredProducts = products.filter(p => p.featured);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const productId = entry.target.getAttribute('data-product-id');
            if (productId) {
              setAnimatedProducts(prev => new Set([...prev, productId]));
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    const productElements = document.querySelectorAll('[data-product-id]');
    productElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [filteredProducts]);

  return (
    <div className="min-h-screen">
      {/* Category Slider */}
      <CategorySlider 
        onCategorySelect={setSelectedCategory}
        selectedCategory={selectedCategory}
      />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Fashion Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>
        
        <div className="relative z-10 container mx-auto px-6 text-left max-w-2xl">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up">
            Luxury
            <span className="block text-cream-100">Fashion</span>
          </h1>
          <p className="text-xl text-cream-200 mb-8 leading-relaxed animate-fade-in-up animation-delay-200">
            Discover premium collections that define elegance and sophistication. 
            Where timeless style meets contemporary design.
          </p>
          <button 
            onClick={() => onNavigate('products')}
            className="group inline-flex items-center space-x-3 bg-maroon-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-maroon-700 transition-all duration-300 transform hover:scale-105 animate-fade-in-up animation-delay-400"
          >
            <span>Shop Collection</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-cream-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-800 mb-4">Featured Collection</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Handpicked pieces that embody our commitment to exceptional quality and timeless style
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className={`transform transition-all duration-700 ${
                  animatedProducts.has(product.id) 
                    ? 'translate-y-0 opacity-100' 
                    : 'translate-y-8 opacity-0'
                }`}
                data-product-id={product.id}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <ProductCard
                  product={product}
                  onViewProduct={onViewProduct}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Products Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 pl-32">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-neutral-800 mb-4">
              {selectedCategory === 'all' ? 'All Products' : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
            </h2>
            <p className="text-lg text-neutral-600">
              Explore our complete collection of premium fashion
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className={`transform transition-all duration-700 ${
                  animatedProducts.has(product.id) 
                    ? 'translate-y-0 opacity-100' 
                    : 'translate-y-8 opacity-0'
                }`}
                data-product-id={product.id}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <ProductCard
                  product={product}
                  onViewProduct={onViewProduct}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-neutral-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-4">Stay in Style</h2>
            <p className="text-lg text-neutral-300 mb-8">
              Subscribe to our newsletter for exclusive offers and the latest fashion trends
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-full bg-neutral-800 text-white placeholder-neutral-400 border border-neutral-700 focus:border-maroon-500 focus:outline-none"
              />
              <button className="px-8 py-3 bg-maroon-600 text-white rounded-full font-semibold hover:bg-maroon-700 transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;