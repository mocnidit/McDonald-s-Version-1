import React from 'react';
import { MenuItem } from '../types';
import { Button } from './Button';
import { motion } from 'motion/react';
import { useCartStore } from '../store/cartStore';

interface MenuCardProps {
  item: MenuItem;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full"
    >
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {item.badges?.map(badge => (
          <span 
            key={badge}
            className="absolute top-3 left-3 bg-mcd-red text-white text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded"
          >
            {badge}
          </span>
        ))}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-black text-lg text-mcd-dark leading-tight">{item.name}</h3>
          <span className="font-bold text-mcd-red">£{item.price.toFixed(2)}</span>
        </div>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">{item.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.calories} kcal</span>
          <Button 
            size="sm" 
            className="px-4 py-2"
            onClick={() => addItem(item)}
          >
            Add
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
