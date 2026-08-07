'use client';

import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onOrderClick: () => void;
  onReservationClick: () => void;
}

export default function Header({ cartCount, onCartClick, onOrderClick, onReservationClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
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

  return (
    <header className={`header-wrapper ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        {/* Logo Section */}
        <a href="#" className="logo-link" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div className="logo-main" style={{ fontSize: '20px', fontWeight: 'bold' }}>LITTLE PENANG</div>
              <div className="logo-sub" style={{ fontSize: '12px' }}>Authentic Malaysian Food</div>
            </div>
          </div>
        </a>

        {/* Navigation Menu */}
        <nav>
          <ul className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
            <li><a href="#home" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>Home</a></li>
            <li><a href="#our-story" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('our-story'); }}>Our Story</a></li>
            <li><a href="#menu" className="nav-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); onOrderClick(); }}>Menu</a></li>
            <li><a href="#visit-us" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('visit-us'); }}>Visit Us</a></li>
            <li><a href="#contact" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}>Contact</a></li>
          </ul>
        </nav>

        {/* Actions (Cart & Button) */}
        <div className="header-actions">
          <button className="cart-icon-btn" onClick={onCartClick} aria-label="Open Shopping Cart">
            <ShoppingBag size={24} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          <button className="btn btn-primary" onClick={onOrderClick} style={{ padding: '10px 24px', fontSize: '13px' }}>
            Order Now
          </button>

          {/* Mobile Hamburger */}
          <button className="hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Navigation Menu">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
