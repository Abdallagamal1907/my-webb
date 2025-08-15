import React, { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  image: string;
}

interface CategorySliderProps {
  onCategorySelect: (category: string) => void;
  selectedCategory: string;
}

const CategorySlider: React.FC<CategorySliderProps> = ({ onCategorySelect, selectedCategory }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  
  const categories: Category[] = [
    {
      id: 'all',
      name: 'All Products',
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 'women',
      name: 'Women',
      image: 'https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 'men',
      name: 'Men',
      image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 'kids',
      name: 'Kids',
      image: 'https://images.pexels.com/photos/1598300/pexels-photo-1598300.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 'accessories',
      name: 'Accessories',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 w-20 bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 bg-maroon-600 text-white hover:bg-maroon-700 transition-colors duration-200"
      >
        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      
      <div className={`transition-all duration-300 ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategorySelect(category.id)}
            className={`relative w-full h-20 overflow-hidden transition-all duration-200 group ${
              selectedCategory === category.id 
                ? 'ring-2 ring-maroon-600' 
                : 'hover:ring-1 hover:ring-maroon-300'
            }`}
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-200" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-medium text-white text-center px-1 leading-tight">
                {category.name}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySlider;