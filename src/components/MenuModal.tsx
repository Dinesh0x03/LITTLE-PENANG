'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, Search, Plus, Sparkles } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { MenuItem } from '../types/menu';
import { IMAGE_MAP } from '../data/imageMap';
import dishCkw from '@/assets/dish_ckw.png';

const CATEGORIES = ['All', 'Main Course', 'Traditional', 'Vegetarian', 'Street Food', 'Drinks', 'Kids Menu'];

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (dish: MenuItem) => void;
}

export default function MenuModal({ isOpen, onClose, onAddToCart }: MenuModalProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [spiceLevels, setSpiceLevels] = useState<Record<string, string>>({});

  if (!isOpen) return null;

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
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content menu-modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ width: '100%', maxWidth: '850px' }}
      >
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close menu">
          <X size={20} />
        </button>

        {/* Modal Header */}
        <h2 className="modal-title">Our Hawker Menu</h2>
        <p className="modal-subtitle">Freshly cooked to order with genuine ingredients from Malaysia.</p>

        {/* Search Bar & Category Navigation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
          {/* Search bar */}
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

          {/* Category Tabs */}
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

        {/* Menu Items Grid */}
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
                    
                    {/* Tags */}
                    <div className="menu-item-tags" style={{ marginBottom: '12px' }}>
                      {item.popular && (
                        <span className="menu-item-tag popular">
                          <Sparkles size={8} style={{ display: 'inline', marginRight: '3px' }} />
                          Jack&apos;s Recommendation
                        </span>
                      )}
                      {item.spicy && <span className="menu-item-tag spicy">🌶️ Spicy</span>}
                    </div>

                    {/* Customizations & Actions Row */}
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
