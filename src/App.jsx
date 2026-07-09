import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Story from './components/Story';
import HawkerFavourites from './components/HawkerFavourites';
import BrandPillars from './components/BrandPillars';
import Testimonials from './components/Testimonials';
import VisitUs from './components/VisitUs';
import Footer from './components/Footer';

// Modals and Drawer Components
import CartDrawer from './components/CartDrawer';
import MenuPage from './components/MenuPage';
import ReservationModal from './components/ReservationModal';
import MapModal from './components/MapModal';
import { X, Globe } from 'lucide-react';

// Penang Nature & Culture Animations
import { NatureFloaters, TrishawDivider } from './components/NatureCultureEffects';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  
  // Modal visibility states
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);

  // Cart operations
  const handleAddToCart = (item) => {
    setCartItems((prevItems) => {
      // Use cartItemId if available, otherwise use the item's id
      const uniqueId = item.cartItemId || item.id;
      const existingItemIndex = prevItems.findIndex((i) => (i.cartItemId || i.id) === uniqueId);
      
      if (existingItemIndex > -1) {
        const updated = [...prevItems];
        updated[existingItemIndex].quantity += 1;
        return updated;
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
    
    setCartOpen(true);
  };

  const handleUpdateQuantity = (itemId, newQty) => {
    setCartItems((prevItems) => 
      prevItems.map((item) => (item.cartItemId || item.id) === itemId ? { ...item, quantity: newQty } : item)
    );
  };

  const handleRemoveItem = (itemId) => {
    setCartItems((prevItems) => prevItems.filter((item) => (item.cartItemId || item.id) !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleScrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  if (menuOpen) {
    return (
      <>
        <NatureFloaters />
        <Header
          cartCount={cartCount}
          onCartClick={() => setCartOpen(true)}
          onOrderClick={() => setMenuOpen(true)}
          onReservationClick={() => setReservationOpen(true)}
        />
        <main style={{ flexGrow: 1 }}>
          <MenuPage
            onAddToCart={handleAddToCart}
            onBackToMain={() => setMenuOpen(false)}
          />
        </main>
        <Footer onNavClick={handleScrollToSection} />
        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />
      </>
    );
  }

  return (
    <>
      {/* Floating Hibiscus, Butterflies & Tropical Leaves */}
      <NatureFloaters />

      {/* Navigation Header */}
      <Header 
        cartCount={cartCount} 
        onCartClick={() => setCartOpen(true)}
        onOrderClick={() => setMenuOpen(true)} 
        onReservationClick={() => setReservationOpen(true)}
      />

      {/* Main Page Content */}
      <main style={{ flexGrow: 1 }}>
        {/* Hero Section (includes hanging lanterns + steam) */}
        <Hero 
          onExploreMenuClick={() => setMenuOpen(true)}
          onOurStoryClick={() => handleScrollToSection('our-story')}
        />

        {/* Story Section */}
        <Story 
          onReadStoryClick={() => setStoryOpen(true)}
        />

        {/* Animated Trishaw Divider — Penang Heritage Ride */}
        <TrishawDivider />

        {/* Hawker Favourites Dishes Slider (includes steam on cards) */}
        <HawkerFavourites 
          onAddToCart={handleAddToCart}
          onViewFullMenu={() => setMenuOpen(true)}
        />

        {/* Brand Core Pillars */}
        <BrandPillars />

        {/* Animated Trishaw Divider — Second one between pillars and reviews */}
        <TrishawDivider />

        {/* Customer Reviews Section */}
        <Testimonials />

        {/* Location & Polaroid Frame Section */}
        <VisitUs 
          onGetDirectionsClick={() => setMapOpen(true)}
        />
      </main>

      {/* Footer Details */}
      <Footer onNavClick={handleScrollToSection} />

      {/* =============================================================
          MODALS & SLIDE-OUT OVERLAYS
          ============================================================= */}

      <CartDrawer 
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ReservationModal 
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />

      <MapModal 
        isOpen={mapOpen}
        onClose={() => setMapOpen(false)}
      />

      {/* Expanded Chef Jack Story Info Modal */}
      {storyOpen && (
        <div className="modal-overlay" onClick={() => setStoryOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setStoryOpen(false)} aria-label="Close story">
              <X size={20} />
            </button>
            <h2 className="modal-title">Jack's Penang Roots</h2>
            <p className="modal-subtitle" style={{ color: 'var(--color-gold)' }}>A Journey of Spices &amp; Heritage</p>
            
            <div style={{ fontSize: '15px', color: 'var(--color-text-muted)', lineHeight: '1.7', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p>
                Jack grew up in the bustling streets of Georgetown, Penang—the street food capital of Malaysia. As a young boy, he watched hawker masters toss noodles over raging woks, learning that the secret to the ultimate <strong>Char Kway Teow</strong> lies in the elusive <em>"Wok Hei"</em> (breath of the wok).
              </p>
              <p>
                Twenty years ago, Jack moved to South Yorkshire. While he loved his new home in Sheffield, he deeply missed the sensory explosion of Malaysian night markets: the smell of roasting shrimp paste, the sound of sizzling soy sauce, and the warmth of a shared street food bench.
              </p>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '12px', backgroundColor: 'var(--color-cream-card)', borderRadius: '8px', borderLeft: '3px solid var(--color-gold)', margin: '10px 0' }}>
                <Globe size={32} style={{ color: 'var(--color-gold)', flexShrink: 0 }} />
                <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-green-dark)' }}>
                  "I wanted to build a bridge between Georgetown and Sheffield. Everything we cook uses spices direct from Malaysia."
                </span>
              </div>
              <p>
                <strong>Little Penang</strong> was born in Sheffield out of this longing for home. Our recipes are unchanged from the ones Jack's grandmother made: slow-simmered chicken bones for Hainanese rice, hand-pulled wonton wraps, and shrimp paste imported directly from Penang Island.
              </p>
            </div>
            
            <button className="btn btn-secondary" onClick={() => setStoryOpen(false)} style={{ width: '100%', marginTop: '24px' }}>
              Back to Main Site
            </button>
          </div>
        </div>
      )}
    </>
  );
}
