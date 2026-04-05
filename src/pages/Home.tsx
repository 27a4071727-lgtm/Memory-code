import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Play, Mic, Heart, ArrowRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { PRODUCTS } from '../constants';

export default function Home() {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1515562141207-7a18b5ce3377?auto=format&fit=crop&q=80&w=2000" 
            alt="Emotional moment" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-soft via-brand-soft/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl space-y-8"
          >
            <h1 className="text-5xl md:text-7xl font-serif leading-tight text-brand-primary">
              Wear the Voice of Those <span className="italic text-brand-accent">You Love.</span>
            </h1>
            <p className="text-xl text-brand-primary/80 leading-relaxed">
              Beyond engraving, we preserve memories. Upload a voice message, we engrave the soundwave, and link it to a private digital memory you can hear forever.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/shop" className="px-8 py-4 bg-brand-primary text-white rounded-full text-lg font-medium hover:bg-brand-primary/90 transition-all flex items-center justify-center group shadow-xl shadow-brand-primary/20">
                Shop the Collection
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link to="/how-it-works" className="px-8 py-4 bg-white text-brand-primary border border-brand-warm rounded-full text-lg font-medium hover:bg-brand-soft transition-all flex items-center justify-center">
                How It Works
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enter Code Mini Tool */}
      <section className="max-w-4xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-brand-warm/50 text-center space-y-6"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-accent/10 rounded-full text-brand-accent mb-4">
            <Play size={32} fill="currentColor" />
          </div>
          <h2 className="text-3xl font-serif">Received a gift?</h2>
          <p className="text-brand-primary/60 max-w-md mx-auto">Enter the unique Memory Code engraved on your jewelry to hear your private message.</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto pt-4">
            <input 
              type="text" 
              placeholder="Enter 6-digit code" 
              className="flex-grow px-6 py-4 bg-brand-soft border border-brand-warm rounded-xl focus:outline-none focus:border-brand-accent text-center text-xl tracking-widest font-bold uppercase"
            />
            <Link to="/listen" className="px-8 py-4 bg-brand-accent text-brand-primary rounded-xl font-bold hover:bg-brand-accent/90 transition-all">
              Listen
            </Link>
          </div>
        </motion.div>
      </section>

      {/* How It Works (3 Steps) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-serif">The Magic Behind the Memory</h2>
          <p className="text-brand-primary/60">Four simple steps to a lifetime of connection.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {[
            { icon: Mic, title: "1. Record Your Voice", desc: "Upload a message, a laugh, or a song that means everything." },
            { icon: Heart, title: "2. We Craft the Wave", desc: "We convert your audio into a unique soundwave engraving." },
            { icon: ShieldCheck, title: "3. Unique Memory Code", desc: "Every piece gets a private code linked to your audio file." },
            { icon: Play, title: "4. Hear it Forever", desc: "The receiver enters the code to hear your voice, anytime." }
          ].map((step, i) => (
            <div key={i} className="text-center space-y-4">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto text-brand-accent">
                <step.icon size={32} />
              </div>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="text-sm text-brand-primary/60 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-brand-warm/20 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-serif">Most Loved Memories</h2>
              <p className="text-brand-primary/60">Our most popular pieces for preserving voices.</p>
            </div>
            <Link to="/shop" className="text-brand-accent font-bold flex items-center hover:underline">
              View All <ArrowRight size={20} className="ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product) => (
              <Link key={product.id} to={`/product/${product.id}`} className="group">
                <div className="relative aspect-square overflow-hidden rounded-2xl mb-4">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4">
                    <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-brand-primary hover:text-red-500 transition-colors">
                      <Heart size={20} />
                    </button>
                  </div>
                </div>
                <h3 className="font-serif text-xl mb-1">{product.name}</h3>
                <p className="text-brand-accent font-bold">${product.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Emotional Storytelling Block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-primary rounded-[3rem] overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 md:p-20 flex flex-col justify-center space-y-8 text-brand-soft">
            <span className="text-brand-accent font-bold tracking-widest uppercase text-sm">Real Stories</span>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight">
              "I can hear my grandmother's laugh whenever I miss her."
            </h2>
            <p className="text-lg text-brand-soft/70 italic">
              — Sarah M., Anniversary Gift
            </p>
            <p className="text-brand-soft/60 leading-relaxed">
              We don't just sell jewelry. We sell the ability to go back in time. To hear the "I love you" from someone who isn't there anymore, or the first giggle of a child who is now grown.
            </p>
            <Link to="/shop" className="inline-flex items-center text-brand-accent font-bold hover:underline">
              Create your memory <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
          <div className="lg:w-1/2 h-[400px] lg:h-auto">
            <img 
              src="https://images.unsplash.com/photo-1516589174184-c685266e430c?auto=format&fit=crop&q=80&w=1200" 
              alt="Emotional connection" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 py-12 border-y border-brand-warm/30">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="flex flex-col items-center space-y-2">
            <ShieldCheck className="text-brand-accent" size={32} />
            <span className="font-bold text-sm">Private & Secure</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <Truck className="text-brand-accent" size={32} />
            <span className="font-bold text-sm">Fast Global Shipping</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <RotateCcw className="text-brand-accent" size={32} />
            <span className="font-bold text-sm">Lifetime Storage</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <Heart className="text-brand-accent" size={32} />
            <span className="font-bold text-sm">Handcrafted Quality</span>
          </div>
        </div>
      </section>
    </div>
  );
}
