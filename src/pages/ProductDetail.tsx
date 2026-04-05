import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, Upload, Play, CheckCircle2, ShieldCheck, Truck, RotateCcw, Info, Trash2, Heart } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { CartItem } from '../types';
import { cn } from '../lib/utils';

export default function ProductDetail({ addToCart }: { addToCart: (item: CartItem) => void }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);
  
  const [step, setStep] = useState(1);
  const [isRecording, setIsRecording] = useState(false);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [material, setMaterial] = useState('14k Gold');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!product) return <div>Product not found</div>;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAudioFile(file);
      setAudioUrl(URL.createObjectURL(file));
      setStep(2);
    }
  };

  const handleAddToCart = () => {
    if (!audioUrl) return;
    
    addToCart({
      ...product,
      quantity: 1,
      audioUrl,
      audioName: audioFile?.name || 'Voice Message'
    });
    navigate('/shop');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Image Gallery */}
        <div className="space-y-6">
          <div className="aspect-square rounded-3xl overflow-hidden bg-brand-warm/10 shadow-inner">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden bg-brand-warm/20 cursor-pointer hover:opacity-80 transition-opacity">
                <img 
                  src={product.image} 
                  alt={`${product.name} view ${i}`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Product Info & Customization */}
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="text-brand-accent font-bold tracking-widest uppercase text-xs">Personalized {product.category}</span>
            <h1 className="text-4xl md:text-5xl font-serif">{product.name}</h1>
            <p className="text-2xl font-bold text-brand-primary">${product.price}</p>
            <p className="text-brand-primary/70 leading-relaxed">{product.description}</p>
          </div>

          <div className="p-8 bg-white rounded-3xl border border-brand-warm/50 shadow-xl space-y-8">
            {/* Step 1: Material Selection */}
            <div className="space-y-4">
              <label className="text-sm font-bold uppercase tracking-wider flex items-center">
                1. Select Material
                <Info size={14} className="ml-2 text-brand-primary/40" />
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['14k Gold', 'Sterling Silver', 'Rose Gold'].map(m => (
                  <button
                    key={m}
                    onClick={() => setMaterial(m)}
                    className={cn(
                      "py-3 rounded-xl text-sm font-medium border transition-all",
                      material === m 
                        ? "border-brand-accent bg-brand-accent/5 text-brand-primary" 
                        : "border-brand-warm hover:border-brand-primary/30"
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Audio Upload */}
            <div className="space-y-4">
              <label className="text-sm font-bold uppercase tracking-wider">
                2. Upload Your Memory
              </label>
              
              <AnimatePresence mode="wait">
                {!audioUrl ? (
                  <motion.div 
                    key="upload"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-brand-warm rounded-2xl p-10 text-center cursor-pointer hover:border-brand-accent hover:bg-brand-accent/5 transition-all group"
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileUpload} 
                        accept="audio/*" 
                        className="hidden" 
                      />
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-soft rounded-full text-brand-accent mb-4 group-hover:scale-110 transition-transform">
                        <Mic size={32} />
                      </div>
                      <h4 className="font-bold mb-1">Click to upload audio</h4>
                      <p className="text-xs text-brand-primary/50">MP3, WAV, or M4A (Max 30 seconds)</p>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-xs text-brand-primary/40">
                      <ShieldCheck size={14} />
                      <span>Your audio is private and encrypted.</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="preview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-brand-soft rounded-2xl p-6 space-y-4 border border-brand-accent/20"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-brand-accent rounded-full flex items-center justify-center text-brand-primary">
                          <Play size={20} fill="currentColor" />
                        </div>
                        <div>
                          <p className="font-bold text-sm truncate max-w-[150px]">{audioFile?.name || 'Voice Message'}</p>
                          <p className="text-xs text-brand-primary/50">Ready for engraving</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => { setAudioUrl(null); setAudioFile(null); }}
                        className="p-2 text-brand-primary/40 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                    
                    {/* Soundwave Mockup */}
                    <div className="h-12 flex items-center justify-center space-x-1">
                      {[...Array(20)].map((_, i) => (
                        <div 
                          key={i} 
                          className="w-1 bg-brand-accent rounded-full soundwave-animate"
                          style={{ 
                            height: `${Math.random() * 100}%`,
                            animationDelay: `${i * 0.1}s`
                          }}
                        ></div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              disabled={!audioUrl}
              onClick={handleAddToCart}
              className={cn(
                "w-full py-5 rounded-2xl font-bold text-lg transition-all shadow-lg",
                audioUrl 
                  ? "bg-brand-primary text-white hover:bg-brand-primary/90 shadow-brand-primary/20" 
                  : "bg-brand-warm text-brand-primary/30 cursor-not-allowed"
              )}
            >
              {audioUrl ? 'Add to Cart' : 'Please Upload Audio First'}
            </button>
          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-3 gap-4 pt-8">
            <div className="text-center space-y-2">
              <Truck size={24} className="mx-auto text-brand-accent" />
              <p className="text-[10px] font-bold uppercase tracking-widest">Free Shipping</p>
            </div>
            <div className="text-center space-y-2">
              <RotateCcw size={24} className="mx-auto text-brand-accent" />
              <p className="text-[10px] font-bold uppercase tracking-widest">Lifetime Storage</p>
            </div>
            <div className="text-center space-y-2">
              <CheckCircle2 size={24} className="mx-auto text-brand-accent" />
              <p className="text-[10px] font-bold uppercase tracking-widest">Quality Inspected</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-32 space-y-12">
        <h2 className="text-3xl font-serif text-center">What others are hearing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "James L.", text: "The soundwave engraving is so precise. Being able to hear my daughter's first laugh whenever I want is a gift I can't put a price on.", rating: 5 },
            { name: "Elena R.", text: "I bought this for my husband with a message from his late father. He cried when he heard the voice. Thank you for this technology.", rating: 5 },
            { name: "Mark T.", text: "Fast shipping and the gold quality is top-notch. The Memory Code worked perfectly on the first try.", rating: 5 }
          ].map((review, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-brand-warm/30 space-y-4">
              <div className="flex text-brand-accent">
                {[...Array(review.rating)].map((_, i) => <Heart key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-brand-primary/70 italic">"{review.text}"</p>
              <p className="font-bold text-sm">— {review.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
