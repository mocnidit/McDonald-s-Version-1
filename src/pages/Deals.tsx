import React from 'react';
import { DEALS } from '../constants';
import { DealCard } from '../components/DealCard';

export function Deals() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-mcd-red text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Exclusive Deals</h1>
          <p className="text-xl opacity-90">Save big on your favorites with these limited-time offers.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {DEALS.map(deal => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      </div>
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 text-center">
        <div className="bg-mcd-cream p-10 rounded-3xl border-2 border-dashed border-mcd-yellow">
          <h2 className="text-2xl font-black text-mcd-dark mb-4">Want more deals?</h2>
          <p className="text-gray-600 mb-8">Download the McDonald's app for daily rewards and app-exclusive offers you won't find anywhere else.</p>
          <div className="flex justify-center gap-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-10" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-10" />
          </div>
        </div>
      </div>
    </div>
  );
}
