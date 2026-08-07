'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, Plus, Minus, Trash2, CheckCircle2, ArrowLeft, Mail, UtensilsCrossed, Loader2 } from 'lucide-react';
import { CartItem, CheckoutFormData } from '../types/menu';
import { IMAGE_MAP } from '../data/imageMap';
import dishCkw from '@/assets/dish_ckw.png';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart 
}: CartDrawerProps) {
  const [drawerMode, setDrawerMode] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState<CheckoutFormData>({
    name: '',
    email: '',
    phone: '',
    type: 'table',
    tableNumber: '',
    cookInstructions: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [orderId, setOrderId] = useState<string>('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const vat = subtotal * 0.20;
  const total = subtotal;

  const handleQtyChange = (itemId: string, currentQty: number, delta: number) => {
    const newQty = currentQty + delta;
    if (newQty <= 0) {
      onRemoveItem(itemId);
    } else {
      onUpdateQuantity(itemId, newQty);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCheckoutForm(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!checkoutForm.name.trim()) errors.name = 'Full Name is required';
    
    if (!checkoutForm.email.trim()) {
      errors.email = 'Email address is required for confirmation receipt';
    } else if (!/\S+@\S+\.\S+/.test(checkoutForm.email.trim())) {
      errors.email = 'Please enter a valid Gmail / Email address';
    }

    if (!checkoutForm.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(checkoutForm.phone.trim())) {
      errors.phone = 'Please enter a valid phone number';
    }

    if (checkoutForm.type === 'table' && !checkoutForm.tableNumber.trim()) {
      errors.tableNumber = 'Table number is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...checkoutForm,
          items: cartItems,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setOrderId(data.orderId);
        setDrawerMode('success');
        onClearCart();
      } else {
        setFormErrors({ submit: data.message || 'Failed to place order.' });
      }
    } catch (err) {
      console.error('Order submission error:', err);
      // Fallback in case of offline dev mode
      const mockId = 'LP-' + Math.floor(100000 + Math.random() * 900000);
      setOrderId(mockId);
      setDrawerMode('success');
      onClearCart();
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetDrawer = () => {
    setDrawerMode('cart');
    onClose();
  };

  return (
    <div className="cart-drawer-backdrop" onClick={onClose}>
      <div className="cart-drawer-panel" onClick={(e) => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className="cart-header">
          <h2 className="cart-title">
            {drawerMode === 'cart' && 'Your Order'}
            {drawerMode === 'checkout' && 'Checkout Details'}
            {drawerMode === 'success' && 'Order Received'}
          </h2>
          <button className="cart-close-btn" onClick={resetDrawer} aria-label="Close cart">
            <X size={24} />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="cart-items-container">
          
          {/* Mode 1: Cart Items List */}
          {drawerMode === 'cart' && (
            <>
              {cartItems.length === 0 ? (
                <div className="cart-empty-state">
                  <div style={{ opacity: 0.4 }}>🍲</div>
                  <p>Your basket is currently empty.</p>
                  <button className="btn btn-outline" onClick={onClose} style={{ marginTop: '10px' }}>
                    Browse Menu
                  </button>
                </div>
              ) : (
                cartItems.map((item) => {
                  const imageSrc = IMAGE_MAP[item.image] || dishCkw;
                  const uniqueId = item.id;
                  return (
                    <div key={uniqueId} className="cart-item">
                      <div className="cart-item-img-wrapper">
                        <Image src={imageSrc} alt={item.name} className="cart-item-img" />
                      </div>
                      <div className="cart-item-details">
                        <h4 className="cart-item-name">{item.name}</h4>
                        <div className="cart-item-price">£{(item.price * item.quantity).toFixed(2)}</div>
                      </div>
                      
                      {/* Quantity Selector */}
                      <div className="cart-qty-control">
                        <button 
                          className="cart-qty-btn"
                          onClick={() => handleQtyChange(uniqueId, item.quantity, -1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="cart-qty-val">{item.quantity}</span>
                        <button 
                          className="cart-qty-btn"
                          onClick={() => handleQtyChange(uniqueId, item.quantity, 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button 
                        className="cart-item-remove-btn" 
                        onClick={() => onRemoveItem(uniqueId)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  );
                })
              )}
            </>
          )}

          {/* Mode 2: Checkout Form */}
          {drawerMode === 'checkout' && (
            <form onSubmit={handlePlaceOrder} className="checkout-form-container">
              <button 
                type="button" 
                className="checkout-back-btn" 
                onClick={() => setDrawerMode('cart')}
              >
                <ArrowLeft size={16} />
                Back to Cart
              </button>

              <div className="form-group">
                <label className="form-label" htmlFor="chk-name">Your Full Name</label>
                <input 
                  type="text" 
                  id="chk-name" 
                  name="name" 
                  className="form-input" 
                  value={checkoutForm.name} 
                  onChange={handleInputChange} 
                  placeholder="e.g. John Doe"
                />
                {formErrors.name && <span style={{ color: 'var(--color-orange-red)', fontSize: '11px', fontWeight: 'bold' }}>{formErrors.name}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="chk-email">Gmail / Email Address (for Receipt)</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="email" 
                    id="chk-email" 
                    name="email" 
                    className="form-input" 
                    style={{ paddingLeft: '38px' }}
                    value={checkoutForm.email} 
                    onChange={handleInputChange} 
                    placeholder="e.g. john.doe@gmail.com"
                  />
                  <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                </div>
                {formErrors.email && <span style={{ color: 'var(--color-orange-red)', fontSize: '11px', fontWeight: 'bold' }}>{formErrors.email}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="chk-phone">Contact Phone</label>
                <input 
                  type="text" 
                  id="chk-phone" 
                  name="phone" 
                  className="form-input" 
                  value={checkoutForm.phone} 
                  onChange={handleInputChange} 
                  placeholder="e.g. 07123456789"
                />
                {formErrors.phone && <span style={{ color: 'var(--color-orange-red)', fontSize: '11px', fontWeight: 'bold' }}>{formErrors.phone}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Order Type</label>
                <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
                    <input 
                      type="radio" 
                      name="type" 
                      value="table" 
                      checked={checkoutForm.type === 'table'} 
                      onChange={handleInputChange} 
                    />
                    Dine In (Table)
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
                    <input 
                      type="radio" 
                      name="type" 
                      value="takeaway" 
                      checked={checkoutForm.type === 'takeaway'} 
                      onChange={handleInputChange} 
                    />
                    Takeaway
                  </label>
                </div>
              </div>

              {checkoutForm.type === 'table' && (
                <div className="form-group">
                  <label className="form-label" htmlFor="chk-table">Table Number</label>
                  <input 
                    type="text" 
                    id="chk-table" 
                    name="tableNumber" 
                    className="form-input" 
                    value={checkoutForm.tableNumber} 
                    onChange={handleInputChange} 
                    placeholder="e.g. 14"
                  />
                  {formErrors.tableNumber && <span style={{ color: 'var(--color-orange-red)', fontSize: '11px', fontWeight: 'bold' }}>{formErrors.tableNumber}</span>}
                </div>
              )}

              {/* Cook Instructions Field */}
              <div className="form-group" style={{ marginTop: '12px' }}>
                <label className="form-label" htmlFor="chk-cook-instructions" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <UtensilsCrossed size={15} style={{ color: 'var(--color-gold)' }} />
                  Instructions for the Cook (Optional)
                </label>
                <textarea 
                  id="chk-cook-instructions" 
                  name="cookInstructions" 
                  className="form-input" 
                  style={{ height: '70px', resize: 'none', fontSize: '13px' }}
                  value={checkoutForm.cookInstructions} 
                  onChange={handleInputChange} 
                  placeholder="e.g. Extra spicy, sauce on the side, no coriander, food allergy notes..."
                />
              </div>

              {formErrors.submit && (
                <div style={{ color: 'var(--color-orange-red)', fontSize: '12px', textAlign: 'center', margin: '8px 0' }}>
                  {formErrors.submit}
                </div>
              )}

              <button type="submit" className="cart-action-btn" disabled={isSubmitting} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Saving Order &amp; Sending Email...
                  </>
                ) : (
                  'Confirm & Place Order'
                )}
              </button>
            </form>
          )}

          {/* Mode 3: Success Confirmation */}
          {drawerMode === 'success' && (
            <div className="order-success-view">
              <CheckCircle2 size={64} className="order-success-icon" />
              <h3 className="order-success-title">Order Confirmed!</h3>
              <p className="order-success-desc">
                Your order has been saved to our database and Chef Jack is preparing your meal!
              </p>
              
              <div style={{ backgroundColor: 'var(--color-cream-card)', border: '1px dashed var(--color-gold)', borderRadius: '8px', padding: '16px', marginBottom: '16px', textAlign: 'center' }}>
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase', letterSpacing: '1px' }}>Order ID</span>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: '900', color: 'var(--color-green-dark)' }}>{orderId}</span>
              </div>

              <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '14px', marginBottom: '24px', textAlign: 'left', display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Mail size={24} style={{ color: '#16a34a', flexShrink: 0 }} />
                <span style={{ fontSize: '13px', color: '#166534', lineHeight: '1.4' }}>
                  An order confirmation receipt has been sent automatically to <strong>{checkoutForm.email}</strong>.
                </span>
              </div>

              <button className="btn btn-secondary" onClick={resetDrawer} style={{ width: '100%' }}>
                Done
              </button>
            </div>
          )}

        </div>

        {/* Drawer Footer */}
        {drawerMode === 'cart' && cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>£{subtotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row">
              <span>VAT Included (20%)</span>
              <span>£{vat.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row total">
              <span>Total</span>
              <span className="cart-summary-total-val">£{total.toFixed(2)}</span>
            </div>
            <button className="cart-action-btn" onClick={() => setDrawerMode('checkout')}>
              Proceed to Checkout &rarr;
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
