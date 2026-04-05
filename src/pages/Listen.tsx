import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, Share2, Heart, Lock, AlertCircle } from 'lucide-react';

export default function Listen() {
  const [code, setCode] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [memory, setMemory] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSearch = () => {
    if (code.length < 6) {
      setError('Please enter a valid 6-digit code.');
      return;
    }

    setIsSearching(true);
    setError(null);

    // Mock API call
    setTimeout(() => {
      if (code.toUpperCase() === 'LOVE24') {
        setMemory({
          sender: 'Michael',
          receiver: 'Sarah',
          message: 'Happy Anniversary, my love. Here is to a lifetime of more memories together.',
          date: 'April 5, 2024',
          audioUrl: '#' // Mock
        });
      } else {
        setError('Code not found. Please check the engraving on your jewelry.');
      }
      setIsSearching(false);
    }, 1500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <AnimatePresence mode="wait">
          {!memory ? (
            <motion.div 
              key="entry"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-brand-warm/50 text-center space-y-8"
            >
              <div className="space-y-2">
                <h1 className="text-3xl font-serif">Unlock a Memory</h1>
                <p className="text-brand-primary/50 text-sm">Enter the unique code engraved on your Echoes jewelry.</p>
              </div>

              <div className="space-y-4">
                <input 
                  type="text" 
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="CODE" 
                  maxLength={6}
                  className="w-full px-6 py-5 bg-brand-soft border border-brand-warm rounded-2xl focus:outline-none focus:border-brand-accent text-center text-3xl tracking-[0.5em] font-bold uppercase placeholder:opacity-20"
                />
                
                {error && (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }}
                    className="flex items-center justify-center space-x-2 text-red-500 text-sm font-medium"
                  >
                    <AlertCircle size={16} />
                    <span>{error}</span>
                  </motion.div>
                )}

                <button 
                  onClick={handleSearch}
                  disabled={isSearching || code.length < 4}
                  className="w-full py-5 bg-brand-primary text-white rounded-2xl font-bold text-lg hover:bg-brand-primary/90 transition-all disabled:opacity-50 flex items-center justify-center"
                >
                  {isSearching ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    'Hear the Voice'
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center space-x-2 text-xs text-brand-primary/30">
                <Lock size={14} />
                <span>Private & Encrypted Access</span>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="player"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-brand-primary text-brand-soft p-10 rounded-[2.5rem] shadow-2xl space-y-8 relative overflow-hidden"
            >
              {/* Decorative Background Soundwave */}
              <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
                <div className="flex space-x-1">
                  {[...Array(40)].map((_, i) => (
                    <div 
                      key={i} 
                      className="w-1 bg-brand-soft rounded-full"
                      style={{ height: `${Math.random() * 100}%` }}
                    ></div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 text-center space-y-6">
                <div className="space-y-2">
                  <span className="text-brand-accent font-bold text-xs tracking-widest uppercase">A Memory From</span>
                  <h2 className="text-4xl font-serif">{memory.sender}</h2>
                </div>

                <div className="py-12 flex flex-col items-center space-y-8">
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-24 h-24 bg-brand-accent text-brand-primary rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-xl shadow-brand-accent/20"
                  >
                    {isPlaying ? <Pause size={40} fill="currentColor" /> : <Play size={40} fill="currentColor" className="ml-2" />}
                  </button>
                  
                  <div className="w-full space-y-2">
                    <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-brand-accent"
                        animate={{ width: isPlaying ? '100%' : '0%' }}
                        transition={{ duration: 10, ease: "linear" }}
                      ></motion.div>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold opacity-50">
                      <span>0:00</span>
                      <span>0:10</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                  <p className="text-sm italic leading-relaxed">"{memory.message}"</p>
                </div>

                <div className="flex justify-center space-x-6 pt-4">
                  <button className="flex flex-col items-center space-x-1 group">
                    <div className="p-3 bg-white/10 rounded-full group-hover:bg-brand-accent group-hover:text-brand-primary transition-all">
                      <Heart size={20} />
                    </div>
                    <span className="text-[10px] mt-2 font-bold uppercase tracking-widest opacity-50">Save</span>
                  </button>
                  <button className="flex flex-col items-center space-x-1 group">
                    <div className="p-3 bg-white/10 rounded-full group-hover:bg-brand-accent group-hover:text-brand-primary transition-all">
                      <Share2 size={20} />
                    </div>
                    <span className="text-[10px] mt-2 font-bold uppercase tracking-widest opacity-50">Share</span>
                  </button>
                </div>

                <button 
                  onClick={() => { setMemory(null); setCode(''); }}
                  className="text-xs font-bold uppercase tracking-widest opacity-30 hover:opacity-100 transition-opacity pt-4"
                >
                  Listen to another code
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
