import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Eye, Heart, X, Plus, Minus, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/mockData';
import Rating from './ui/Rating';

const Products = ({ selectedCategory, setSelectedCategory, activeProductForModal, clearActiveProductForModal }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [filter, setFilter] = useState('All');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalQty, setModalQty] = useState(1);
  const [isAddedNotify, setIsAddedNotify] = useState(false);

  // Sync category filter if selected from Categories section
  useEffect(() => {
    if (selectedCategory) {
      setFilter(selectedCategory);
    }
  }, [selectedCategory]);

  // Sync active product modal from outside (like Search or Cart click)
  useEffect(() => {
    if (activeProductForModal) {
      setSelectedProduct(activeProductForModal);
      setModalQty(1);
      clearActiveProductForModal();
    }
  }, [activeProductForModal]);

  const categoriesList = ['All', 'Skincare', 'Makeup', 'Fragrance', 'Haircare'];

  const filteredProducts = filter === 'All'
    ? products
    : products.filter(p => p.category.toLowerCase() === filter.toLowerCase());

  const handleTabChange = (cat) => {
    setFilter(cat);
    setSelectedCategory(null); // Reset parent selection to avoid sync loops
  };

  const triggerQuickView = (product) => {
    setSelectedProduct(product);
    setModalQty(1);
  };

  const handleModalAddToCart = () => {
    if (selectedProduct) {
      addToCart(selectedProduct, modalQty);
      setIsAddedNotify(true);
      setTimeout(() => setIsAddedNotify(false), 2000);
    }
  };

  return (
    <section id="products" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 flex flex-col items-center">
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.3em] text-luxury-gold-dark uppercase mb-3 font-sans">
            Bespoke Formulations
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-luxury-black mb-4">
            Our Bestselling Rituals
          </h2>
          <div className="w-12 h-[1px] bg-luxury-gold mb-6" />
          <p className="text-xs md:text-sm text-luxury-gray leading-relaxed font-sans font-light">
            Indulge in botanical skincare, color therapeutics, and exquisite scents designed for the conscious aesthete.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center items-center gap-2 md:gap-8 border-b border-luxury-light-gray/60 pb-4 mb-12 overflow-x-auto no-scrollbar max-w-2xl mx-auto">
          {categoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => handleTabChange(cat)}
              className="relative text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase py-2 px-2.5 md:px-4 text-luxury-gray hover:text-luxury-black transition-colors shrink-0"
            >
              {cat}
              {filter === cat && (
                <motion.div 
                  layoutId="activeTabUnderline"
                  className="absolute bottom-[-17px] left-0 right-0 h-[1.5px] bg-luxury-gold"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45 }}
                onMouseEnter={() => setHoveredCard(product.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group flex flex-col justify-between"
              >
                {/* Product Card Container */}
                <div className="relative overflow-hidden border border-luxury-light-gray bg-luxury-cream h-[340px] mb-4">
                  {/* Badges */}
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm border border-luxury-light-gray/40 text-[9px] font-semibold tracking-widest text-luxury-gold-dark uppercase py-1 px-2.5 z-10 shadow-luxury">
                      {product.badge}
                    </span>
                  )}

                  {/* Product Images (Swaps on hover) */}
                  <div className="w-full h-full cursor-pointer relative" onClick={() => triggerQuickView(product)}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-opacity duration-700"
                      style={{ opacity: hoveredCard === product.id ? 0 : 1 }}
                    />
                    <img
                      src={product.hoverImage}
                      alt={`${product.name} alternate`}
                      className="w-full h-full object-cover absolute inset-0 transition-opacity duration-700"
                      style={{ opacity: hoveredCard === product.id ? 1 : 0 }}
                    />
                  </div>

                  {/* Quick Action Overlay (Bottom/Center overlay) */}
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) flex items-center justify-between bg-gradient-to-t from-white/95 via-white/80 to-transparent pt-8">
                    
                    {/* Add To Cart */}
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-luxury-black hover:bg-luxury-charcoal text-luxury-cream text-[9px] font-medium tracking-[0.2em] uppercase py-3.5 flex justify-center items-center gap-1.5 transition-colors duration-300 shadow-luxury"
                    >
                      <ShoppingBag size={12} /> Add to Bag
                    </button>
                    
                    {/* Actions Panel */}
                    <div className="flex gap-2 ml-2">
                      {/* Wishlist toggle */}
                      <button
                        onClick={() => toggleWishlist(product)}
                        className={`p-3 border rounded-none transition-all duration-300 ${isInWishlist(product.id) ? 'bg-luxury-gold/10 border-luxury-gold text-luxury-gold-dark' : 'bg-white border-luxury-light-gray text-luxury-charcoal hover:border-luxury-black'}`}
                        aria-label="Add to Wishlist"
                      >
                        <Heart size={13} className={isInWishlist(product.id) ? 'fill-luxury-gold' : ''} />
                      </button>
                      {/* Quick view button */}
                      <button
                        onClick={() => triggerQuickView(product)}
                        className="p-3 bg-white border border-luxury-light-gray text-luxury-charcoal hover:border-luxury-black transition-colors rounded-none"
                        aria-label="Quick View"
                      >
                        <Eye size={13} />
                      </button>
                    </div>

                  </div>
                </div>

                {/* Product Meta */}
                <div className="text-left font-sans px-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] tracking-widest text-luxury-gray uppercase font-semibold">
                      {product.category}
                    </span>
                    <Rating rating={product.rating} size={11} />
                  </div>
                  
                  <h3 
                    onClick={() => triggerQuickView(product)}
                    className="font-serif text-[15px] font-semibold text-luxury-black tracking-wide leading-snug hover:text-luxury-gold-dark cursor-pointer transition-colors"
                  >
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[14px] font-bold text-luxury-black">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-[10px] text-luxury-gray">
                      {product.volume}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* QUICK VIEW MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-luxury-black/50 backdrop-blur-[5px] z-50 flex items-center justify-center p-4"
            />
            {/* Modal container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", duration: 0.55 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl bg-luxury-cream shadow-luxury-lg z-50 flex flex-col md:flex-row border border-luxury-light-gray max-h-[90vh] overflow-y-auto md:overflow-visible font-sans"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 bg-white/80 p-2 text-luxury-black hover:text-luxury-gold border border-luxury-light-gray/20 rounded-none z-10 transition-colors shadow-luxury"
                aria-label="Close"
              >
                <X size={18} />
              </button>

              {/* Left Column - Images */}
              <div className="w-full md:w-1/2 relative bg-luxury-sand flex items-center h-[350px] md:h-[550px] overflow-hidden">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
                {selectedProduct.badge && (
                  <span className="absolute top-6 left-6 bg-white/95 border border-luxury-light-gray/40 text-[9px] font-semibold tracking-widest text-luxury-gold-dark uppercase py-1 px-2.5 z-10 shadow-luxury">
                    {selectedProduct.badge}
                  </span>
                )}
              </div>

              {/* Right Column - Product Details */}
              <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-between md:max-h-[550px] md:overflow-y-auto no-scrollbar text-left">
                <div>
                  {/* Category */}
                  <span className="text-[10px] tracking-[0.25em] text-luxury-gold-dark uppercase font-bold block mb-1">
                    {selectedProduct.category}
                  </span>
                  
                  {/* Title */}
                  <h3 className="font-serif text-2xl md:text-3xl font-normal text-luxury-black tracking-wide mb-3 leading-tight">
                    {selectedProduct.name}
                  </h3>

                  {/* Rating + Price */}
                  <div className="flex items-center gap-4 border-b border-luxury-light-gray/60 pb-4 mb-4">
                    <span className="font-sans text-xl font-bold text-luxury-black">
                      ${selectedProduct.price.toFixed(2)}
                    </span>
                    <div className="h-4 w-[1px] bg-luxury-light-gray" />
                    <div className="flex items-center gap-2">
                      <Rating rating={selectedProduct.rating} size={14} />
                      <span className="text-[11px] text-luxury-gray">
                        ({selectedProduct.reviewsCount} verified reviews)
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs md:text-sm text-luxury-charcoal leading-relaxed mb-6 font-light">
                    {selectedProduct.description}
                  </p>

                  {/* Size & Info */}
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between text-xs border-b border-luxury-light-gray/30 pb-2">
                      <span className="font-semibold text-luxury-charcoal">Volume</span>
                      <span className="text-luxury-gray font-medium">{selectedProduct.volume}</span>
                    </div>
                    <div className="flex flex-col text-xs border-b border-luxury-light-gray/30 pb-3">
                      <span className="font-semibold text-luxury-charcoal mb-1">Key Ingredients</span>
                      <span className="text-luxury-gray italic leading-normal font-light">
                        {selectedProduct.ingredients}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Add to Bag and Qty Controls */}
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-luxury-charcoal">Quantity</span>
                    <div className="flex items-center border border-luxury-light-gray bg-white rounded-none">
                      <button
                        onClick={() => setModalQty(q => Math.max(1, q - 1))}
                        className="p-2.5 text-luxury-gray hover:text-luxury-black transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-4 text-xs font-bold text-luxury-black">{modalQty}</span>
                      <button
                        onClick={() => setModalQty(q => q + 1)}
                        className="p-2.5 text-luxury-gray hover:text-luxury-black transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={handleModalAddToCart}
                      className="flex-1 bg-luxury-black hover:bg-luxury-charcoal text-luxury-cream text-[11px] font-medium tracking-[0.25em] uppercase py-4 flex justify-center items-center gap-2 transition-all duration-300 shadow-luxury"
                    >
                      {isAddedNotify ? (
                        <>
                          <Check size={14} className="text-luxury-gold" /> Added to Bag
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={14} /> Add to Bag
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => toggleWishlist(selectedProduct)}
                      className={`p-4 border transition-all duration-300 ${isInWishlist(selectedProduct.id) ? 'bg-luxury-gold/10 border-luxury-gold text-luxury-gold-dark' : 'bg-transparent border-luxury-light-gray text-luxury-charcoal hover:border-luxury-black'}`}
                      aria-label="Toggle Wishlist"
                    >
                      <Heart size={15} className={isInWishlist(selectedProduct.id) ? 'fill-luxury-gold' : ''} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Products;
