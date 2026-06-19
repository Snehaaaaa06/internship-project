import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, CheckCircle2 } from 'lucide-react';
import { reviews } from '../data/mockData';
import Rating from './ui/Rating';

const Reviews = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  const nextSlide = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const activeReview = reviews[index];

  return (
    <section id="reviews" className="py-20 md:py-28 bg-white border-t border-b border-luxury-light-gray/40">
      <div className="max-w-4xl mx-auto px-6 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 flex flex-col items-center">
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.3em] text-luxury-gold-dark uppercase mb-3 font-sans">
            Client Journals
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-luxury-black mb-4">
            Tested & Adored
          </h2>
          <div className="w-12 h-[1px] bg-luxury-gold" />
        </div>

        {/* Large Decorative Quote Icon */}
        <div className="absolute top-20 left-10 text-luxury-rose/10 pointer-events-none hidden md:block">
          <Quote size={150} className="fill-current" />
        </div>

        {/* Review Carousel Container */}
        <div className="relative min-h-[320px] flex flex-col justify-center items-center px-4 md:px-12 text-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeReview.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="w-full flex flex-col items-center"
            >
              {/* Star Rating */}
              <Rating rating={activeReview.rating} size={18} className="justify-center mb-6" />

              {/* Review Text */}
              <blockquote className="font-serif text-lg md:text-2xl font-light text-luxury-black tracking-wide leading-relaxed mb-8 max-w-2xl italic">
                "{activeReview.text}"
              </blockquote>

              {/* Customer Profile Row */}
              <div className="flex items-center gap-4 text-left">
                <img 
                  src={activeReview.avatar} 
                  alt={activeReview.name} 
                  className="w-14 h-14 rounded-full object-cover border border-luxury-gold/30 bg-luxury-sand"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-sans text-sm font-semibold text-luxury-black tracking-wide">{activeReview.name}</span>
                    <CheckCircle2 size={13} className="text-luxury-gold-dark fill-luxury-gold/10" aria-label="Verified Buyer" />
                  </div>
                  <div className="text-[10px] text-luxury-gray font-sans font-semibold tracking-wider uppercase mt-0.5">
                    Verified Buyer — <span className="text-luxury-gold-dark italic">{activeReview.product}</span>
                  </div>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center gap-6 mt-10">
          <button 
            onClick={prevSlide}
            className="w-12 h-12 border border-luxury-light-gray/80 hover:border-luxury-black text-luxury-charcoal hover:text-luxury-black flex items-center justify-center transition-all duration-300 rounded-none bg-white shadow-luxury"
            aria-label="Previous Review"
          >
            <ChevronLeft size={16} />
          </button>
          
          <span className="text-[10px] tracking-[0.25em] font-bold text-luxury-black uppercase select-none">
            {index + 1} / {reviews.length}
          </span>

          <button 
            onClick={nextSlide}
            className="w-12 h-12 border border-luxury-light-gray/80 hover:border-luxury-black text-luxury-charcoal hover:text-luxury-black flex items-center justify-center transition-all duration-300 rounded-none bg-white shadow-luxury"
            aria-label="Next Review"
          >
            <ChevronRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Reviews;
