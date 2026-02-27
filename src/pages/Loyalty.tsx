import React from 'react';
import { Smartphone, Gift, Star, Award, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { motion } from 'motion/react';

export function Loyalty() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-mcd-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center bg-mcd-yellow px-4 py-1 rounded-full text-sm font-black uppercase tracking-widest mb-8"
          >
            <Star className="w-4 h-4 mr-2 fill-mcd-dark" />
            MyMcDonald's Rewards
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-mcd-dark mb-8">
            Get rewarded for <br /> your favorites.
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Earn 1 point for every £1 you spend. Redeem points for free food, exclusive experiences, and more.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg">Join Now</Button>
            <Button variant="ghost" size="lg" className="border-mcd-red text-mcd-red hover:bg-mcd-red hover:text-white">Learn More</Button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-center mb-16">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-mcd-red text-white rounded-3xl flex items-center justify-center mx-auto mb-8 rotate-3">
                <Smartphone className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black mb-4">1. Order on the app</h3>
              <p className="text-gray-500">Sign in and order your favorites through the McDonald's app.</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-mcd-yellow text-mcd-dark rounded-3xl flex items-center justify-center mx-auto mb-8 -rotate-3">
                <Award className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black mb-4">2. Earn points</h3>
              <p className="text-gray-500">Get 1 point for every £1 spent on eligible orders.</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-mcd-dark text-white rounded-3xl flex items-center justify-center mx-auto mb-8 rotate-6">
                <Gift className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black mb-4">3. Get free food</h3>
              <p className="text-gray-500">Redeem your points for your favorite menu items.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rewards Tiers */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-center mb-16">What can you get?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm">
              <div className="text-mcd-red font-black text-4xl mb-2">1,500</div>
              <div className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-6">Points</div>
              <ul className="space-y-4">
                <li className="flex items-center font-bold"><ArrowRight className="w-4 h-4 mr-2 text-mcd-yellow" /> Small Fries</li>
                <li className="flex items-center font-bold"><ArrowRight className="w-4 h-4 mr-2 text-mcd-yellow" /> Hash Brown</li>
                <li className="flex items-center font-bold"><ArrowRight className="w-4 h-4 mr-2 text-mcd-yellow" /> Regular McCafé®</li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-md border-2 border-mcd-yellow scale-105">
              <div className="text-mcd-red font-black text-4xl mb-2">2,500</div>
              <div className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-6">Points</div>
              <ul className="space-y-4">
                <li className="flex items-center font-bold"><ArrowRight className="w-4 h-4 mr-2 text-mcd-yellow" /> 6pc Chicken McNuggets®</li>
                <li className="flex items-center font-bold"><ArrowRight className="w-4 h-4 mr-2 text-mcd-yellow" /> Double Cheeseburger</li>
                <li className="flex items-center font-bold"><ArrowRight className="w-4 h-4 mr-2 text-mcd-yellow" /> McChicken® Sandwich</li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm">
              <div className="text-mcd-red font-black text-4xl mb-2">4,000</div>
              <div className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-6">Points</div>
              <ul className="space-y-4">
                <li className="flex items-center font-bold"><ArrowRight className="w-4 h-4 mr-2 text-mcd-yellow" /> Big Mac®</li>
                <li className="flex items-center font-bold"><ArrowRight className="w-4 h-4 mr-2 text-mcd-yellow" /> Quarter Pounder® with Cheese</li>
                <li className="flex items-center font-bold"><ArrowRight className="w-4 h-4 mr-2 text-mcd-yellow" /> Filet-O-Fish®</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
