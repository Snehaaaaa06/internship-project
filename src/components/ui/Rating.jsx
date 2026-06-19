import React from 'react';
import { Star } from 'lucide-react';

const Rating = ({ rating, size = 16, className = "" }) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;
  
  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {[...Array(5)].map((_, i) => {
        if (i < fullStars) {
          return (
            <Star
              key={i}
              size={size}
              className="fill-luxury-gold text-luxury-gold"
            />
          );
        } else if (i === fullStars && hasHalf) {
          return (
            <div key={i} className="relative">
              <Star size={size} className="text-luxury-rose" />
              <div className="absolute top-0 left-0 overflow-hidden w-1/2">
                <Star size={size} className="fill-luxury-gold text-luxury-gold" />
              </div>
            </div>
          );
        } else {
          return (
            <Star
              key={i}
              size={size}
              className="text-luxury-rose fill-transparent"
            />
          );
        }
      })}
    </div>
  );
};

export default Rating;
