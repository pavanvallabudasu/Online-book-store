import React, { useState } from 'react';
import { 
  X, 
  User, 
  ShieldCheck, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Sparkles, 
  BookOpen, 
  CheckCircle2 
} from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';

/**
 * AuthModal Component
 * 
 * Supports:
 * 1. Reader Login (Existing users)
 * 2. Reader Sign Up (New accounts)
 * 3. Store Admin Portal (Special credential verification)
 * 4. 1-Click Instant Demo Login buttons for fast evaluation!
 */
export default function AuthModal() {
  const { 
    isAuthModalOpen, 
    setIsAuthModalOpen, 
    authModalMode, 
    setAuthModalMode, 
    login, 
    register, 
    addToast 
  } = useBookStore();

  const [activeTab, setActiveTab] = useState(authModalMode === 'admin' ? 'admin' : 'user');
  const [isRegisterMode, setIsRegisterMode] = useState(authModalMode === 'register');
  const [showPassword, setShowPassword] = useState(false);

  // Form inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isAuthModalOpen) return null;

  const handleClose = () => {
    setIsAuthModalOpen(false);
    setErrorMsg('');
  };

  const handleTabSwitch = (tab) => {
    setActiveTab(tab);
    setErrorMsg('');
    if (tab === 'admin') {
      setIsRegisterMode(false);
      setEmail('admin@pagehaven.com');
      setPassword('admin123');
    } else {
      setEmail('rahul@example.com');
      setPassword('user123');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (activeTab === 'admin') {
      // Admin Login
      const result = login(email, password, 'admin');
      if (!result.success) {
        setErrorMsg(result.error || 'Invalid admin credentials');
      }
    } else {
      // User Mode
      if (isRegisterMode) {
        if (!name.trim()) {
          setErrorMsg('Please enter your full name.');
          return;
        }
        const result = register({ name, email, password, phone, address });
        if (!result.success) {
          setErrorMsg(result.error || 'Failed to create account');
        }
      } else {
        const result = login(email, password);
        if (!result.success) {
          setErrorMsg(result.error || 'Invalid email or password');
        }
      }
    }
  };

  // 1-Click Instant Demo Logins
  const handleQuickDemoReader = () => {
    login('rahul@example.com', 'user123');
  };

  const handleQuickDemoAdmin = () => {
    login('admin@pagehaven.com', 'admin123', 'admin');
  };

  return (
    <div 
      className="modal-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div 
        className="auth-modal-card animate-fade"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          className="modal-close-btn"
          onClick={handleClose}
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>

        {/* Header Branding */}
        <div className="auth-header">
          <div className="auth-icon-badge">
            {activeTab === 'admin' ? (
              <ShieldCheck size={26} className="text-admin" />
            ) : (
              <BookOpen size={26} />
            )}
          </div>
          <h2 id="auth-modal-title" className="auth-title">
            {activeTab === 'admin' 
              ? 'Store Administrator Portal' 
              : isRegisterMode 
                ? 'Join PageHaven Community' 
                : 'Welcome Back, Reader'}
          </h2>
          <p className="auth-subtitle">
            {activeTab === 'admin'
              ? 'Access real-time store revenue, catalog CRUD, and order logistics'
              : isRegisterMode
                ? 'Create an account to track shipments and save favorite books'
                : 'Sign in to access your curated library, orders, and saved addresses'}
          </p>
        </div>

        {/* Role Segmented Tabs */}
        <div className="auth-tabs-segmented">
          <button
            type="button"
            className={`auth-tab-btn ${activeTab === 'user' ? 'active' : ''}`}
            onClick={() => handleTabSwitch('user')}
          >
            <User size={16} />
            <span>Reader Sign In</span>
          </button>
          <button
            type="button"
            className={`auth-tab-btn ${activeTab === 'admin' ? 'active' : ''}`}
            onClick={() => handleTabSwitch('admin')}
          >
            <ShieldCheck size={16} />
            <span>Admin Portal</span>
          </button>
        </div>

        {/* 1-Click Quick Demo Login Shortcuts */}
        <div className="quick-demo-section">
          <span className="quick-demo-label">Instant 1-Click Demo Logins:</span>
          <div className="quick-demo-buttons">
            <button
              type="button"
              className="quick-demo-chip user"
              onClick={handleQuickDemoReader}
              title="Sign in as Rahul Sharma (Reader)"
            >
              <User size={14} />
              <span>Demo Reader</span>
              <span className="demo-badge">user123</span>
            </button>
            <button
              type="button"
              className="quick-demo-chip admin"
              onClick={handleQuickDemoAdmin}
              title="Sign in as Store Administrator"
            >
              <ShieldCheck size={14} />
              <span>Demo Admin</span>
              <span className="demo-badge">admin123</span>
            </button>
          </div>
        </div>

        <div className="auth-divider">
          <span>or continue with credentials</span>
        </div>

        {/* Error message */}
        {errorMsg && (
          <div className="auth-error-banner">
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Main Auth Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          {/* Full Name for Registration */}
          {activeTab === 'user' && isRegisterMode && (
            <div className="form-group">
              <label htmlFor="reg-name">Full Name</label>
              <div className="input-with-icon">
                <User size={18} />
                <input
                  id="reg-name"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Priya Patel"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div className="form-group">
            <label htmlFor="auth-email">
              {activeTab === 'admin' ? 'Administrator Email' : 'Email Address'}
            </label>
            <div className="input-with-icon">
              <Mail size={18} />
              <input
                id="auth-email"
                type="email"
                className="form-control"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label htmlFor="auth-password">Password</label>
              {activeTab === 'user' && !isRegisterMode && (
                <span className="auth-forgot-hint" onClick={() => addToast('Hint: Use "user123" for demo account!', 'info')}>
                  Forgot password?
                </span>
              )}
            </div>
            <div className="input-with-icon password-wrapper">
              <Lock size={18} />
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Additional info for registration */}
          {activeTab === 'user' && isRegisterMode && (
            <div className="form-group">
              <label htmlFor="reg-address">Delivery City / Address (Optional)</label>
              <input
                id="reg-address"
                type="text"
                className="form-control"
                placeholder="e.g. Mumbai, Maharashtra"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          )}

          {/* Submit Button */}
          <button type="submit" className={`auth-submit-btn ${activeTab === 'admin' ? 'admin-theme' : ''}`}>
            <span>
              {activeTab === 'admin' 
                ? 'Enter Admin Console' 
                : isRegisterMode 
                  ? 'Create My Account' 
                  : 'Sign In to PageHaven'}
            </span>
            <ArrowRight size={18} />
          </button>
        </form>

        {/* Toggle between Login and Register (for User tab only) */}
        {activeTab === 'user' && (
          <div className="auth-footer-toggle">
            {isRegisterMode ? (
              <p>
                Already have an account?{' '}
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => {
                    setIsRegisterMode(false);
                    setErrorMsg('');
                  }}
                >
                  Sign In instead
                </button>
              </p>
            ) : (
              <p>
                New readers can sign in with any email and password, or{' '}
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => {
                    setIsRegisterMode(true);
                    setErrorMsg('');
                  }}
                >
                  create a profile
                </button>
              </p>
            )}
          </div>
        )}

        {/* Admin security note */}
        {activeTab === 'admin' && (
          <div className="admin-notice-box">
            <CheckCircle2 size={16} />
            <span>Demo mode: sign in with any email and password to create a local administrator account.</span>
          </div>
        )}
      </div>
    </div>
  );
}
