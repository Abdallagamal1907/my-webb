import React, { useState } from 'react';
import { Filter, Grid, List } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Product } from '../types/Product';

interface ProductsPageProps {
  onViewProduct: (product: Product) => void;
}

const ProductsPage: React.FC<ProductsPageProps> = ({ onViewProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [isGridView, setIsGridView] = useState(true);

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'women', name: 'Women' },
    { id: 'men', name: 'Men' },
    { id: 'kids', name: 'Kids' },
    { id: 'accessories', name: 'Accessories' }
  ];

  const sortOptions = [
    { id: 'featured', name: 'Featured' },
    { id: 'price-low', name: 'Price: Low to High' },
    { id: 'price-high', name: 'Price: High to Low' },
    { id: 'name', name: 'Name A-Z' }
  ];

  let filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  filteredProducts = filteredProducts.filter(p => 
    p.price >= priceRange[0] && p.price <= priceRange[1]
  );

  // Sort products
  filteredProducts.sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    }
  });

  return (
    <div className="min-h-screen pt-24 bg-cream-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-neutral-800 mb-4">Our Products</h1>
          <p className="text-lg text-neutral-600">
            Discover our complete collection of premium fashion items
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 bg-white rounded-2xl p-6 shadow-sm h-fit">
            <div className="flex items-center space-x-2 mb-6">
              <Filter size={20} className="text-maroon-600" />
              <h3 className="font-semibold text-neutral-800">Filters</h3>
            </div>

            {/* Categories */}
            <div className="mb-8">
              <h4 className="font-medium text-neutral-800 mb-4">Category</h4>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors duration-200 ${
                      selectedCategory === category.id
                        ? 'bg-maroon-100 text-maroon-700'
                        : 'hover:bg-neutral-100'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-8">
              <h4 className="font-medium text-neutral-800 mb-4">Price Range</h4>
              <div className="space-y-4">
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full accent-maroon-600"
                />
                <div className="flex justify-between text-sm text-neutral-600">
                  <span>$0</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-neutral-600">
                  Showing {filteredProducts.length} products
                </p>
                
                <div className="flex items-center space-x-4">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-neutral-200 rounded-lg focus:border-maroon-500 focus:outline-none"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                  
                  <div className="flex rounded-lg border border-neutral-200 overflow-hidden">
                    <button
                      onClick={() => setIsGridView(true)}
                      className={`p-2 ${isGridView ? 'bg-maroon-600 text-white' : 'bg-white text-neutral-600 hover:bg-neutral-50'}`}
                    >
                      <Grid size={18} />
                    </button>
                    <button
                      onClick={() => setIsGridView(false)}
                      className={`p-2 ${!isGridView ? 'bg-maroon-600 text-white' : 'bg-white text-neutral-600 hover:bg-neutral-50'}`}
                    >
                      <List size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Products */}
            <div className={`grid gap-6 ${
              isGridView 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewProduct={onViewProduct}
                />
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-xl text-neutral-600 mb-4">No products found</p>
                <p className="text-neutral-500">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;