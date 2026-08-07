'use client';

import React from 'react';
import Image from 'next/image';
import { Award, Globe, Heart, Utensils } from 'lucide-react';
import chefJack from '@/assets/chef_jack.png';

interface StoryProps {
  onReadStoryClick: () => void;
}

export default function Story({ onReadStoryClick }: StoryProps) {
  return (
    <section id="our-story" className="story-section section-padding">
      <div className="container story-grid">
        {/* Left Side: Chef Photo */}
        <div className="chef-photo-card">
          <div className="chef-img-wrapper">
            <Image 
              src={chefJack} 
              alt="Portrait of Chef Jack smiling in the kitchen" 
              className="chef-img"
            />
            <div className="chef-signature">Jack</div>
          </div>
        </div>

        {/* Middle Side: Story Description */}
        <div className="story-text-container">
          <span className="story-pre">Our Story</span>
          <h2 className="story-title">From Penang To Sheffield</h2>
          <p className="story-desc">
            Meet Jack, originally from Penang, Malaysia, and proud to have called the UK his home for over two decades.
          </p>
          <p className="story-desc">
            With 10 years in the food industry and a passion for authentic flavours, Jack brings you the taste of Penang&apos;s vibrant street food culture right here to Sheffield.
          </p>
          <div>
            <button className="btn btn-outline" onClick={onReadStoryClick}>
              Read Our Story
            </button>
          </div>
        </div>

        {/* Right Side: Key Highlights Dark Card */}
        <div className="story-card-dark">
          <div className="story-info-row">
            <div className="story-info-icon-wrapper">
              <Award size={28} />
            </div>
            <div>
              <h3 className="story-info-title">10+ Years</h3>
              <p className="story-info-desc">in the Food Industry</p>
            </div>
          </div>

          <div className="story-info-row">
            <div className="story-info-icon-wrapper">
              <Globe size={28} />
            </div>
            <div>
              <h3 className="story-info-title">From Penang</h3>
              <p className="story-info-desc">Malaysia</p>
            </div>
          </div>

          <div className="story-info-row">
            <div className="story-info-icon-wrapper">
              <Heart size={28} />
            </div>
            <div>
              <h3 className="story-info-title">Proudly Serving</h3>
              <p className="story-info-desc">Sheffield</p>
            </div>
          </div>

          <div className="story-info-row">
            <div className="story-info-icon-wrapper">
              <Utensils size={28} />
            </div>
            <div>
              <h3 className="story-info-title">Malaysia-Chinese</h3>
              <p className="story-info-desc">Hawker Cuisine</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
