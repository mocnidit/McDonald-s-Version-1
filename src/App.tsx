import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { Deals } from './pages/Deals';
import { Locator } from './pages/Locator';
import { Loyalty } from './pages/Loyalty';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
              <Route path="/menu" element={<PageWrapper><Menu /></PageWrapper>} />
              <Route path="/deals" element={<PageWrapper><Deals /></PageWrapper>} />
              <Route path="/locator" element={<PageWrapper><Locator /></PageWrapper>} />
              <Route path="/loyalty" element={<PageWrapper><Loyalty /></PageWrapper>} />
              <Route path="/order" element={<PageWrapper><Home /></PageWrapper>} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div>
            <h4 className="font-black text-mcd-dark mb-6">About Us</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-mcd-red">Our Story</a></li>
              <li><a href="#" className="hover:text-mcd-red">Sustainability</a></li>
              <li><a href="#" className="hover:text-mcd-red">Quality & Sourcing</a></li>
              <li><a href="#" className="hover:text-mcd-red">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-mcd-dark mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-mcd-red">Wi-Fi</a></li>
              <li><a href="#" className="hover:text-mcd-red">McDelivery®</a></li>
              <li><a href="#" className="hover:text-mcd-red">Mobile Order & Pay</a></li>
              <li><a href="#" className="hover:text-mcd-red">McCafe®</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-mcd-dark mb-6">Help</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-mcd-red">Contact Us</a></li>
              <li><a href="#" className="hover:text-mcd-red">FAQs</a></li>
              <li><a href="#" className="hover:text-mcd-red">Allergen Info</a></li>
              <li><a href="#" className="hover:text-mcd-red">Gift Cards</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-mcd-dark mb-6">App</h4>
            <div className="flex flex-col space-y-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-10 w-fit" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-10 w-fit" />
            </div>
          </div>
        </div>
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-6">
            <img 
              className="h-8 w-auto grayscale opacity-50" 
              src="https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg" 
              alt="McDonald's" 
            />
            <p className="text-xs text-gray-400">© 2026 McDonald's. All Rights Reserved.</p>
          </div>
          <div className="flex space-x-6 text-xs text-gray-400">
            <a href="#" className="hover:text-mcd-red">Privacy Policy</a>
            <a href="#" className="hover:text-mcd-red">Terms & Conditions</a>
            <a href="#" className="hover:text-mcd-red">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
