import React, { useState, useMemo } from 'react';
import { 
  X, 
  User, 
  Package, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  Clock, 
  ShoppingBag, 
  LogOut, 
  ExternalLink,
  Save
} from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';

/**
 * UserProfileModal Component
 * 
 * Provides:
 * 1. User Account information & editable delivery address/phone.
 * 2. Order History with status tracking timeline, items breakdown, and invoice totals.
 */
export default function UserProfileModal() {
  const { 
    currentUser, 
    orders, 
    isProfileModalOpen, 
    setIsProfileModalOpen, 
    updateUserProfile, 
    logout,
    setIsCartOpen
  } = useBookStore();

  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'profile'

  // Editable Profile Form State
  const [profileName, setProfileName] = useState(currentUser?.name || '');
  const [profilePhone, setProfilePhone] = useState(currentUser?.phone || '');
  const [profileAddress, setProfileAddress] = useState(currentUser?.address || '');

  // Keep local state in sync when modal opens
  React.useEffect(() => {
    if (currentUser) {
      setProfileName(currentUser.name || '');
      setProfilePhone(currentUser.phone || '');
      setProfileAddress(currentUser.address || '');
    }
  }, [currentUser]);

  // Filter orders matching current user
  const userOrders = useMemo(() => {
    if (!currentUser) return [];
    return orders.filter(
      (o) => o.userId === currentUser.id || o.email?.toLowerCase() === currentUser.email?.toLowerCase()
    );
  }, [orders, currentUser]);

  if (!isProfileModalOpen || !currentUser) return null;

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateUserProfile({
      name: profileName,
      phone: profilePhone,
      address: profileAddress
    });
  };

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered':
        return <span className="order-badge delivered"><CheckCircle2 size={13} /> Delivered</span>;
      case 'shipped':
        return <span className="order-badge shipped"><Truck size={13} /> On the Way</span>;
      case 'processing':
        return <span className="order-badge processing"><Clock size={13} /> Packing</span>;
      case 'cancelled':
        return <span className="order-badge cancelled">Cancelled</span>;
      default:
        return <span className="order-badge confirmed"><CheckCircle2 size={13} /> Confirmed</span>;
    }
  };

  // Helper for tracking steps progression
  const getStepProgress = (status) => {
    const s = status?.toLowerCase();
    if (s === 'delivered') return 4;
    if (s === 'shipped') return 3;
    if (s === 'processing') return 2;
    return 1; // Confirmed
  };

  return (
    <div 
      className="modal-backdrop"
      onClick={() => setIsProfileModalOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <div 
        className="profile-modal-card animate-fade"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Close Button */}
        <button
          type="button"
          className="modal-close-btn"
          onClick={() => setIsProfileModalOpen(false)}
          aria-label="Close Profile"
        >
          <X size={18} />
        </button>

        {/* User Card Header */}
        <div className="profile-header-banner">
          <div className="profile-user-info">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="profile-avatar-lg"
            />
            <div>
              <div className="profile-name-row">
                <h2 id="profile-modal-title" className="profile-user-name">{currentUser.name}</h2>
                <span className={`role-pill ${currentUser.role}`}>
                  {currentUser.role === 'admin' ? (
                    <><ShieldCheck size={13} /> Store Administrator</>
                  ) : (
                    <><User size={13} /> Verified Reader</>
                  )}
                </span>
              </div>
              <p className="profile-user-email">
                <Mail size={14} />
                <span>{currentUser.email}</span>
              </p>
            </div>
          </div>

          <button 
            type="button" 
            className="profile-signout-btn" 
            onClick={logout}
            title="Sign out of your account"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Segmented Navigation Tabs */}
        <div className="profile-tabs-nav">
          <button
            type="button"
            className={`profile-tab-item ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <Package size={17} />
            <span>My Orders ({userOrders.length})</span>
          </button>
          <button
            type="button"
            className={`profile-tab-item ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <User size={17} />
            <span>Account Details & Address</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="profile-modal-body">
          {/* TAB 1: ORDER HISTORY */}
          {activeTab === 'orders' && (
            <div className="orders-tab-content">
              {userOrders.length === 0 ? (
                <div className="empty-orders-view">
                  <div className="empty-icon-circle">
                    <ShoppingBag size={32} />
                  </div>
                  <h3>No Orders Placed Yet</h3>
                  <p>Explore our bestsellers and start filling your bookshelf!</p>
                  <button 
                    type="button" 
                    className="btn-primary" 
                    style={{ marginTop: '1rem' }}
                    onClick={() => setIsProfileModalOpen(false)}
                  >
                    Browse Catalog
                  </button>
                </div>
              ) : (
                <div className="orders-list">
                  {userOrders.map((order) => {
                    const step = getStepProgress(order.status);
                    return (
                      <div key={order.orderId} className="order-history-card">
                        {/* Order Meta Bar */}
                        <div className="order-card-header">
                          <div>
                            <span className="order-id-label">Order #{order.orderId}</span>
                            <span className="order-date-text">
                              <Calendar size={13} /> {order.date}
                            </span>
                          </div>
                          <div className="order-status-wrapper">
                            {getStatusBadge(order.status)}
                          </div>
                        </div>

                        {/* Shipment Progress Stepper */}
                        {order.status !== 'Cancelled' && (
                          <div className="order-tracker-timeline">
                            <div className={`tracker-step ${step >= 1 ? 'done' : ''}`}>
                              <div className="tracker-dot"></div>
                              <span>Placed</span>
                            </div>
                            <div className={`tracker-step-line ${step >= 2 ? 'done' : ''}`}></div>
                            <div className={`tracker-step ${step >= 2 ? 'done' : ''}`}>
                              <div className="tracker-dot"></div>
                              <span>Packed</span>
                            </div>
                            <div className={`tracker-step-line ${step >= 3 ? 'done' : ''}`}></div>
                            <div className={`tracker-step ${step >= 3 ? 'done' : ''}`}>
                              <div className="tracker-dot"></div>
                              <span>In Transit</span>
                            </div>
                            <div className={`tracker-step-line ${step >= 4 ? 'done' : ''}`}></div>
                            <div className={`tracker-step ${step >= 4 ? 'done' : ''}`}>
                              <div className="tracker-dot"></div>
                              <span>Delivered</span>
                            </div>
                          </div>
                        )}

                        {/* Purchased Books List */}
                        <div className="order-items-preview">
                          {order.items?.map((item) => (
                            <div key={item.id} className="order-item-row">
                              {item.coverImage ? (
                                <img 
                                  src={item.coverImage} 
                                  alt={item.title} 
                                  className="order-item-thumb" 
                                />
                              ) : (
                                <div className="order-item-placeholder">
                                  <ShoppingBag size={18} />
                                </div>
                              )}
                              <div className="order-item-details">
                                <h4 className="order-item-title">{item.title}</h4>
                                <span className="order-item-meta">
                                  by {item.author} &bull; Qty: <strong>{item.quantity}</strong>
                                </span>
                              </div>
                              <div className="order-item-price">
                                ₹{item.price * item.quantity}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Order Footer & Delivery Address */}
                        <div className="order-card-footer">
                          <div className="order-shipping-summary">
                            <MapPin size={14} className="text-muted" />
                            <span><strong>Deliver to:</strong> {order.recipient || currentUser.name}, {order.shippingAddress}</span>
                          </div>
                          <div className="order-total-pill">
                            <span>Total Paid:</span>
                            <span className="order-final-amount">₹{order.total}</span>
                            <span className="order-paymode-badge">{order.paymentMode}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ACCOUNT PROFILE & ADDRESS */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="profile-form-content">
              <div className="profile-form-grid">
                <div className="form-group">
                  <label htmlFor="p-name">Full Name</label>
                  <div className="input-with-icon">
                    <User size={17} />
                    <input
                      id="p-name"
                      type="text"
                      className="form-control"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="p-email">Email Address</label>
                  <div className="input-with-icon">
                    <Mail size={17} />
                    <input
                      id="p-email"
                      type="email"
                      className="form-control disabled"
                      value={currentUser.email}
                      disabled
                      title="Email address is associated with your account"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="p-phone">Phone Number (For Delivery Updates)</label>
                  <div className="input-with-icon">
                    <Phone size={17} />
                    <input
                      id="p-phone"
                      type="tel"
                      className="form-control"
                      placeholder="+91 98765 43210"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="p-address">Default Delivery Address</label>
                  <div className="input-with-icon">
                    <MapPin size={17} />
                    <textarea
                      id="p-address"
                      rows={3}
                      className="form-control textarea-input"
                      placeholder="Street name, building, area, city, and postal code..."
                      value={profileAddress}
                      onChange={(e) => setProfileAddress(e.target.value)}
                    />
                  </div>
                  <span className="form-helper-text">
                    This address will be automatically pre-filled whenever you checkout!
                  </span>
                </div>
              </div>

              <div className="profile-actions-row">
                <button type="submit" className="btn-save-profile">
                  <Save size={16} />
                  <span>Save Profile Details</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
