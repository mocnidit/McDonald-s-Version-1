import React from 'react';
import { MapPin, Search, Navigation, Info } from 'lucide-react';
import { STORES } from '../constants';
import { Button } from '../components/Button';

export function Locator() {
  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      {/* Sidebar */}
      <div className="w-full lg:w-[450px] border-r border-gray-200 flex flex-col h-screen lg:h-auto overflow-y-auto">
        <div className="p-6 bg-white sticky top-0 z-10">
          <h1 className="text-2xl font-black text-mcd-dark mb-6">Find a Restaurant</h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Enter city or postcode" 
              className="w-full pl-12 pr-4 py-4 bg-gray-100 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-mcd-red transition-all"
            />
          </div>
          <button className="w-full mt-4 flex items-center justify-center text-mcd-red font-bold py-2 hover:bg-mcd-red/5 rounded-lg transition-colors">
            <Navigation className="w-4 h-4 mr-2" />
            Use my current location
          </button>
        </div>

        <div className="flex-grow">
          {STORES.map(store => (
            <div key={store.id} className="p-6 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-black text-lg text-mcd-dark group-hover:text-mcd-red transition-colors">{store.name}</h3>
                <span className="text-sm font-bold text-gray-400">{store.distance}</span>
              </div>
              <p className="text-gray-500 text-sm mb-4">{store.address}</p>
              <div className="flex items-center text-green-600 text-sm font-bold mb-4">
                <div className="w-2 h-2 bg-green-600 rounded-full mr-2" />
                {store.hours}
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {store.features.map(feature => (
                  <span key={feature} className="bg-gray-100 text-gray-500 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                    {feature}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <Button className="flex-grow py-2">Order Here</Button>
                <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <Info className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="flex-grow bg-gray-100 relative min-h-[400px]">
        <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-400">
          <MapPin className="w-16 h-16 mb-4 opacity-20" />
          <p className="font-bold">Interactive Map View</p>
          <p className="text-sm">Google Maps integration would appear here.</p>
        </div>
        
        {/* Mock Map Pins */}
        <div className="absolute top-1/4 left-1/3">
          <div className="relative">
            <div className="bg-mcd-red p-2 rounded-full shadow-lg animate-bounce">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg" className="w-4 h-4" />
            </div>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-black/20 rounded-full blur-sm" />
          </div>
        </div>
        
        <div className="absolute top-1/2 left-2/3">
          <div className="relative">
            <div className="bg-mcd-red p-2 rounded-full shadow-lg">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg" className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
