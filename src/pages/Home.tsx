import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Smartphone, MapPin, Gift } from 'lucide-react';
import { Button } from '../components/Button';
import { DEALS, MENU_ITEMS } from '../constants';
import { DealCard } from '../components/DealCard';
import { MenuCard } from '../components/MenuCard';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=2000" 
            alt="Delicious Burger" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-mcd-red/90 via-mcd-red/40 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl text-white"
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              I'm Lovin' <br /> The New Deals.
            </h1>
            <p className="text-xl md:text-2xl mb-10 font-medium opacity-90">
              Get exclusive rewards and order your favorites with just a few taps on the app.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg">Order Now</Button>
              <Button variant="ghost" size="lg">View Menu</Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Today's Deals */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-mcd-dark">Today's Deals</h2>
              <p className="text-gray-500 mt-2">Exclusive offers just for you.</p>
            </div>
            <Link to="/deals" className="text-mcd-red font-bold flex items-center hover:underline">
              View All Deals <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {DEALS.map(deal => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-mcd-dark">Fan Favorites</h2>
            <p className="text-gray-500 mt-2">The items you know and love.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MENU_ITEMS.slice(0, 4).map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link to="/menu">
              <Button variant="secondary" size="lg">Explore Full Menu</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* App Download Banner */}
      <section className="bg-mcd-red py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2 text-white">
              <div className="inline-flex items-center bg-white/20 px-4 py-1 rounded-full text-sm font-bold mb-6">
                <Smartphone className="w-4 h-4 mr-2" />
                App Exclusive
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-6">Order. Earn. Enjoy.</h2>
              <p className="text-xl mb-8 opacity-90">
                Download the McDonald's app to get exclusive deals, earn rewards points on every order, and skip the line with mobile ordering.
              </p>
              <div className="flex flex-wrap gap-4">
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-12" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-12" />
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <motion.img 
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=800" 
                alt="Phone App" 
                className="rounded-3xl shadow-2xl w-full max-w-md mx-auto"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Grid */}
      <section className="py-20 bg-mcd-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm text-center">
              <div className="bg-mcd-yellow w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="text-mcd-dark w-8 h-8" />
              </div>
              <h3 className="text-xl font-black mb-4">Find a Restaurant</h3>
              <p className="text-gray-500 mb-6">Find your nearest McDonald's and check opening hours.</p>
              <Link to="/locator" className="text-mcd-red font-bold hover:underline">Locate Now</Link>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm text-center">
              <div className="bg-mcd-red w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Gift className="text-white w-8 h-8" />
              </div>
              <h3 className="text-xl font-black mb-4">MyMcDonald's Rewards</h3>
              <p className="text-gray-500 mb-6">Start earning points on every order to get free food.</p>
              <Link to="/loyalty" className="text-mcd-red font-bold hover:underline">Join Rewards</Link>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm text-center">
              <div className="bg-mcd-dark w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Smartphone className="text-white w-8 h-8" />
              </div>
              <h3 className="text-xl font-black mb-4">Mobile Order & Pay</h3>
              <p className="text-gray-500 mb-6">Order ahead and pick up your food your way.</p>
              <Link to="/order" className="text-mcd-red font-bold hover:underline">Learn More</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
