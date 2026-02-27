import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuCard } from '../components/MenuCard';
import { MenuCategory } from '../types';
import { cn } from '../lib/utils';

export function Menu() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'All'>('All');

  const categories: (MenuCategory | 'All')[] = [
    'All',
    'Burgers',
    'Chicken',
    'Breakfast',
    'Sides',
    'Desserts',
    'Drinks',
    'McCafé',
    'Happy Meal'
  ];

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-black text-mcd-dark mb-8">Our Menu</h1>
          
          {/* Category Tabs */}
          <div className="flex overflow-x-auto pb-4 scrollbar-hide space-x-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-6 py-2 rounded-full font-bold whitespace-nowrap transition-all",
                  activeCategory === category
                    ? "bg-mcd-red text-white shadow-md"
                    : "bg-white text-gray-500 border border-gray-200 hover:border-mcd-red hover:text-mcd-red"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredItems.map(item => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No items found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
