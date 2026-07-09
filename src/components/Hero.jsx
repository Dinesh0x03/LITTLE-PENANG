import React from 'react';
import heroCkw from '../assets/hero_ckw.png';
import { HangingLanterns, CookingSteam } from './NatureCultureEffects';

export default function Hero({ onExploreMenuClick, onOurStoryClick }) {
  return (
    <section id="home" className="hero-section">
      {/* Hanging Chinese Lanterns (Penang Georgetown Culture) */}
      <HangingLanterns />

      <div className="container hero-grid">
        {/* Left Side Content */}
        <div className="hero-content">
          <span className="tagline-accent">A Taste of</span>
          <h1 className="hero-title">
            PENANG<br />
            <span className="city">IN SHEFFIELD</span>
          </h1>
          <p className="hero-subtitle">
            Authentic Malaysian-Chinese hawker food inspired by the vibrant street food of Penang Island.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-secondary" onClick={onExploreMenuClick}>
              Explore Menu &rarr;
            </button>
            <button className="btn btn-outline" onClick={onOurStoryClick}>
              Our Story
            </button>
            
            {/* Stamp Badge */}
            <div className="stamp-badge-container">
              <div className="stamp-badge">
                <span className="stamp-text">Authentic</span>
                <span className="stamp-center">PENANG</span>
                <span className="stamp-text">Flavours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Culinary Image */}
        <div className="hero-image-container">
          <div className="hero-image-wrapper">
            <div className="hero-image-glow" />
            <div className="hero-image-ornament" />
            <img 
              src={heroCkw} 
              alt="Stylised Penang hawker food scene" 
              className="hero-img"
            />
            {/* Steam rises on hover */}
            <CookingSteam />
          </div>
        </div>
      </div>
    </section>
  );
}
