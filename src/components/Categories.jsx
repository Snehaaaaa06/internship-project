import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../data/mockData';
import { ArrowUpRight } from 'lucide-react';

const Categories = ({ onSelectCategory }) => {
  return (
    <section id="categories" className="py-20 md:py-28 bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 flex flex-col items-center">
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.3em] text-luxury-gold-dark uppercase mb-3 font-sans">
            Curated Collections
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-luxury-black mb-4">
            Shop by Category
          </h2>
          <div className="w-12 h-[1px] bg-luxury-gold mb-6" />
          <p className="text-xs md:text-sm text-luxury-gray leading-relaxed font-sans font-light">
            Indulge your senses with our clean, botanical beauty solutions designed to elevate your everyday routines.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onClick={() => {
                onSelectCategory(category.name);
                // Scroll to products
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group cursor-pointer relative h-[450px] overflow-hidden border border-luxury-light-gray bg-luxury-sand"
            >
              {/* Category Image */}
              <img 
                src={category.image} 
                alt={category.name} 
                className="w-full h-full object-cover transition-transform duration-[1.2s] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-105"
              />
              
              {/* Dark subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/70 via-luxury-black/10 to-transparent transition-opacity duration-500 group-hover:opacity-80" />

              {/* Category Content Overlay */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-left">
                
                {/* Count badge */}
                <span className="text-[10px] font-semibold tracking-widest text-luxury-rose uppercase mb-1.5 font-sans">
                  {category.itemCount} Products
                </span>

                {/* Name */}
                <h3 className="font-serif text-2xl font-normal text-white tracking-wide mb-2">
                  {category.name}
                </h3>

                {/* Description (collapses and slides in) */}
                <div className="h-0 opacity-0 overflow-hidden transition-all duration-500 group-hover:h-[48px] group-hover:opacity-100 group-hover:mb-4">
                  <p className="text-[11px] text-luxury-rose/90 leading-relaxed font-sans font-light">
                    {category.description}
                  </p>
                </div>

                {/* Action Link */}
                <div className="flex items-center gap-1 text-[10px] tracking-[0.2em] font-semibold text-luxury-gold uppercase pt-2 border-t border-white/20">
                  Explore Ritual <ArrowUpRight size={12} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Categories;
