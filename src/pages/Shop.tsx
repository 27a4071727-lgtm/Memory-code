import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Heart, Filter, ChevronDown } from 'lucide-react';
import { PRODUCTS } from '../constants';

export default function Shop() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <header className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-5xl font-serif">The Collection</h1>
        <p className="text-brand-primary/60">
          Every piece is a blank canvas for your most precious audio memories. Handcrafted in gold, silver, and rose gold.
        </p>
      </header>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-b border-brand-warm/30 pb-8">
        <div className="flex items-center space-x-6 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
          {['All', 'Necklaces', 'Bracelets', 'Rings', 'Keychains'].map((cat) => (
            <button key={cat} className={`whitespace-nowrap text-sm font-medium px-4 py-2 rounded-full transition-all ${cat === 'All' ? 'bg-brand-primary text-white' : 'hover:bg-brand-warm/30'}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 text-sm font-medium border border-brand-warm px-4 py-2 rounded-lg hover:bg-white transition-all">
            <Filter size={16} />
            <span>Filter</span>
          </button>
          <button className="flex items-center space-x-2 text-sm font-medium border border-brand-warm px-4 py-2 rounded-lg hover:bg-white transition-all">
            <span>Sort: Featured</span>
            <ChevronDown size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
        {PRODUCTS.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link to={`/product/${product.id}`} className="group block space-y-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-brand-warm/10">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4">
                  <button className="p-2.5 bg-white/90 backdrop-blur-sm rounded-full text-brand-primary hover:text-red-500 transition-all shadow-sm">
                    <Heart size={20} />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="bg-brand-primary text-white text-center py-3 rounded-xl font-bold text-sm shadow-xl">
                    Personalize & Add to Cart
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-serif text-xl">{product.name}</h3>
                  <span className="font-bold text-brand-accent">${product.price}</span>
                </div>
                <p className="text-sm text-brand-primary/50 line-clamp-2">{product.description}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <section className="bg-brand-primary rounded-3xl p-12 text-center text-brand-soft space-y-6 mt-24">
        <h2 className="text-3xl font-serif">Can't find what you're looking for?</h2>
        <p className="text-brand-soft/70 max-w-xl mx-auto">We offer bespoke designs for weddings, memorials, and special milestones. Contact our concierge team for a custom piece.</p>
        <button className="px-8 py-3 border border-brand-accent text-brand-accent rounded-full font-bold hover:bg-brand-accent hover:text-brand-primary transition-all">
          Contact Concierge
        </button>
      </section>
    </div>
  );
}
