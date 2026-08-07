'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, Search, Plus, Sparkles } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { MenuItem } from '../types/menu';
import { IMAGE_MAP } from '../data/imageMap';
import dishCkw from '@/assets/dish_ckw.png';

const CATEGORIES = ['All', 'Main Course', 'Traditional', 'Vegetarian', 'Street Food', 'Drinks', 'Kids Menu'];

interface MenuPageProps {
  onAddToCart: (dish: MenuItem) => void;
  onBackToMain: () => void;
}

export default function MenuPage({ onAddToCart, onBackToMain }: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [spiceLevels, setSpiceLevels] = useState<Record<string, string>>({});

  const handleSpiceChange = (itemId: string, level: string) => {
    setSpiceLevels(prev => ({ ...prev, [itemId]: level }));
  };

  const handleAddClick = (item: MenuItem) => {
    const spice = spiceLevels[item.id] || 'Medium Spice';
    const customizedItem: MenuItem = {
      ...item,
      name: item.category !== 'Drinks' ? `${item.name} (${spice})` : item.name,
      originalId: item.id,
      id: item.category !== 'Drinks' ? `${item.id}-${spice}` : item.id
    };
    onAddToCart(customizedItem);
  };

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="menu-page-shell">
      <div className="menu-page-card">
        <div className="menu-page-header">
          <button className="btn btn-secondary menu-page-back-btn" onClick={onBackToMain}>
            <ArrowLeft size={16} />
            Back to Main Site
          </button>

          <div className="menu-page-title-wrap">
            <h2 className="modal-title">Our Hawker Menu</h2>
            <p className="modal-subtitle">Freshly cooked to order with genuine ingredients from Malaysia.</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '44px' }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes (e.g. Rice, Noodle, Wonton)..."
            />
            <Search
              size={18}
              style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }}
            />
          </div>

          <div className="menu-categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`menu-category-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--color-text-muted)' }}>
            No dishes found matching your query.
          </div>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((item) => {
              const imageSrc = IMAGE_MAP[item.image] || dishCkw;
              const isSpicyCategory = item.category !== 'Drinks';

              return (
                <div key={item.id} className="menu-item-row">
                  <div className="menu-item-img-wrapper">
                    <Image src={imageSrc} alt={item.name} className="menu-item-img" />
                  </div>

                  <div className="menu-item-details">
                    <div className="menu-item-header">
                      <h4 className="menu-item-name">{item.name}</h4>
                      <span className="menu-item-price">£{item.price.toFixed(2)}</span>
                    </div>

                    <p className="menu-item-desc">{item.desc}</p>

                    <div className="menu-item-tags" style={{ marginBottom: '12px' }}>
                      {item.popular && (
                        <span className="menu-item-tag popular">
                          <Sparkles size={8} style={{ display: 'inline', marginRight: '3px' }} />
                          Jack&apos;s Recommendation
                        </span>
                      )}
                      {item.spicy && <span className="menu-item-tag spicy">🌶️ Spicy</span>}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginTop: 'auto' }}>
                      {isSpicyCategory ? (
                        <select
                          className="form-input"
                          style={{ width: '120px', padding: '4px 8px', fontSize: '12px', height: '28px' }}
                          value={spiceLevels[item.id] || 'Medium Spice'}
                          onChange={(e) => handleSpiceChange(item.id, e.target.value)}
                        >
                          <option value="Mild Spice">Mild Spice</option>
                          <option value="Medium Spice">Medium Spice</option>
                          <option value="Hot Spice">Hot 🌶️</option>
                          <option value="Penang Style">Penang Hot 🌶️🌶️</option>
                        </select>
                      ) : (
                        <div style={{ width: '120px' }}></div>
                      )}

                      <button
                        className="btn btn-secondary add-cart-btn-small"
                        style={{ padding: '6px 12px', fontSize: '11px' }}
                        onClick={() => handleAddClick(item)}
                      >
                        <Plus size={12} style={{ marginRight: '2px', verticalAlign: 'middle' }} />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
