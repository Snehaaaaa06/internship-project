import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Products from './components/Products';
import OfferBanner from './components/OfferBanner';
import Reviews from './components/Reviews';
import Brands from './components/Brands';
import Footer from './components/Footer';

function AppContent() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [activeProductForModal, setActiveProductForModal] = useState(null);

  // When a user selects a product from the search panel, open the Quick View modal.
  const handleProductSelect = (product) => {
    setActiveProductForModal(product);
    // Scroll to the products section where the modal will overlay
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  const clearActiveProductForModal = () => {
    setActiveProductForModal(null);
  };

  return (
    <div className="min-h-screen bg-luxury-cream text-luxury-charcoal selection:bg-luxury-rose selection:text-luxury-black">
      <Navbar onProductSelect={handleProductSelect} />
      
      <main>
        <Hero />
        
        <Categories onSelectCategory={setSelectedCategory} />
        
        <Products 
          selectedCategory={selectedCategory} 
          setSelectedCategory={setSelectedCategory}
          activeProductForModal={activeProductForModal}
          clearActiveProductForModal={clearActiveProductForModal}
        />
        
        <OfferBanner />
        
        <Reviews />
        
        <Brands />
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
