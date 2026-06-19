import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Clock, ArrowRight, Check } from 'lucide-react';

const OfferBanner = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Set initial countdown to 23 hours, 59 minutes, 59 seconds
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  // Countdown timer logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset when countdown ends to keep the UI active
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
    }
  };

  const padZero = (num) => String(num).padStart(2, '0');

  return (
    <section className="py-16 md:py-24 bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Banner Card */}
        <div className="relative bg-luxury-black text-luxury-cream overflow-hidden border border-luxury-gold/30 shadow-luxury-lg px-8 py-14 md:p-16 lg:p-20">
          
          {/* Backdrop Graphic Gradients */}
          <div className="absolute top-[-20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-luxury-gold/5 blur-[80px] pointer-events-none" />
          <div className="absolute bottom-[-15%] right-[-5%] w-[450px] h-[450px] rounded-full bg-luxury-rose/5 blur-[90px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content (Text) */}
            <div className="lg:col-span-7 text-left space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-luxury-gold/10 border border-luxury-gold/20 rounded-full text-luxury-gold">
                <Clock size={12} className="animate-spin-slow" />
                <span className="text-[10px] tracking-[0.25em] font-semibold uppercase">Limited Time Invitation</span>
              </div>

              <h2 className="font-serif text-3xl md:text-5xl font-light leading-tight tracking-wide text-white">
                The Solstice Glow Edit <br />
                <span className="font-serif italic font-normal text-luxury-gold">Save 20% Off</span>
              </h2>

              <p className="text-xs md:text-sm text-luxury-rose/80 max-w-lg leading-relaxed font-sans font-light">
                Subscribe to our private list to unlock our exclusive Summer Solstice gift, receive early access to new botanical drops, and claim a 20% savings code for your first ritual order.
              </p>

              {/* Countdown Timer HUD */}
              <div className="pt-4 flex items-center gap-4">
                <div className="flex flex-col items-center">
                  <div className="font-sans text-2xl md:text-3xl font-bold bg-white/5 border border-white/10 px-4 py-2 text-luxury-gold tracking-widest min-w-[65px] text-center">
                    {padZero(timeLeft.hours)}
                  </div>
                  <span className="text-[9px] tracking-wider uppercase text-luxury-rose/60 mt-1 font-semibold">Hours</span>
                </div>
                <span className="text-xl font-bold text-luxury-rose/40 animate-pulse">:</span>
                
                <div className="flex flex-col items-center">
                  <div className="font-sans text-2xl md:text-3xl font-bold bg-white/5 border border-white/10 px-4 py-2 text-luxury-gold tracking-widest min-w-[65px] text-center">
                    {padZero(timeLeft.minutes)}
                  </div>
                  <span className="text-[9px] tracking-wider uppercase text-luxury-rose/60 mt-1 font-semibold">Mins</span>
                </div>
                <span className="text-xl font-bold text-luxury-rose/40 animate-pulse">:</span>
                
                <div className="flex flex-col items-center">
                  <div className="font-sans text-2xl md:text-3xl font-bold bg-white/5 border border-white/10 px-4 py-2 text-luxury-gold tracking-widest min-w-[65px] text-center">
                    {padZero(timeLeft.seconds)}
                  </div>
                  <span className="text-[9px] tracking-wider uppercase text-luxury-rose/60 mt-1 font-semibold">Secs</span>
                </div>
              </div>

            </div>

            {/* Right Content (Interactive Form) */}
            <div className="lg:col-span-5 bg-white/5 border border-white/10 p-8 md:p-10 backdrop-blur-md">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="flex flex-col gap-4 text-left"
                  >
                    <h3 className="font-serif text-lg font-medium text-white tracking-wider mb-2">Claim Your Invitation</h3>
                    <p className="text-[11px] text-luxury-rose/70 font-sans font-light leading-relaxed mb-4">
                      Enter your address below. We value privacy and only dispatch curated editorial offerings.
                    </p>
                    <div className="relative">
                      <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-rose/60" />
                      <input 
                        type="email" 
                        required
                        placeholder="yourname@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white/5 border border-white/15 outline-none pl-12 pr-4 py-4 text-xs font-sans text-white placeholder-luxury-rose/40 focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold transition-all duration-300"
                      />
                    </div>
                    <button 
                      type="submit" 
                      className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black text-[10px] tracking-[0.25em] font-bold uppercase py-4 flex justify-center items-center gap-1.5 transition-colors duration-300 shadow-luxury"
                    >
                      Access Code <ArrowRight size={13} />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="text-center py-6 flex flex-col items-center justify-center space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full border border-luxury-gold flex items-center justify-center bg-luxury-gold/10 text-luxury-gold mb-2">
                      <Check size={20} />
                    </div>
                    <h3 className="font-serif text-xl font-normal text-white">Welcome to Club Lumière</h3>
                    <p className="text-xs text-luxury-rose/80 font-sans leading-relaxed max-w-[280px]">
                      Your 20% saving code has been unlocked. Apply it during your checkout ritual:
                    </p>
                    <div className="bg-luxury-gold/10 border border-luxury-gold/40 text-luxury-gold font-sans font-bold tracking-[0.3em] uppercase py-3.5 px-8 select-all text-sm cursor-copy shadow-gold-glow">
                      GLOW20
                    </div>
                    <span className="text-[9px] text-luxury-rose/45 uppercase tracking-wider font-semibold">Click to copy code</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default OfferBanner;
