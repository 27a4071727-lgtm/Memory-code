import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Mic, Play, Heart, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Listen from './pages/Listen';
import HowItWorksPage from './pages/HowItWorksPage';
import { CartItem } from './types';

function Navbar({ cartCount }: { cartCount: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-soft/80 backdrop-blur-md border-b border-brand-warm/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-serif font-bold tracking-tight text-brand-primary">
              ECHOES
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/shop" className="text-sm font-medium hover:text-brand-accent transition-colors">Shop</Link>
            <Link to="/how-it-works" className="text-sm font-medium hover:text-brand-accent transition-colors">How It Works</Link>
            <Link to="/listen" className="px-4 py-2 bg-brand-primary text-white rounded-full text-sm font-medium hover:bg-brand-primary/90 transition-all">Enter Code</Link>
            <Link to="/cart" className="relative p-2 text-brand-primary hover:text-brand-accent transition-colors">
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-brand-accent text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <Link to="/cart" className="relative p-2">
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-brand-accent text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-soft border-b border-brand-warm/30 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <Link to="/shop" className="block text-lg font-medium">Shop Jewelry</Link>
              <Link to="/how-it-works" className="block text-lg font-medium">How It Works</Link>
              <Link to="/listen" className="block text-lg font-medium text-brand-accent">Enter Memory Code</Link>
              <Link to="/about" className="block text-lg font-medium">Our Story</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-primary text-brand-soft py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold">ECHOES</h3>
            <p className="text-sm text-brand-soft/70 leading-relaxed">
              Preserving the voices that matter most. Every piece of jewelry tells a story that can be heard forever.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Shop</h4>
            <ul className="space-y-3 text-sm text-brand-soft/70">
              <li><Link to="/shop" className="hover:text-brand-accent">Necklaces</Link></li>
              <li><Link to="/shop" className="hover:text-brand-accent">Bracelets</Link></li>
              <li><Link to="/shop" className="hover:text-brand-accent">Rings</Link></li>
              <li><Link to="/shop" className="hover:text-brand-accent">Keychains</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-3 text-sm text-brand-soft/70">
              <li><Link to="/how-it-works" className="hover:text-brand-accent">How It Works</Link></li>
              <li><Link to="/faq" className="hover:text-brand-accent">FAQs</Link></li>
              <li><Link to="/shipping" className="hover:text-brand-accent">Shipping & Returns</Link></li>
              <li><Link to="/contact" className="hover:text-brand-accent">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-brand-soft/70 mb-4">Join for emotional stories and exclusive offers.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/10 border border-white/20 px-4 py-2 rounded-l-md w-full focus:outline-none focus:border-brand-accent"
              />
              <button className="bg-brand-accent text-brand-primary px-4 py-2 rounded-r-md font-bold hover:bg-brand-accent/90 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/10 text-center text-xs text-brand-soft/50">
          © {new Date().getFullYear()} Echoes Jewelry. All rights reserved. Voice-engraved technology protected by memory.
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: CartItem) => {
    setCart(prev => [...prev, item]);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar cartCount={cart.length} />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
            <Route path="/listen" element={<Listen />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
