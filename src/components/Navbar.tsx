import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, MapPin, User } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';
import { useCartStore } from '../store/cartStore';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const totalItems = useCartStore((state) => state.totalItems());

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Deals', path: '/deals' },
    { name: 'Order Now', path: '/order' },
    { name: 'Find a Restaurant', path: '/locator' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <img 
                className="h-12 w-auto" 
                src="https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg" 
                alt="McDonald's" 
              />
            </Link>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "inline-flex items-center px-1 pt-1 text-sm font-bold border-b-4 transition-colors",
                    location.pathname === link.path 
                      ? "border-mcd-red text-mcd-dark" 
                      : "border-transparent text-gray-500 hover:text-mcd-red hover:border-gray-300"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-gray-500 hover:text-mcd-red">
              <User className="h-6 w-6" />
            </button>
            <button className="text-gray-500 hover:text-mcd-red relative">
              <ShoppingBag className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-mcd-red text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <Link to="/order">
              <button className="bg-mcd-yellow text-mcd-dark font-bold py-2 px-6 rounded-full hover:scale-105 transition-transform">
                Order Now
              </button>
            </Link>
          </div>
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block pl-3 pr-4 py-2 border-l-4 text-base font-bold",
                  location.pathname === link.path
                    ? "bg-mcd-cream border-mcd-red text-mcd-red"
                    : "border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200">
            <div className="flex items-center px-4 space-x-4">
              <button className="text-gray-500 hover:text-mcd-red">
                <User className="h-6 w-6" />
              </button>
              <button className="text-gray-500 hover:text-mcd-red relative">
                <ShoppingBag className="h-6 w-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-mcd-red text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
