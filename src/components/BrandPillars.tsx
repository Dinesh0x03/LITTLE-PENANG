import React from 'react';
import { BookOpen, Leaf, Flame, Heart } from 'lucide-react';

export default function BrandPillars() {
  return (
    <section className="pillars-section">
      <div className="container pillars-grid">
        {/* Header Block */}
        <div className="pillars-header">
          <h2 className="pillars-main-title">Why Little Penang?</h2>
          <p className="pillars-subtitle">We bring the heart of Penang to every dish.</p>
        </div>

        {/* Pillar 1 */}
        <div className="pillar-card">
          <div className="pillar-icon-wrapper">
            <BookOpen size={36} />
          </div>
          <h3 className="pillar-title">Authentic Recipes</h3>
          <p className="pillar-desc">Traditional flavours passed down through generations.</p>
        </div>

        {/* Pillar 2 */}
        <div className="pillar-card">
          <div className="pillar-icon-wrapper">
            <Leaf size={36} />
          </div>
          <h3 className="pillar-title">Fresh Ingredients</h3>
          <p className="pillar-desc">Carefully selected for quality &amp; authenticity.</p>
        </div>

        {/* Pillar 3 */}
        <div className="pillar-card">
          <div className="pillar-icon-wrapper">
            <Flame size={36} />
          </div>
          <h3 className="pillar-title">Bold Flavours</h3>
          <p className="pillar-desc">A perfect balance of sweet, spicy, sour &amp; savoury.</p>
        </div>

        {/* Pillar 4 */}
        <div className="pillar-card">
          <div className="pillar-icon-wrapper">
            <Heart size={36} />
          </div>
          <h3 className="pillar-title">Made with Passion</h3>
          <p className="pillar-desc">Every dish is cooked with love and dedication.</p>
        </div>
      </div>
    </section>
  );
}
