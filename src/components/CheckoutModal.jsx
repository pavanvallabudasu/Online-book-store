import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  ShoppingBag, 
  Smartphone 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useBookStore } from '../context/BookStoreContext';

/**
 * CheckoutModal Component (INR Currency & Indian Payment Options)
 * 
 * Beginner Concept Explanation:
 * Multi-step checkout form illustrating controlled form inputs in React,
 * step-by-step state progression (`currentStep`), form validation, and
 * firing celebratory animations upon order completion.
 */
export default function CheckoutModal() {
  const { 
    isCheckoutOpen, 
    setIsCheckoutOpen, 
    cart, 
    cartTotal, 
    cartDiscount, 
    shippingCost, 
    clearCart,
    addToast,
    currentUser,
    recordOrder
  } = useBookStore();

  const [currentStep, setCurrentStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success

  // Form Fields
  const [formData, setFormData] = useState({
    fullName: currentUser?.name || 'Rahul Sharma',
    email: currentUser?.email || 'rahul.sharma@example.com',
    address: currentUser?.address || '142, 4th Cross, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    postalCode: '560038',
    country: 'India',
    paymentMethod: 'upi', // 'upi' | 'card' | 'cod'
    upiId: 'rahul@oksbi',
    cardNumber: '•••• •••• •••• 4242',
    cardExpiry: '12/28',
    cardCvc: '123'
  });

  // Keep form data prefilled with active user profile when opened
  React.useEffect(() => {
    if (isCheckoutOpen && currentUser) {
      setFormData((prev) => ({
        ...prev,
        fullName: currentUser.name || prev.fullName,
        email: currentUser.email || prev.email,
        address: currentUser.address || prev.address
      }));
    }
  }, [isCheckoutOpen, currentUser]);

  // Saved Order Receipt Info
  const [orderSummary, setOrderSummary] = useState(null);

  if (!isCheckoutOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (currentStep === 1) {
      if (!formData.fullName || !formData.email || !formData.address || !formData.city) {
        addToast('Please fill out all required shipping fields', 'error');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      // Place Order
      const newOrder = {
        orderId: 'PH-IN-' + Math.floor(100000 + Math.random() * 900000),
        userId: currentUser ? currentUser.id : null,
        items: [...cart],
        total: cartTotal,
        discount: cartDiscount,
        shipping: shippingCost,
        shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.postalCode}`,
        recipient: formData.fullName,
        email: formData.email,
        paymentMode: formData.paymentMethod.toUpperCase(),
        status: 'Confirmed',
        date: new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })
      };

      recordOrder(newOrder);
      setOrderSummary(newOrder);
      setCurrentStep(3);
      clearCart();

      // Trigger Confetti Celebration
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.warn('Confetti error:', err);
      }

      addToast('Order placed successfully! 🎉', 'success');
    }
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setCurrentStep(1);
  };

  return (
    <div 
      className="modal-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="checkout-modal-content animate-fade"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          className="modal-close-btn"
          onClick={handleClose}
          aria-label="Close checkout"
        >
          <X size={18} />
        </button>

        {/* 3-Step Progress Indicator */}
        <div className="checkout-steps-indicator">
          <div className={`step-indicator-item ${currentStep === 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
            <div className="step-bubble">{currentStep > 1 ? '✓' : '1'}</div>
            <span className="step-label">Delivery Address</span>
          </div>

          <div className={`step-indicator-item ${currentStep === 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
            <div className="step-bubble">{currentStep > 2 ? '✓' : '2'}</div>
            <span className="step-label">Payment (UPI/Card)</span>
          </div>

          <div className={`step-indicator-item ${currentStep === 3 ? 'active completed' : ''}`}>
            <div className="step-bubble">3</div>
            <span className="step-label">Confirmation</span>
          </div>
        </div>

        {/* STEP 1: Shipping Details */}
        {currentStep === 1 && (
          <form onSubmit={handleNextStep}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginBottom: '1.25rem' }}>
              Delivery Details
            </h3>

            <div className="checkout-form-grid">
              <div className="form-group full-width">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  className="form-control"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group full-width">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group full-width">
                <label>Flat, House no., Building, Street</label>
                <input
                  type="text"
                  name="address"
                  className="form-control"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>City / Town</label>
                <input
                  type="text"
                  name="city"
                  className="form-control"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>PIN Code</label>
                <input
                  type="text"
                  name="postalCode"
                  className="form-control"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                <ShieldCheck size={16} color="#10B981" />
                <span>100% Safe & Secure Checkout</span>
              </div>

              <button type="submit" className="btn-primary">
                <span>Continue to Payment</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: Payment Method */}
        {currentStep === 2 && (
          <form onSubmit={handleNextStep}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginBottom: '0.5rem' }}>
              Select Payment Method
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Total Payable Amount: <strong className="font-mono" style={{ color: 'var(--accent-primary)', fontSize: '1.2rem' }}>₹{cartTotal}</strong>
            </p>

            <div className="payment-methods-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {/* UPI Option */}
              <div 
                className={`payment-method-card ${formData.paymentMethod === 'upi' ? 'selected' : ''}`}
                onClick={() => setFormData({ ...formData, paymentMethod: 'upi' })}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                  <Smartphone size={18} color="var(--accent-primary)" />
                  <span>UPI / QR</span>
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>GPay, PhonePe, Paytm</span>
              </div>

              {/* Card Option */}
              <div 
                className={`payment-method-card ${formData.paymentMethod === 'card' ? 'selected' : ''}`}
                onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                  <CreditCard size={18} color="var(--accent-primary)" />
                  <span>Cards / NetBanking</span>
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>RuPay, Visa, Master</span>
              </div>

              {/* Cash on Delivery */}
              <div 
                className={`payment-method-card ${formData.paymentMethod === 'cod' ? 'selected' : ''}`}
                onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                  <Truck size={18} color="var(--accent-secondary)" />
                  <span>Cash on Delivery</span>
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Pay cash on arrival</span>
              </div>
            </div>

            {/* UPI Form */}
            {formData.paymentMethod === 'upi' && (
              <div className="checkout-form-grid animate-fade" style={{ gridTemplateColumns: '1fr' }}>
                <div className="form-group">
                  <label>Enter UPI ID (VPA)</label>
                  <input
                    type="text"
                    name="upiId"
                    className="form-control"
                    placeholder="yourname@okhdfcbank / mobile@upi"
                    value={formData.upiId}
                    onChange={handleInputChange}
                    required
                  />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Instant approval & verified merchant payment
                  </span>
                </div>
              </div>
            )}

            {/* Card Form */}
            {formData.paymentMethod === 'card' && (
              <div className="checkout-form-grid animate-fade">
                <div className="form-group full-width">
                  <label>Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    className="form-control"
                    placeholder="4532 •••• •••• 4242"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    name="cardExpiry"
                    className="form-control"
                    placeholder="MM/YY"
                    value={formData.cardExpiry}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="text"
                    name="cardCvc"
                    className="form-control"
                    placeholder="CVV"
                    value={formData.cardCvc}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem' }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setCurrentStep(1)}
              >
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>

              <button type="submit" className="btn-primary">
                <span>Pay ₹{cartTotal}</span>
                <Sparkles size={16} />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: Order Confirmation & Receipt */}
        {currentStep === 3 && orderSummary && (
          <div className="order-success-box animate-fade">
            <div className="success-icon-wrapper">
              <CheckCircle2 size={42} />
            </div>

            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginBottom: '0.35rem' }}>
              Order Confirmed!
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              A confirmation email has been sent to <strong>{orderSummary.email}</strong>
            </p>

            <div className="order-receipt-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <span>Order ID: <strong className="font-mono">{orderSummary.orderId}</strong></span>
                <span style={{ color: 'var(--text-muted)' }}>{orderSummary.date}</span>
              </div>

              <div style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Delivery Address:</span>
                <p style={{ fontWeight: 600 }}>{orderSummary.recipient}</p>
                <p style={{ color: 'var(--text-secondary)' }}>{orderSummary.shippingAddress}</p>
                <p style={{ color: 'var(--accent-primary)', marginTop: '4px' }}>Payment Mode: {orderSummary.paymentMode}</p>
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                <span>Total Amount Paid:</span>
                <span className="font-mono" style={{ color: 'var(--accent-primary)', fontSize: '1.2rem' }}>
                  ₹{orderSummary.total}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={handleClose}
              >
                <span>Continue Reading</span>
                <ShoppingBag size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
