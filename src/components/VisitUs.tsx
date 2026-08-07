'use client';

import React from 'react';
import Image from 'next/image';
import { MapPin, Clock, Navigation } from 'lucide-react';

import heroImg from '@/assets/hero_ckw.png';
import foodImg1 from '@/assets/dish_chicken_rice.png';
import foodImg2 from '@/assets/dish_wontons.png';

interface VisitUsProps {
  onGetDirectionsClick: () => void;
}

export default function VisitUs({ onGetDirectionsClick }: VisitUsProps) {
  return (
    <section id="visit-us" className="visit-section section-padding">
      <div className="container visit-grid">
        {/* Left Side: Images & Info Details */}
        <div className="visit-left">
          {/* Main Visual */}
          <div className="visit-interior-img-wrapper">
            <Image 
              src={heroImg} 
              alt="Little Penang Food Stall at Blend Family Food Hall" 
              className="visit-interior-img"
            />
          </div>

          {/* Details */}
          <div className="visit-info-details" style={{ gridColumn: 'span 2' }}>
            <div>
              <span className="visit-pre">Visit Us</span>
              <h2 className="visit-title">Find Us At</h2>
            </div>

            <div className="visit-item">
              <div className="visit-item-icon">
                <MapPin size={24} />
              </div>
              <div className="visit-item-text">
                <h4>Address</h4>
                <p>Blend Family Food Hall, Sheffield City Centre, S1 2AN</p>
              </div>
            </div>

            <div className="visit-item">
              <div className="visit-item-icon">
                <Clock size={24} />
              </div>
              <div className="visit-item-text">
                <h4>Opening Hours</h4>
                <p>Mon - Sun: 11:00 AM - 9:00 PM</p>
              </div>
            </div>

            <div>
              <button className="btn btn-secondary" onClick={onGetDirectionsClick}>
                <Navigation size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                Get Directions
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Retro Polaroids & Stamp Overlay */}
        <div className="visit-polaroid-side">
          {/* Polaroid 1 */}
          <div className="polaroid-frame">
            <div className="polaroid-img-wrapper">
              <Image 
                src={foodImg1} 
                alt="Delicious Hainanese Chicken Rice dish stall" 
                className="polaroid-img"
              />
            </div>
            <div className="polaroid-caption">Fresh Prep</div>
          </div>

          {/* Polaroid 2 */}
          <div className="polaroid-frame second">
            <div className="polaroid-img-wrapper">
              <Image 
                src={foodImg2} 
                alt="Handmade wontons in broth" 
                className="polaroid-img"
              />
            </div>
            <div className="polaroid-caption">Jack&apos;s Wontons</div>
          </div>

          {/* Decorative Malaysia Stamp */}
          <div className="stamp-malaysia">
            <span>PENANG</span>
            <span>★ ★ ★</span>
            <span>MALAYSIA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
