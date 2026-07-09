import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2, ArrowLeft } from 'lucide-react';

// Import images for mapping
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

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart 
}) {
  const [drawerMode, setDrawerMode] = useState('cart'); // 'cart' | 'checkout' | 'success'
  const [checkoutForm, setCheckoutForm] = useState({
    name: '',
    phone: '',
    type: 'table', // 'table' | 'takeaway'
    tableNumber: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  // Subtotal & Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const vat = subtotal * 0.20; // 20% VAT included or simulated
  const total = subtotal;

  const handleQtyChange = (itemId, currentQty, delta) => {
    const newQty = currentQty + delta;
    if (newQty <= 0) {
      onRemoveItem(itemId);
    } else {
      onUpdateQuantity(itemId, newQty);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCheckoutForm(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!checkoutForm.name.trim()) errors.name = 'Name is required';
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

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Simulate order submission
    const mockOrderId = 'LP-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(mockOrderId);
    setDrawerMode('success');
    onClearCart();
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
            {drawerMode === 'checkout' && 'Checkout details'}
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
                  const uniqueId = item.cartItemId || item.id;
                  return (
                    <div key={uniqueId} className="cart-item">
                      <div className="cart-item-img-wrapper">
                        <img src={imageSrc} alt={item.name} className="cart-item-img" />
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
                <label className="form-label" htmlFor="chk-name">Your Name</label>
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

              <button type="submit" className="cart-action-btn">
                Confirm Simulated Order
              </button>
            </form>
          )}

          {/* Mode 3: Success Confirmation */}
          {drawerMode === 'success' && (
            <div className="order-success-view">
              <CheckCircle2 size={64} className="order-success-icon" />
              <h3 className="order-success-title">Order Confirmed!</h3>
              <p className="order-success-desc">
                Your simulated order has been successfully placed. Chef Jack is fired up and ready to prepare your meal!
              </p>
              <div style={{ backgroundColor: 'var(--color-cream-card)', border: '1px dashed var(--color-gold)', borderRadius: '8px', padding: '16px', marginBottom: '24px' }}>
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase', letterSpacing: '1px' }}>Order ID</span>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: '900', color: 'var(--color-green-dark)' }}>{orderId}</span>
              </div>
              <button className="btn btn-secondary" onClick={resetDrawer} style={{ width: '100%' }}>
                Done
              </button>
            </div>
          )}

        </div>

        {/* Drawer Footer (Only visible in cart selection mode with items) */}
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
