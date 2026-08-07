'use client';

import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeReview = TESTIMONIALS[currentIndex];

  return (
    <section className="testimonials-section section-padding">
      <div className="container">
        {/* Header */}
        <div className="testimonials-header">
          <span className="testimonials-pre">What People Say</span>
          <h2 className="testimonials-title">Happy Customers</h2>
        </div>

        {/* Carousel Slider */}
        <div className="testimonial-slider-container">
          <button 
            className="testimonial-nav-btn" 
            onClick={prevReview}
            aria-label="Previous Review"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="testimonial-card">
            {/* Star Ratings */}
            <div className="testimonial-stars">
              {[...Array(activeReview.stars)].map((_, i) => (
                <Star key={i} size={18} fill="#ffb100" stroke="#ffb100" />
              ))}
            </div>

            {/* Quote */}
            <p className="testimonial-quote">
              &quot;{activeReview.quote}&quot;
            </p>

            {/* Author */}
            <div className="testimonial-author-info">
              <span className="testimonial-author">
                {activeReview.name}
              </span>
              <span className="testimonial-meta">
                {activeReview.location} · {activeReview.date}
              </span>
            </div>
          </div>

          <button 
            className="testimonial-nav-btn" 
            onClick={nextReview}
            aria-label="Next Review"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
