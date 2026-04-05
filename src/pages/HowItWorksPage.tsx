import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Mic, Heart, ShieldCheck, Play, ArrowRight, Music, Sparkles, Gift } from 'lucide-react';

export default function HowItWorksPage() {
  return (
    <div className="space-y-24 pb-24">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 text-center space-y-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif"
        >
          How a Voice Becomes <br />
          <span className="italic text-brand-accent">Eternal.</span>
        </motion.h1>
        <p className="text-xl text-brand-primary/60 max-w-2xl mx-auto">
          We've combined traditional craftsmanship with modern technology to create a new way to hold onto the people you love.
        </p>
      </section>

      {/* Steps Detail */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {[
          {
            icon: Mic,
            title: "Step 1: Capture the Moment",
            subtitle: "Record or upload your audio",
            desc: "Whether it's a baby's first laugh, a wedding vow, or a simple 'I love you' from a parent, upload any audio file up to 30 seconds. You can record it directly on our site or upload an existing voice memo.",
            img: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=800",
            color: "bg-blue-50"
          },
          {
            icon: Music,
            title: "Step 2: The Soundwave Art",
            subtitle: "Visualizing the voice",
            desc: "Our software analyzes the unique frequencies of your audio and generates a precise soundwave pattern. This pattern is as unique as a fingerprint—no two are ever the same.",
            img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800",
            color: "bg-brand-accent/5",
            reverse: true
          },
          {
            icon: Sparkles,
            title: "Step 3: Master Engraving",
            subtitle: "Crafted into precious metal",
            desc: "Using high-precision laser technology, we engrave your soundwave onto your chosen piece of jewelry. On the back, we engrave your unique 6-digit Memory Code.",
            img: "https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&q=80&w=800",
            color: "bg-brand-warm/20"
          },
          {
            icon: Gift,
            title: "Step 4: The Gift of Sound",
            subtitle: "A memory unlocked",
            desc: "When your loved one receives their jewelry, they simply visit our site and enter the code. Your voice plays instantly, creating an emotional connection that lasts a lifetime.",
            img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800",
            color: "bg-brand-primary/5",
            reverse: true
          }
        ].map((step, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`flex flex-col lg:flex-row items-center gap-16 ${step.reverse ? 'lg:flex-row-reverse' : ''}`}
          >
            <div className="lg:w-1/2 space-y-6">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl text-brand-accent ${step.color}`}>
                <step.icon size={32} />
              </div>
              <div className="space-y-2">
                <h2 className="text-sm font-bold uppercase tracking-widest text-brand-accent">{step.title}</h2>
                <h3 className="text-4xl font-serif">{step.subtitle}</h3>
              </div>
              <p className="text-lg text-brand-primary/70 leading-relaxed">{step.desc}</p>
            </div>
            <div className="lg:w-1/2 w-full aspect-video rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src={step.img} 
                alt={step.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        ))}
      </section>

      {/* FAQ Preview */}
      <section className="bg-white py-24">
        <div className="max-w-3xl mx-auto px-4 space-y-12">
          <h2 className="text-4xl font-serif text-center">Common Questions</h2>
          <div className="space-y-8">
            {[
              { q: "How long does the audio stay stored?", a: "Forever. We use decentralized cloud storage to ensure your audio memories are preserved for a lifetime and beyond." },
              { q: "Is my audio private?", a: "Yes. Your audio is only accessible via the unique code engraved on your jewelry. We do not share or use your audio for any other purpose." },
              { q: "Can I change the audio later?", a: "To preserve the integrity of the engraving, the audio linked to a specific code cannot be changed once the jewelry is crafted." }
            ].map((faq, i) => (
              <div key={i} className="space-y-2 border-b border-brand-warm pb-6">
                <h4 className="font-bold text-lg">{faq.q}</h4>
                <p className="text-brand-primary/60">{faq.a}</p>
              </div>
            ))}
          </div>
          <div className="text-center pt-8">
            <Link to="/shop" className="px-12 py-5 bg-brand-primary text-white rounded-full font-bold text-lg hover:bg-brand-primary/90 transition-all shadow-xl shadow-brand-primary/20 inline-flex items-center">
              Start Your Creation <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
