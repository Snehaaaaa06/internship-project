import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowRight, Check } from 'lucide-react';

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-black text-luxury-cream border-t border-luxury-gold/20 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
        
        {/* Brand & Newsletter Column */}
        <div className="lg:col-span-5 text-left space-y-6">
          <h2 className="font-serif text-2xl font-bold tracking-[0.3em] uppercase text-white">LUMIÈRE</h2>
          <p className="text-xs text-luxury-rose/70 max-w-sm leading-relaxed font-light">
            We curate clean formulations that merge the luxury of sensory indulgence with the clinical potency of raw botanicals.
          </p>
          
          {/* Newsletter Box */}
          <div className="pt-2">
            <h3 className="text-[10px] tracking-[0.25em] font-semibold text-luxury-gold uppercase mb-3">Join Club Lumière</h3>
            <AnimatePresence mode="wait">
              {!subscribed ? (
                <motion.form 
                  key="subscribe-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubscribe} 
                  className="flex max-w-md border-b border-white/30 focus-within:border-luxury-gold transition-colors duration-300 pb-1.5"
                >
                  <input 
                    type="email" 
                    required
                    placeholder="Enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 bg-transparent border-0 outline-none text-xs text-white placeholder-luxury-rose/30 py-2 focus:ring-0"
                  />
                  <button 
                    type="submit"
                    className="text-luxury-rose hover:text-luxury-gold p-2 transition-colors"
                    aria-label="Subscribe"
                  >
                    <ArrowRight size={16} />
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="subscribe-success"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-luxury-gold text-xs font-semibold tracking-wider pt-2"
                >
                  <Check size={14} /> Thank you for subscribing to Club Lumière!
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Link Columns */}
        <div className="lg:col-span-2 text-left">
          <h3 className="text-[10px] tracking-[0.25em] font-bold text-luxury-rose uppercase mb-4">Shop</h3>
          <ul className="space-y-2.5 text-xs text-luxury-rose/70 font-light">
            <li><a href="#products" className="hover:text-luxury-gold transition-colors">Skincare</a></li>
            <li><a href="#products" className="hover:text-luxury-gold transition-colors">Makeup</a></li>
            <li><a href="#products" className="hover:text-luxury-gold transition-colors">Fragrances</a></li>
            <li><a href="#products" className="hover:text-luxury-gold transition-colors">Haircare</a></li>
            <li><a href="#products" className="hover:text-luxury-gold transition-colors">Gift Rituals</a></li>
          </ul>
        </div>

        <div className="lg:col-span-2 text-left">
          <h3 className="text-[10px] tracking-[0.25em] font-bold text-luxury-rose uppercase mb-4">Customer Care</h3>
          <ul className="space-y-2.5 text-xs text-luxury-rose/70 font-light">
            <li><a href="#" className="hover:text-luxury-gold transition-colors">Contact Support</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors">Order Tracking</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors">FAQ Journal</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors">Store Locator</a></li>
          </ul>
        </div>

        <div className="lg:col-span-3 text-left">
          <h3 className="text-[10px] tracking-[0.25em] font-bold text-luxury-rose uppercase mb-4">About Brand</h3>
          <ul className="space-y-2.5 text-xs text-luxury-rose/70 font-light">
            <li><a href="#" className="hover:text-luxury-gold transition-colors">Our Philosophy</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors">Botanical Ingredients</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors">Sustainability Promise</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors">Careers at Lumière</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors">Affiliate Circle</a></li>
          </ul>
        </div>

      </div>

      {/* Socials & Copyright Info */}
      <div className="max-w-7xl mx-auto px-6 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Side: Copyright */}
        <div className="text-[10px] text-luxury-rose/40 font-semibold tracking-wider flex items-center gap-1.5 order-2 md:order-1">
          <span>© {currentYear} LUMIÈRE BEAUTÉ. Handcrafted with</span>
          <Heart size={10} className="fill-luxury-gold text-luxury-gold animate-pulse" />
          <span>for premium skincare.</span>
        </div>

        {/* Center: Payment Icons */}
        <div className="flex gap-3 items-center order-3 text-[9px] tracking-widest text-luxury-rose/30 font-semibold uppercase">
          <span>VISA</span>
          <span className="h-2 w-[1px] bg-white/10" />
          <span>MC</span>
          <span className="h-2 w-[1px] bg-white/10" />
          <span>AMEX</span>
          <span className="h-2 w-[1px] bg-white/10" />
          <span>APPLE PAY</span>
        </div>

        {/* Right Side: Social Media links */}
        <div className="flex gap-4 order-1 md:order-3">
          <a 
            href="#" 
            className="w-8 h-8 rounded-full border border-white/15 hover:border-luxury-gold text-luxury-rose hover:text-luxury-gold flex items-center justify-center transition-all duration-300"
            aria-label="Instagram"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a 
            href="#" 
            className="w-8 h-8 rounded-full border border-white/15 hover:border-luxury-gold text-luxury-rose hover:text-luxury-gold flex items-center justify-center transition-all duration-300"
            aria-label="Facebook"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
            </svg>
          </a>
          <a 
            href="#" 
            className="w-8 h-8 rounded-full border border-white/15 hover:border-luxury-gold text-luxury-rose hover:text-luxury-gold flex items-center justify-center transition-all duration-300"
            aria-label="YouTube"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
              <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
            </svg>
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
