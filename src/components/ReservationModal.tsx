'use client';

import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, Clock, Users } from 'lucide-react';
import { ReservationFormData } from '../types/menu';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState<ReservationFormData>({
    name: '',
    phone: '',
    email: '',
    guests: '2',
    date: '',
    time: '18:00',
    notes: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Full Name is required';
    
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone.trim())) {
      tempErrors.phone = 'Enter a valid phone number';
    }

    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Enter a valid email address';
    }

    if (!formData.date) {
      tempErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (selectedDate < today) {
        tempErrors.date = 'Date cannot be in the past';
      }
    }

    if (!formData.time) tempErrors.time = 'Time is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setFormSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      guests: '2',
      date: '',
      time: '18:00',
      notes: ''
    });
    setFormSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button className="modal-close-btn" onClick={handleReset} aria-label="Close reservation modal">
          <X size={20} />
        </button>

        {!formSubmitted ? (
          /* booking Form */
          <form onSubmit={handleSubmit}>
            <h2 className="modal-title">Book a Table</h2>
            <p className="modal-subtitle">Reserve your spot at Blend Family Food Hall, Sheffield.</p>

            <div className="form-group">
              <label className="form-label" htmlFor="res-name">Full Name</label>
              <input 
                type="text" 
                id="res-name" 
                name="name" 
                className="form-input" 
                value={formData.name} 
                onChange={handleInputChange} 
                placeholder="e.g. Sarah Jenkins"
              />
              {errors.name && <span style={{ color: 'var(--color-orange-red)', fontSize: '11px', fontWeight: 'bold' }}>{errors.name}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="res-phone">Phone Number</label>
                <input 
                  type="text" 
                  id="res-phone" 
                  name="phone" 
                  className="form-input" 
                  value={formData.phone} 
                  onChange={handleInputChange} 
                  placeholder="e.g. 07123456789"
                />
                {errors.phone && <span style={{ color: 'var(--color-orange-red)', fontSize: '11px', fontWeight: 'bold' }}>{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="res-email">Email Address</label>
                <input 
                  type="email" 
                  id="res-email" 
                  name="email" 
                  className="form-input" 
                  value={formData.email} 
                  onChange={handleInputChange} 
                  placeholder="e.g. sarah@example.com"
                />
                {errors.email && <span style={{ color: 'var(--color-orange-red)', fontSize: '11px', fontWeight: 'bold' }}>{errors.email}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="res-guests">Number of Guests</label>
                <div style={{ position: 'relative' }}>
                  <select 
                    id="res-guests" 
                    name="guests" 
                    className="form-input" 
                    style={{ paddingLeft: '36px' }}
                    value={formData.guests} 
                    onChange={handleInputChange}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                  <Users size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="res-date">Date</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="date" 
                    id="res-date" 
                    name="date" 
                    className="form-input" 
                    style={{ paddingLeft: '36px' }}
                    value={formData.date} 
                    onChange={handleInputChange}
                  />
                  <Calendar size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                </div>
                {errors.date && <span style={{ color: 'var(--color-orange-red)', fontSize: '11px', fontWeight: 'bold' }}>{errors.date}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label" htmlFor="res-time">Preferred Time</label>
                <div style={{ position: 'relative' }}>
                  <select 
                    id="res-time" 
                    name="time" 
                    className="form-input" 
                    style={{ paddingLeft: '36px' }}
                    value={formData.time} 
                    onChange={handleInputChange}
                  >
                    <option value="11:30">11:30 AM (Lunch)</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="13:00">01:00 PM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="17:00">05:00 PM (Dinner)</option>
                    <option value="18:00">06:00 PM</option>
                    <option value="19:00">07:00 PM</option>
                    <option value="20:00">08:00 PM</option>
                    <option value="20:30">08:30 PM</option>
                  </select>
                  <Clock size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                </div>
                {errors.time && <span style={{ color: 'var(--color-orange-red)', fontSize: '11px', fontWeight: 'bold' }}>{errors.time}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="res-notes">Special Requests (Optional)</label>
              <textarea 
                id="res-notes" 
                name="notes" 
                className="form-input" 
                style={{ height: '80px', resize: 'none' }}
                value={formData.notes} 
                onChange={handleInputChange} 
                placeholder="e.g. Birthday celebration, high-chair needed, food allergies..."
              />
            </div>

            <button type="submit" className="form-submit-btn">
              Request Booking
            </button>
          </form>
        ) : (
          /* booking Success State */
          <div className="booking-success-view">
            <CheckCircle2 size={64} className="success-icon-check" />
            <h2 className="modal-title">Table Requested!</h2>
            <p className="modal-subtitle" style={{ marginBottom: '24px' }}>
              Thank you, {formData.name}. We&apos;ve received your request and will confirm via email shortly.
            </p>

            <div style={{ backgroundColor: 'var(--color-cream-card)', borderRadius: '12px', padding: '20px', border: '1px solid var(--color-cream-dark)', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Guests:</span>
                <span style={{ fontWeight: '700', color: 'var(--color-green-dark)' }}>{formData.guests} people</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Date:</span>
                <span style={{ fontWeight: '700', color: 'var(--color-green-dark)' }}>{formData.date}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Time:</span>
                <span style={{ fontWeight: '700', color: 'var(--color-green-dark)' }}>{formData.time}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Location:</span>
                <span style={{ fontWeight: '700', color: 'var(--color-green-dark)' }}>Blend Family Food Hall</span>
              </div>
            </div>

            <button className="btn btn-secondary" onClick={handleReset} style={{ width: '100%' }}>
              Return to Website
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
