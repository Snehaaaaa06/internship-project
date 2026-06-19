import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, 
  Search, 
  Heart, 
  Menu, 
  X, 
  User, 
  Trash2, 
  Plus, 
  Minus,
  ArrowRight
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/mockData';

const Navbar = ({ onProductSelect }) => {
  const {
    cartItems,
    wishlistItems,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
    updateQuantity,
    removeFromCart,
    getCartTotal,
    getCartCount
  } = useCart();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);

  const promos = [
    "COMPLIMENTARY SHIPPING ON ORDERS OVER $75",
    "USE CODE GLOW20 FOR 20% OFF ALL BESTSELLERS",
    "100% CLEAN, CRUELTY-FREE & VEGAN FORMULAS"
  ];

  // Scroll listener for sticky styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Promo ticker rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % promos.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const filteredProducts = searchQuery
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <>
      {/* 1. TOP PROMO TICKER */}
      <div className="bg-luxury-black text-luxury-cream text-[10px] tracking-[0.2em] py-2.5 px-4 text-center font-sans font-medium flex justify-center items-center overflow-hidden h-[36px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={tickerIndex}
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -15, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="uppercase"
          >
            {promos[tickerIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. MAIN HEADER NAVIGATION */}
      <header className={`w-full z-40 transition-all duration-300 ${scrolled ? 'sticky top-0 glassmorphism shadow-luxury' : 'bg-transparent border-b border-luxury-light-gray/20'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          
          {/* Burger menu for Mobile */}
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-luxury-black p-1 hover:text-luxury-gold transition-colors"
          >
            <Menu size={22} />
          </button>

          {/* Nav Links - Left side (Desktop Only) */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] font-medium tracking-[0.2em] uppercase text-luxury-charcoal">
            <a href="#hero" className="premium-underline hover:text-luxury-black transition-colors">Home</a>
            <a href="#categories" className="premium-underline hover:text-luxury-black transition-colors">Collections</a>
            <a href="#products" className="premium-underline hover:text-luxury-black transition-colors">Shop</a>
            <a href="#reviews" className="premium-underline hover:text-luxury-black transition-colors">Reviews</a>
          </nav>

          {/* Elegant Logo (Serif) */}
          <a href="#" className="absolute left-1/2 -translate-x-1/2 md:static md:-translate-x-0">
            <h1 className="text-2xl md:text-3xl font-bold tracking-[0.35em] text-luxury-black font-serif uppercase">
              Lumière
            </h1>
          </a>

          {/* Action Icons - Right side */}
          <div className="flex items-center gap-5 text-luxury-black">
            {/* Search Toggle */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="p-1 hover:text-luxury-gold transition-colors"
              aria-label="Search products"
            >
              <Search size={20} />
            </button>

            {/* Profile (Desktop only) */}
            <button className="hidden md:block p-1 hover:text-luxury-gold transition-colors" aria-label="Account">
              <User size={20} />
            </button>

            {/* Wishlist Toggle Button */}
            <a href="#products" className="p-1 hover:text-luxury-gold transition-colors relative flex items-center justify-center">
              <Heart size={20} />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-luxury-gold text-luxury-cream text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-gold-glow animate-pulse">
                  {wishlistItems.length}
                </span>
              )}
            </a>

            {/* Cart Button */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-1 hover:text-luxury-gold transition-colors relative flex items-center justify-center"
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={20} />
              {getCartCount() > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-luxury-black text-luxury-cream text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 3. SLIDING CART DRAWER (RIGHT) */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-luxury-black/35 backdrop-blur-[4px] z-50"
            />
            {/* Drawer */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-luxury-cream shadow-luxury-lg z-50 flex flex-col font-sans border-l border-luxury-light-gray"
            >
              {/* Header */}
              <div className="p-6 border-b border-luxury-light-gray flex justify-between items-center">
                <h3 className="font-serif text-xl font-semibold tracking-wider text-luxury-black">Your Shopping Bag ({getCartCount()})</h3>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="text-luxury-black hover:text-luxury-gold p-1 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Cart List */}
              <div className="flex-1 overflow-y-auto p-6 no-scrollbar space-y-6">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col justify-center items-center text-center">
                    <ShoppingBag size={48} className="text-luxury-rose mb-4 stroke-[1.25]" />
                    <p className="font-serif text-lg text-luxury-black tracking-wide mb-1">Your bag is empty</p>
                    <p className="text-luxury-gray text-xs max-w-[250px] leading-relaxed mb-6">Explore our curated collections to start building your luxury beauty ritual.</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="bg-luxury-black hover:bg-luxury-charcoal text-luxury-cream text-[11px] font-medium tracking-[0.2em] uppercase py-3 px-8 transition-colors duration-300"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div key={item.product.id} className="flex gap-4 border-b border-luxury-light-gray/50 pb-6 last:border-0 last:pb-0">
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        className="w-20 h-24 object-cover bg-luxury-sand border border-luxury-light-gray/30"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="font-serif text-sm font-semibold text-luxury-black hover:text-luxury-gold transition-colors cursor-pointer" onClick={() => { onProductSelect(item.product); setIsCartOpen(false); }}>
                              {item.product.name}
                            </h4>
                            <button 
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-luxury-rose hover:text-red-500 transition-colors p-1"
                              aria-label="Remove item"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <p className="text-xs text-luxury-gray mt-0.5">{item.product.volume}</p>
                        </div>
                        
                        <div className="flex justify-between items-center mt-2">
                          {/* Quantity control */}
                          <div className="flex items-center border border-luxury-light-gray bg-white rounded-sm">
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="px-2 py-1 text-luxury-gray hover:text-luxury-black transition-colors"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="px-3 text-xs font-semibold text-luxury-black">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="px-2 py-1 text-luxury-gray hover:text-luxury-black transition-colors"
                            >
                              <Plus size={11} />
                            </button>
                          </div>
                          {/* Price */}
                          <span className="font-sans text-sm font-semibold text-luxury-black">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer / Summary */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-luxury-light-gray bg-luxury-sand/20">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs tracking-wider text-luxury-gray uppercase">Subtotal</span>
                    <span className="font-sans text-lg font-bold text-luxury-black">${getCartTotal().toFixed(2)}</span>
                  </div>
                  <p className="text-[10px] text-luxury-gray leading-relaxed mb-4">Shipping and taxes calculated at checkout.</p>
                  <button 
                    onClick={() => alert("Proceeding to checkout (Demo)")}
                    className="w-full bg-luxury-black hover:bg-luxury-charcoal text-luxury-cream text-[11px] font-medium tracking-[0.25em] uppercase py-4 flex justify-center items-center gap-2 transition-colors duration-300"
                  >
                    Secure Checkout <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 4. OVERLAY SEARCH PANEL (TOP DOWN) */}
      <AnimatePresence>
        {isSearchOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="fixed inset-0 bg-luxury-black/35 backdrop-blur-[4px] z-50"
            />
            {/* Search Panel */}
            <motion.div 
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "tween", duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 left-0 right-0 bg-luxury-cream shadow-luxury-lg z-50 border-b border-luxury-light-gray"
            >
              <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col font-sans">
                {/* Search input bar */}
                <div className="flex items-center border-b border-luxury-black pb-3 mb-6">
                  <Search size={22} className="text-luxury-gray mr-3" />
                  <input 
                    type="text" 
                    placeholder="Search by product name, category, ingredient..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent border-0 outline-none text-luxury-black placeholder-luxury-gray text-lg font-serif tracking-wide focus:ring-0"
                    autoFocus
                  />
                  <button 
                    onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}
                    className="text-luxury-gray hover:text-luxury-black p-1 transition-colors"
                  >
                    <X size={22} />
                  </button>
                </div>

                {/* Search suggestions/results */}
                <div className="max-h-[300px] overflow-y-auto no-scrollbar">
                  {searchQuery === '' ? (
                    <div>
                      <h4 className="text-[10px] tracking-[0.2em] text-luxury-gray uppercase font-semibold mb-3">Popular Searches</h4>
                      <div className="flex flex-wrap gap-2">
                        {['Serum', 'Lipstick', 'Cleanser', 'Toner', 'Fragrance'].map((tag) => (
                          <button 
                            key={tag}
                            onClick={() => setSearchQuery(tag)}
                            className="text-xs px-3.5 py-1.5 bg-luxury-sand/30 hover:bg-luxury-sand text-luxury-charcoal transition-colors border border-luxury-light-gray/40 rounded-full"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : filteredProducts.length === 0 ? (
                    <div className="py-6 text-center text-luxury-gray text-sm">
                      No products found matching "{searchQuery}"
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <h4 className="text-[10px] tracking-[0.2em] text-luxury-gray uppercase font-semibold">Matching Products ({filteredProducts.length})</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredProducts.map((product) => (
                          <div 
                            key={product.id}
                            onClick={() => {
                              onProductSelect(product);
                              setIsSearchOpen(false);
                              setSearchQuery('');
                            }}
                            className="flex gap-3 p-2 hover:bg-luxury-sand/30 border border-transparent hover:border-luxury-light-gray/40 cursor-pointer transition-all duration-300"
                          >
                            <img src={product.image} alt={product.name} className="w-12 h-16 object-cover bg-luxury-sand" />
                            <div className="flex flex-col justify-center">
                              <span className="font-serif text-sm font-semibold text-luxury-black">{product.name}</span>
                              <span className="text-[11px] text-luxury-gray mt-0.5">{product.category} — ${product.price.toFixed(2)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 5. MOBILE NAVIGATION MENU (LEFT DRAWER) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-luxury-black/35 backdrop-blur-[4px] z-50"
            />
            {/* Sidebar menu */}
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 left-0 bottom-0 w-4/5 max-w-xs bg-luxury-cream shadow-luxury-lg z-50 p-6 flex flex-col justify-between border-r border-luxury-light-gray"
            >
              <div>
                <div className="flex justify-between items-center mb-10">
                  <h3 className="font-serif text-lg font-bold tracking-widest text-luxury-black">LUMIÈRE</h3>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-luxury-black hover:text-luxury-gold p-1"
                  >
                    <X size={20} />
                  </button>
                </div>

                <nav className="flex flex-col gap-6 text-sm font-medium tracking-[0.2em] uppercase text-luxury-charcoal">
                  <a href="#hero" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-luxury-black">Home</a>
                  <a href="#categories" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-luxury-black">Collections</a>
                  <a href="#products" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-luxury-black">Shop</a>
                  <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-luxury-black">Reviews</a>
                </nav>
              </div>

              {/* Footer block of drawer */}
              <div className="border-t border-luxury-light-gray pt-6">
                <div className="flex items-center gap-3 text-luxury-black mb-4">
                  <User size={18} />
                  <span className="text-xs font-semibold tracking-wider uppercase">My Account</span>
                </div>
                <p className="text-[10px] text-luxury-gray leading-normal">Join Club Lumière for exclusive rewards and product reveals.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
