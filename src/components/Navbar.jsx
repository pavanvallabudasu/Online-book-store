import React, { useState, useRef, useEffect } from 'react';
import { 
  BookOpen, 
  Search, 
  X, 
  Sun, 
  Moon, 
  Coffee, 
  Heart, 
  ShoppingBag,
  User,
  ShieldCheck,
  ChevronDown,
  LogOut,
  Package,
  Mic
} from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';

/**
 * Navbar Component
 * 
 * Supports:
 * - Live catalog search
 * - Theme switcher (Light, Sepia, Dark)
 * - Wishlist and Cart triggers with reactive badges
 * - Authentication controls: Sign In button when logged out, User profile dropdown & Admin dashboard button when logged in
 */
export default function Navbar() {
  const { 
    searchQuery, 
    setSearchQuery, 
    theme, 
    setTheme, 
    cartCount, 
    wishlist, 
    setIsCartOpen, 
    setIsWishlistOpen,
    currentUser,
    setIsAuthModalOpen,
    setAuthModalMode,
    setIsProfileModalOpen,
    setIsAdminDashboardOpen,
    logout,
    setIsVoiceAssistantOpen
  } = useBookStore();

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  // Close dropdown menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Cycle through 3 themes: light -> sepia -> dark -> light
  const toggleTheme = () => {
    if (theme === 'light') setTheme('sepia');
    else if (theme === 'sepia') setTheme('dark');
    else setTheme('light');
  };

  // Get theme icon and readable label
  const getThemeInfo = () => {
    if (theme === 'light') return { icon: <Sun size={17} />, label: 'Light' };
    if (theme === 'sepia') return { icon: <Coffee size={17} />, label: 'Sepia' };
    return { icon: <Moon size={17} />, label: 'Dark' };
  };

  const themeInfo = getThemeInfo();

  const handleOpenLogin = (mode = 'user') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  return (
    <header className="navbar-sticky">
      <div className="navbar-container">
        {/* Brand Logo */}
        <a href="#home" className="brand-logo" title="PageHaven Bookstore">
          <div className="brand-icon-wrapper">
            <BookOpen size={22} strokeWidth={2.4} />
          </div>
          <div className="brand-text">
            Page<span>Haven</span>
          </div>
        </a>

        {/* Global Live Search Bar */}
        <div className="nav-search-box">
          <div className="search-input-wrapper">
            <Search size={18} />
            <input
              type="text"
              className="nav-search-input"
              placeholder="Search by title, author, or genre..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                type="button" 
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
            {/* Google Voice Search & Assistant Trigger inside Search Bar */}
            <button
              type="button"
              className="search-voice-assistant-btn"
              onClick={() => setIsVoiceAssistantOpen(true)}
              title="Search with Google Voice Assistant (Alt + V)"
              aria-label="Google Voice Search & Assistant"
            >
              <div className="google-mic-rainbow-ring">
                <Mic size={15} />
              </div>
            </button>
          </div>
        </div>

        {/* Navigation Action Buttons */}
        <div className="nav-actions">
          {/* Theme Mode Switcher */}
          <button 
            type="button" 
            className="theme-switch-btn"
            onClick={toggleTheme}
            title={`Current theme: ${themeInfo.label}. Click to cycle theme.`}
          >
            {themeInfo.icon}
            <span>{themeInfo.label}</span>
          </button>

          {/* Google Voice Assistant Quick Access Button */}
          <button
            type="button"
            className="nav-google-assistant-btn"
            onClick={() => setIsVoiceAssistantOpen(true)}
            title="Google Voice Assistant (Alt + V)"
            aria-label="Google Voice Assistant"
          >
            <div className="google-nav-dots">
              <span className="g-dot-mini blue"></span>
              <span className="g-dot-mini red"></span>
              <span className="g-dot-mini yellow"></span>
              <span className="g-dot-mini green"></span>
            </div>
            <span className="nav-asst-label">Voice AI</span>
          </button>

          {/* Wishlist Button */}
          <button
            type="button"
            className="nav-icon-btn"
            onClick={() => setIsWishlistOpen(true)}
            aria-label="View Wishlist"
            title="Saved to Wishlist"
          >
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span className="badge-count">{wishlist.length}</span>
            )}
          </button>

          {/* Cart Button */}
          <button
            type="button"
            className="nav-icon-btn"
            onClick={() => setIsCartOpen(true)}
            aria-label="View Shopping Cart"
            title="Shopping Cart"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="badge-count">{cartCount}</span>
            )}
          </button>

          {/* Admin Dashboard Quick Access Button (Visible when logged in as Admin) */}
          {currentUser?.role === 'admin' && (
            <button
              type="button"
              className="nav-admin-panel-btn"
              onClick={() => setIsAdminDashboardOpen(true)}
              title="Open Admin Management Console"
            >
              <ShieldCheck size={17} />
              <span>Admin Panel</span>
            </button>
          )}

          {/* User / Authentication Dropdown or Sign In Button */}
          {!currentUser ? (
            <div className="nav-auth-buttons">
              <button
                type="button"
                className="btn-nav-signin"
                onClick={() => handleOpenLogin('user')}
              >
                <User size={16} />
                <span>Sign In</span>
              </button>
            </div>
          ) : (
            <div className="user-profile-menu-wrap" ref={userMenuRef}>
              <button
                type="button"
                className={`user-nav-pill ${currentUser.role === 'admin' ? 'admin' : ''}`}
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                aria-expanded={isUserMenuOpen}
              >
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.name} 
                  className="user-nav-avatar"
                />
                <span className="user-nav-name">{currentUser.name.split(' ')[0]}</span>
                {currentUser.role === 'admin' ? (
                  <span className="user-role-badge admin">Admin</span>
                ) : (
                  <span className="user-role-badge user">Reader</span>
                )}
                <ChevronDown size={14} className={`dropdown-arrow ${isUserMenuOpen ? 'rotated' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {isUserMenuOpen && (
                <div className="user-dropdown-card animate-fade">
                  <div className="user-dropdown-header">
                    <div className="dropdown-user-name">{currentUser.name}</div>
                    <div className="dropdown-user-email">{currentUser.email}</div>
                  </div>

                  <div className="user-dropdown-links">
                    {currentUser.role === 'admin' && (
                      <button
                        type="button"
                        className="user-dropdown-item admin-highlight"
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          setIsAdminDashboardOpen(true);
                        }}
                      >
                        <ShieldCheck size={16} />
                        <span>Admin Dashboard</span>
                      </button>
                    )}

                    <button
                      type="button"
                      className="user-dropdown-item"
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        setIsProfileModalOpen(true);
                      }}
                    >
                      <Package size={16} />
                      <span>My Orders & History</span>
                    </button>

                    <button
                      type="button"
                      className="user-dropdown-item"
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        setIsProfileModalOpen(true);
                      }}
                    >
                      <User size={16} />
                      <span>Account & Address</span>
                    </button>

                    <button
                      type="button"
                      className="user-dropdown-item"
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        setIsWishlistOpen(true);
                      }}
                    >
                      <Heart size={16} />
                      <span>Saved Wishlist ({wishlist.length})</span>
                    </button>

                    <div className="dropdown-divider"></div>

                    <button
                      type="button"
                      className="user-dropdown-item signout"
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        logout();
                      }}
                    >
                      <LogOut size={16} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

