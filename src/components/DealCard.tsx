import React from 'react';
import { Deal } from '../types';
import { Button } from './Button';
import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

interface DealCardProps {
  deal: Deal;
}

export const DealCard: React.FC<DealCardProps> = ({ deal }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden flex flex-col md:flex-row h-full"
    >
      <div className="md:w-1/3 relative aspect-video md:aspect-square">
        <img 
          src={deal.image} 
          alt={deal.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {deal.appExclusive && (
          <span className="absolute top-3 left-3 bg-mcd-yellow text-mcd-dark text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded shadow-sm">
            App Exclusive
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow md:w-2/3">
        <div className="flex items-center text-mcd-red text-xs font-bold mb-2">
          <Clock className="w-3 h-3 mr-1" />
          Limited Time Offer
        </div>
        <h3 className="font-black text-2xl text-mcd-dark mb-2">{deal.title}</h3>
        <p className="text-gray-600 text-sm mb-4 flex-grow">{deal.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-2xl font-black text-mcd-red">£{deal.price.toFixed(2)}</span>
            {deal.originalPrice && (
              <span className="text-xs text-gray-400 line-through">Was £{deal.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <Button>Grab This Deal</Button>
        </div>
      </div>
    </motion.div>
  );
}
