import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles, HeartHandshake } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] md:min-h-screen flex items-center bg-luxury-cream overflow-hidden border-b border-luxury-light-gray/40">
      
      {/* Background Image / Texture Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=1600&auto=format&fit=crop" 
          alt="Luxury cosmetics background" 
          className="w-full h-full object-cover object-[center_35%] opacity-90 scale-105"
        />
        {/* Soft elegant gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-cream/95 via-luxury-cream/80 to-transparent md:from-luxury-cream/95 md:via-luxury-cream/60 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-cream via-transparent to-transparent" />
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto w-full px-6 relative z-10 py-20 md:py-32 flex flex-col md:flex-row items-center gap-12">
        
        {/* Left text column */}
        <div className="w-full md:w-3/5 text-left flex flex-col items-start">
          
          {/* Subtle gold badge */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-2 px-3 py-1 bg-luxury-gold/10 border border-luxury-gold/30 rounded-full mb-6"
          >
            <Sparkles size={12} className="text-luxury-gold-dark animate-pulse" />
            <span className="text-[10px] md:text-xs font-semibold tracking-[0.25em] text-luxury-gold-dark uppercase font-sans">
              Introducing Botanical Alchemy
            </span>
          </motion.div>

          {/* Luxury Main Heading */}
          <motion.h2 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl md:text-6xl lg:text-7xl font-light tracking-wide text-luxury-black font-serif leading-[1.1] mb-6"
          >
            Radiance <br />
            <span className="font-serif italic font-normal text-luxury-gold-dark">from Within</span>.
          </motion.h2>

          {/* Subheading text */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm md:text-base lg:text-lg text-luxury-charcoal max-w-lg leading-relaxed mb-10 font-sans font-light"
          >
            Experience the exquisite fusion of cold-pressed botanicals and biocompatible actives. Scientifically formulated to nourish, heal, and illuminate.
          </motion.p>

          {/* Action CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <a 
              href="#products"
              className="bg-luxury-black hover:bg-luxury-charcoal text-luxury-cream text-center text-[11px] font-medium tracking-[0.25em] uppercase py-4 px-9 border border-luxury-black transition-all duration-300 shadow-luxury flex justify-center items-center gap-2 group"
            >
              Shop Collection 
              <ArrowRight size={13} className="transform group-hover:translate-x-1.5 transition-transform duration-300" />
            </a>
            
            <a 
              href="#categories"
              className="bg-transparent hover:bg-luxury-sand/30 text-luxury-black text-center text-[11px] font-medium tracking-[0.25em] uppercase py-4 px-9 border border-luxury-black/40 hover:border-luxury-black transition-all duration-300"
            >
              Our Rituals
            </a>
          </motion.div>

          {/* Value props in Hero footer (Desktop only) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="hidden lg:flex items-center gap-10 mt-16 pt-8 border-t border-luxury-light-gray/50 w-full max-w-xl"
          >
            <div className="flex items-center gap-2.5 text-luxury-charcoal">
              <ShieldCheck size={16} className="text-luxury-gold" />
              <span className="text-[10px] tracking-wider uppercase font-semibold">100% Certified Organic</span>
            </div>
            <div className="flex items-center gap-2.5 text-luxury-charcoal">
              <HeartHandshake size={16} className="text-luxury-gold" />
              <span className="text-[10px] tracking-wider uppercase font-semibold">Cruelty-Free Approved</span>
            </div>
            <div className="flex items-center gap-2.5 text-luxury-charcoal">
              <Sparkles size={16} className="text-luxury-gold" />
              <span className="text-[10px] tracking-wider uppercase font-semibold">Dermatologically Tested</span>
            </div>
          </motion.div>

        </div>

        {/* Right side floating cosmetics bottle illustration (Desktop only) */}
        <div className="hidden md:block w-2/5 relative h-[500px]">
          <motion.div 
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute top-0 right-0 w-72 h-96 bg-cover bg-center shadow-luxury-lg border border-luxury-light-gray/30"
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop')",
            }}
          >
            <div className="absolute inset-0 bg-luxury-black/5" />
            <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md p-4 border border-white/50 text-left">
              <span className="text-[9px] tracking-[0.2em] font-semibold text-luxury-gold-dark uppercase block mb-1">Weekly Spotlight</span>
              <p className="font-serif text-sm font-semibold text-luxury-black mb-1">Luminous Gold Serum</p>
              <span className="font-sans text-xs text-luxury-gray font-semibold">$68.00 — Restoring Botanical Complex</span>
            </div>
          </motion.div>
          
          {/* Decorative circular badge */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="absolute -bottom-4 right-56 w-24 h-24 rounded-full border border-luxury-gold/40 flex items-center justify-center bg-luxury-cream/80 backdrop-blur-sm"
          >
            <span className="text-[7px] tracking-[0.3em] font-bold text-luxury-black text-center uppercase p-2 select-none leading-relaxed">
              * Lumière Gold Award Winner *
            </span>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
