import React from 'react';
import { motion } from 'framer-motion';
import { brands } from '../data/mockData';

const Brands = () => {
  return (
    <section className="py-12 md:py-16 bg-luxury-cream border-b border-luxury-light-gray/40">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <p className="text-[10px] tracking-[0.3em] uppercase text-luxury-gray font-semibold text-center mb-10">
          Featured Editorial Coverage
        </p>

        {/* Brand Logos Row */}
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 lg:gap-24">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 0.5, y: 0 }}
              whileHover={{ opacity: 1, scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="font-serif text-sm md:text-lg lg:text-xl font-bold tracking-[0.35em] text-luxury-black select-none cursor-default"
            >
              {brand.name}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Brands;
