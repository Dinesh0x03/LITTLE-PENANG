'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { MenuItem } from '../types/menu';
import { CookingSteam } from './NatureCultureEffects';
import { IMAGE_MAP } from '../data/imageMap';
import dishCkw from '@/assets/dish_ckw.png';

interface HawkerFavouritesProps {
  onAddToCart: (dish: MenuItem) => void;
  onViewFullMenu: () => void;
}

export default function HawkerFavourites({ onAddToCart, onViewFullMenu }: HawkerFavouritesProps) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const signatureDishes = MENU_ITEMS.filter(item => item.popular);

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = 328;
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="menu" className="favourites-section section-padding">
      <div className="container">
        <div className="favourites-header">
          <span className="favourites-pre">Signature Dishes</span>
          <h2 className="favourites-title">Our Hawker Favourites</h2>
        </div>

        <div className="slider-outer-container">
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

          <div className="slider-container" ref={sliderRef}>
            {signatureDishes.map((dish) => {
              const imageSrc = IMAGE_MAP[dish.image] || dishCkw;

              return (
                <div key={dish.id} className="dish-card">
                  <div className="dish-image-wrapper">
                    <Image 
                      src={imageSrc} 
                      alt={dish.name} 
                      className="dish-img"
                    />
                    <div className="dish-price-tag">
                      £{dish.price.toFixed(2)}
                    </div>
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

        <div className="view-menu-wrapper">
          <button className="btn btn-secondary" onClick={onViewFullMenu}>
            View Full Menu &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
