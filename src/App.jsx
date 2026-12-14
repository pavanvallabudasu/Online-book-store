import React from 'react';
import { BookStoreProvider } from './context/BookStoreContext';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import OpeningBanner from './components/OpeningBanner';
import GenrePills from './components/GenrePills';
import FilterSidebar from './components/FilterSidebar';
import BookGrid from './components/BookGrid';
import BookDetailsModal from './components/BookDetailsModal';
import SampleReaderModal from './components/SampleReaderModal';
import VirtualReadingModal from './components/VirtualReadingModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import CheckoutModal from './components/CheckoutModal';
import ToastNotification from './components/ToastNotification';
import AuthModal from './components/AuthModal';
import UserProfileModal from './components/UserProfileModal';
import AdminDashboardModal from './components/AdminDashboardModal';
import GoogleVoiceAssistant from './components/GoogleVoiceAssistant';
import Footer from './components/Footer';
import './App.css';

/**
 * Global Error Boundary to prevent blank white screens
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('PageHaven Runtime Error:', error, errorInfo);
  }

  handleReset = () => {
    try {
      localStorage.removeItem('pagehaven_books_dataset_v3');
      localStorage.removeItem('pagehaven_books_inr_v2');
    } catch {
      // ignore
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0f172a',
          color: '#f8fafc',
          padding: '2rem',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#60a5fa' }}>
            PageHaven Bookstore
          </h2>
          <p style={{ maxWidth: '500px', marginBottom: '1.5rem', color: '#94a3b8' }}>
            A temporary display error was caught: {this.state.error?.message || 'Unknown error'}.
          </p>
          <button
            onClick={this.handleReset}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#4f46e5',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            Reset Store Data & Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * Main App Component for PageHaven Online Book Store
 */
export default function App() {
  return (
    <ErrorBoundary>
      <BookStoreProvider>
        <div className="app-container" id="home">
          {/* Navigation Bar with Search, Theme switcher, Wishlist & Cart triggers */}
          <Navbar />

          {/* Main Content Body */}
          <div className="main-content">
            {/* Hero Section & Spotlight Book */}
            <HeroBanner />

            {/* Opening Featured Hero Showcase Banner (OBS.webp) */}
            <OpeningBanner />

            {/* Genre Category Quick Filter Pills */}
            <GenrePills />

            {/* Catalog Layout: Left Filter Sidebar + Right Books Grid */}
            <div className="catalog-layout">
              <FilterSidebar />
              <BookGrid />
            </div>
          </div>

          {/* Global Modals, Readers, Virtual Summary & Slide-over Drawers */}
          <BookDetailsModal />
          <SampleReaderModal />
          <VirtualReadingModal />
          <CartDrawer />
          <WishlistDrawer />
          <CheckoutModal />
          <AuthModal />
          <UserProfileModal />
          <AdminDashboardModal />
          <GoogleVoiceAssistant />
          <ToastNotification />

          {/* Bookstore Footer */}
          <Footer />
        </div>
      </BookStoreProvider>
    </ErrorBoundary>
  );
}
