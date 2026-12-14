import React, { useState } from 'react';
import { Sparkles, BookOpen, ArrowRight, Maximize2, X, ShoppingBag } from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';
import obsImage from '../assets/OBS.webp';

/**
 * OpeningBanner Component
 * 
 * Displays the opening hero showcase banner (OBS.webp) with interactive links,
 * quick access to the books featured on the banner, and a lightbox preview.
 */
export default function OpeningBanner() {
  const { books, setSelectedBookModal } = useBookStore();
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Books featured visually on the OBS banner
  const featuredBannerBooks = [
    { name: 'Hooked', author: 'Nir Eyal', searchKey: 'hooked' },
    { name: 'The Psychology of Money', author: 'Morgan Housel', searchKey: 'psychology of money' },
    { name: 'Who Will Cry When You Die?', author: 'Robin Sharma', searchKey: 'who will cry' },
    { name: 'Ego is the Enemy', author: 'Ryan Holiday', searchKey: 'ego is the enemy' },
  ];

  const handleOpenBook = (searchKey) => {
    const found = books.find(
      (b) => b.title.toLowerCase().includes(searchKey.toLowerCase()) || 
             b.author.toLowerCase().includes(searchKey.toLowerCase())
    );
    if (found) {
      setSelectedBookModal(found);
    } else {
      // Fallback: scroll to catalog
      const catalogEl = document.getElementById('catalog');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="opening-banner-section" id="featured-banner">
      {/* Decorative ambient glow */}
      <div className="opening-banner-glow" />

      <div className="opening-banner-header">
        <div className="opening-banner-badge">
          <Sparkles size={14} />
          <span>Featured Reading Showcase</span>
        </div>
        <h2 className="opening-banner-title">
          Which Book Do You Want To Read?
        </h2>
        <p className="opening-banner-subtitle">
          Confused on what to read next? Browse our editor-curated public domain book catalogue and timeless bestsellers.
        </p>
      </div>

      {/* Main Clickable Banner Card linking to Catalog */}
      <div className="opening-banner-frame">
        <a 
          href="#catalog" 
          className="opening-banner-link" 
          title="Click to explore and shop books in our catalog"
          aria-label="Shop our featured books catalog"
        >
          <img 
            src={obsImage} 
            alt="Which Book Do You Want To Read? - Online Book Store Featured Banner" 
            className="opening-banner-img"
            loading="eager"
            onError={(e) => {
              // Fallback to public root path if bundled import fails
              e.currentTarget.src = '/OBS.webp';
            }}
          />
          <div className="opening-banner-overlay">
            <span className="opening-banner-cta-pill">
              <ShoppingBag size={16} />
              <span>Shop Now &amp; Explore Catalog</span>
              <ArrowRight size={16} />
            </span>
          </div>
        </a>

        {/* Action toolbar below banner */}
        <div className="opening-banner-toolbar">
          <div className="featured-books-pills">
            <span className="pills-label">Featured in this banner:</span>
            {featuredBannerBooks.map((item, idx) => (
              <button
                key={idx}
                type="button"
                className="banner-book-pill"
                onClick={() => handleOpenBook(item.searchKey)}
                title={`View details for "${item.name}" by ${item.author}`}
              >
                <BookOpen size={13} />
                <span>{item.name}</span>
              </button>
            ))}
          </div>

          <div className="banner-toolbar-actions">
            <a href="#catalog" className="btn-primary banner-action-btn">
              <BookOpen size={16} />
              <span>Shop Catalog</span>
            </a>
            <button
              type="button"
              className="btn-secondary banner-action-btn"
              onClick={() => setIsLightboxOpen(true)}
              title="View full-size high resolution image"
            >
              <Maximize2 size={16} />
              <span>Expand Image</span>
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Full Resolution Image */}
      {isLightboxOpen && (
        <div 
          className="modal-backdrop" 
          onClick={() => setIsLightboxOpen(false)}
          style={{ zIndex: 9999 }}
        >
          <div 
            className="lightbox-modal-content" 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={18} color="var(--accent-primary)" />
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600 }}>
                  Opening Page Banner (OBS.webp)
                </h3>
              </div>
              <button 
                type="button" 
                className="modal-close-btn"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close image modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="lightbox-img-wrapper">
              <img 
                src={obsImage} 
                alt="Full resolution OBS.webp banner"
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '8px' }}
                onError={(e) => { e.currentTarget.src = '/OBS.webp'; }}
              />
            </div>

            <div className="lightbox-modal-footer">
              <a 
                href="#catalog" 
                className="btn-primary"
                onClick={() => setIsLightboxOpen(false)}
              >
                <ShoppingBag size={16} />
                <span>Explore Catalog &amp; Shop Now</span>
              </a>
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => setIsLightboxOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
