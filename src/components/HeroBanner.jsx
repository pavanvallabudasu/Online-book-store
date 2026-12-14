import React from 'react';
import { Sparkles, Dices, Star, BookOpen, ShoppingBag } from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';

/**
 * HeroBanner Component
 * 
 * Beginner Concept Explanation:
 * Hero sections introduce the app and provide immediate calls-to-action (CTAs).
 * We showcase our top bestselling book dynamically from the dataset.
 */
export default function HeroBanner() {
  const { books, pickRandomBook, setSelectedBookModal, setVirtualReadingBook, addToCart } = useBookStore();

  // Find our featured spotlight book (The Midnight Library)
  const spotlightBook = books.find((b) => b.id === 'b1') || books[0];

  return (
    <section className="hero-section">
      <div className="hero-backdrop-glow" />

      {/* Hero Left Column: Headline & Action CTAs */}
      <div className="hero-content">
        <div className="hero-tag">
          <Sparkles size={14} />
          <span>Curated Literary Sanctuary</span>
          <span className="hero-dataset-indicator">
            ⚡ Google Books Live Dataset
          </span>
        </div>

        <h1 className="hero-title">
          Lose yourself in stories that <span>inspire & transform</span>.
        </h1>

        <p className="hero-subtitle">
          Explore award-winning fiction, mind-expanding science, and timeless bestsellers.
          Powered by the rich Google Books dataset with free previews, virtual summaries, and fast delivery.
        </p>

        <div className="hero-actions">
          <a href="#catalog" className="btn-primary">
            <BookOpen size={18} />
            <span>Explore Catalog ({books.length} Books)</span>
          </a>

          <a href="#featured-banner" className="btn-secondary" title="View opening featured banner">
            <Sparkles size={18} />
            <span>Featured Showcase</span>
          </a>

          <button 
            type="button" 
            className="btn-secondary"
            onClick={pickRandomBook}
            title="Can't decide? Let us pick a book for you!"
          >
            <Dices size={18} />
            <span>Surprise Me</span>
          </button>
        </div>

        {/* Bookstore Stats */}
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">{books.length}+</span>
            <span className="stat-label">Available Titles</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">4.9 ★</span>
            <span className="stat-label">Average Review</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">Google Books</span>
            <span className="stat-label">Dataset API Active</span>
          </div>
        </div>
      </div>

      {/* Hero Right Column: Spotlight Book Card */}
      {spotlightBook && (
        <div className="hero-spotlight-card">
          <div 
            className="spotlight-cover-wrapper"
            onClick={() => setSelectedBookModal(spotlightBook)}
            style={{ cursor: 'pointer' }}
            title="Click to view details"
          >
            <img 
              src={spotlightBook.coverImage} 
              alt={spotlightBook.title} 
              loading="lazy"
            />
            <span className="spotlight-badge">★ Spotlight</span>
          </div>

          <div className="spotlight-info">
            <span className="spotlight-category">{spotlightBook.genre}</span>
            <h3 
              className="spotlight-title"
              onClick={() => setSelectedBookModal(spotlightBook)}
              style={{ cursor: 'pointer' }}
            >
              {spotlightBook.title}
            </h3>
            <p className="spotlight-author">by {spotlightBook.author}</p>

            <div className="spotlight-rating">
              <Star size={15} fill="currentColor" />
              <span>{spotlightBook.rating} ({spotlightBook.reviewsCount} reviews)</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.2rem' }}>
              <div className="spotlight-price">
                ₹{spotlightBook.price}
              </div>

              <button
                type="button"
                className="btn-secondary vr-spotlight-btn"
                onClick={() => setVirtualReadingBook(spotlightBook)}
                title="Summarize important topics before buying"
              >
                <Sparkles size={14} color="var(--accent-primary)" />
                <span>Virtual Read</span>
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.6rem' }}>
              <button
                type="button"
                className="btn-primary"
                style={{ padding: '0.45rem 0.95rem', fontSize: '0.82rem' }}
                onClick={() => addToCart(spotlightBook, 1)}
              >
                <ShoppingBag size={15} />
                <span>Add to Cart</span>
              </button>
              
              <button
                type="button"
                className="btn-secondary"
                style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
                onClick={() => setSelectedBookModal(spotlightBook)}
              >
                Details
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
