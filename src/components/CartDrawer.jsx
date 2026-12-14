import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Tag, 
  Sparkles, 
  CheckCircle2 
} from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';

/**
 * CartDrawer Component
 * 
 * Beginner Concept Explanation:
 * Displays all items added to the cart, calculates subtotals/discounts in real-time,
 * and allows users to apply promo coupons or proceed to checkout.
 */
export default function CartDrawer() {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    updateCartQuantity, 
    removeFromCart, 
    cartSubtotal, 
    cartDiscount, 
    shippingCost, 
    cartTotal,
    appliedCoupon,
    applyPromoCode,
    removeCoupon,
    setIsCheckoutOpen
  } = useBookStore();

  const [inputCode, setInputCode] = useState('');

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    const success = applyPromoCode(inputCode);
    if (success) setInputCode('');
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const freeShippingThreshold = 499;
  const amountNeededForFreeShip = Math.max(0, freeShippingThreshold - cartSubtotal);

  return (
    <div 
      className="drawer-backdrop" 
      onClick={() => setIsCartOpen(false)}
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="drawer-panel"
        onClick={(e) => e.stopPropagation()} // Prevent backdrop close when clicking panel
      >
        {/* Drawer Header */}
        <header className="drawer-header">
          <div className="drawer-title">
            <ShoppingBag size={20} color="var(--accent-primary)" />
            <span>Your Shopping Cart ({cart.length})</span>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            style={{ position: 'static' }}
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart drawer"
          >
            <X size={18} />
          </button>
        </header>

        {/* Free Shipping Progress Indicator */}
        {cart.length > 0 && (
          <div style={{ padding: '0.85rem 1.5rem', background: 'var(--bg-tertiary)', borderBottom: '1px solid var(--border-color)', fontSize: '0.82rem' }}>
            {appliedCoupon?.freeShipping || amountNeededForFreeShip === 0 ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#10B981', fontWeight: 600 }}>
                <CheckCircle2 size={16} />
                <span>You qualify for <strong>FREE Express Shipping</strong>! 🎉</span>
              </div>
            ) : (
              <div>
                <span>Add <strong>₹{amountNeededForFreeShip}</strong> more for <strong>FREE Shipping</strong></span>
                <div style={{ height: '5px', background: 'var(--border-color)', borderRadius: '99px', marginTop: '6px', overflow: 'hidden' }}>
                  <div 
                    style={{ 
                      width: `${Math.min(100, (cartSubtotal / freeShippingThreshold) * 100)}%`, 
                      height: '100%', 
                      background: 'var(--accent-primary)',
                      transition: 'width 0.3s ease'
                    }} 
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Drawer Body: Cart Items List */}
        <div className="drawer-body">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3.5rem 1rem', color: 'var(--text-muted)' }}>
              <ShoppingBag size={48} strokeWidth={1.5} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.4rem' }}>Your cart is empty</h4>
              <p style={{ fontSize: '0.85rem', marginBottom: '1.25rem' }}>
                Discover our bestseller collection and add books to read.
              </p>
              <button
                type="button"
                className="btn-primary"
                style={{ fontSize: '0.85rem' }}
                onClick={() => setIsCartOpen(false)}
              >
                Browse Books
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="drawer-item-card">
                <img 
                  src={item.coverImage} 
                  alt={item.title} 
                  className="drawer-item-cover"
                />

                <div className="drawer-item-details">
                  <div>
                    <h4 className="drawer-item-title">{item.title}</h4>
                    <p className="drawer-item-author">{item.author}</p>
                    <span className="font-mono" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      ₹{(item.price * item.quantity)}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {/* Quantity Controls */}
                    <div className="drawer-qty-controls">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        title="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="qty-display">{item.quantity}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        title="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    {/* Delete Item */}
                    <button
                      type="button"
                      style={{ color: 'var(--text-muted)', padding: '4px' }}
                      onClick={() => removeFromCart(item.id)}
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer: Totals & Checkout Button */}
        {cart.length > 0 && (
          <footer className="drawer-footer">
            {/* Promo Code Input */}
            {appliedCoupon ? (
              <div className="applied-coupon-tag">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Tag size={14} />
                  <span>Code: <strong>{appliedCoupon.code}</strong> ({appliedCoupon.description})</span>
                </div>
                <button
                  type="button"
                  onClick={removeCoupon}
                  style={{ color: 'var(--accent-primary)', fontSize: '0.78rem', textDecoration: 'underline' }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <form className="promo-input-row" onSubmit={handleApplyCoupon}>
                <input
                  type="text"
                  className="promo-input"
                  placeholder="Promo code (e.g. BOOKWORM20)"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                />
                <button type="submit" className="promo-apply-btn">
                  Apply
                </button>
              </form>
            )}

            {/* Calculations Breakdown */}
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span className="font-mono">₹{cartSubtotal}</span>
            </div>

            {cartDiscount > 0 && (
              <div className="cart-summary-row" style={{ color: '#10B981' }}>
                <span>Discount</span>
                <span className="font-mono">-₹{cartDiscount}</span>
              </div>
            )}

            <div className="cart-summary-row">
              <span>Shipping</span>
              <span className="font-mono">
                {shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}
              </span>
            </div>

            <div className="cart-summary-row total">
              <span>Estimated Total</span>
              <span className="font-mono" style={{ color: 'var(--accent-primary)' }}>
                ₹{cartTotal}
              </span>
            </div>

            {/* Checkout Action CTA */}
            <button
              type="button"
              className="btn-checkout-cta"
              onClick={handleProceedToCheckout}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}
