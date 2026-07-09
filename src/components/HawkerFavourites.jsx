import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { CookingSteam } from './NatureCultureEffects';

// Import images for Vite bundler mapping
import dishCkw from '../assets/dish_ckw.png';
import dishChickenRice from '../assets/dish_chicken_rice.png';
import dishWontons from '../assets/dish_wontons.png';
import dishClaypot from '../assets/dish_claypot.png';

const IMAGE_MAP = {
  'dish_ckw.png': dishCkw,
  'dish_chicken_rice.png': dishChickenRice,
  'dish_wontons.png': dishWontons,
  'dish_claypot.png': dishClaypot
};

export default function HawkerFavourites({ onAddToCart, onViewFullMenu }) {
  const sliderRef = useRef(null);

  // Filter signature/popular dishes for the frontpage slider
  const signatureDishes = MENU_ITEMS.filter(item => item.popular);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 328; // card width (300) + gap (28) approx
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="menu" className="favourites-section section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="favourites-header">
          <span className="favourites-pre">Signature Dishes</span>
          <h2 className="favourites-title">Our Hawker Favourites</h2>
        </div>

        {/* Custom Slider Structure */}
        <div className="slider-outer-container">
          {/* Navigation Arrows */}
          <button 
            className="slider-arrow-btn prev" 
            onClick={() => scroll('left')}
            aria-label="Previous Dishes"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            className="slider-arrow-btn next" 
            onClick={() => scroll('right')}
            aria-label="Next Dishes"
          >
            <ChevronRight size={24} />
          </button>

          {/* Slider Content */}
          <div className="slider-container" ref={sliderRef}>
            {signatureDishes.map((dish) => {
              // Resolve Image Asset
              const imageSrc = IMAGE_MAP[dish.image] || dishCkw;

              return (
                <div key={dish.id} className="dish-card">
                  <div className="dish-image-wrapper">
                    <img 
                      src={imageSrc} 
                      alt={dish.name} 
                      className="dish-img"
                    />
                    <div className="dish-price-tag">
                      £{dish.price.toFixed(2)}
                    </div>
                    {/* Steam effect on hover */}
                    <CookingSteam />
                  </div>

                  <div className="dish-details">
                    <h3 className="dish-title">{dish.name}</h3>
                    <p className="dish-desc">{dish.desc}</p>
                    
                    <div className="dish-actions">
                      <button 
                        className="btn btn-secondary add-cart-btn-small" 
                        onClick={() => onAddToCart(dish)}
                      >
                        <Plus size={14} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                        Add to Order
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* View Full Menu Button */}
        <div className="view-menu-wrapper">
          <button className="btn btn-secondary" onClick={onViewFullMenu}>
            View Full Menu &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
