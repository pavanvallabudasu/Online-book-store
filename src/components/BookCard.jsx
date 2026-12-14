import React from 'react';
import { Star, Heart, BookOpen, ShoppingBag, Eye, Sparkles } from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';

/**
 * BookCard Component
 * 
 * Beginner Concept Explanation:
 * Reusable presentational component for rendering individual book cards.
 * Receives the `book` prop and interacts with global state for wishlist, 
 * cart, sample reader, and the new Virtual Reading modal near the price.
 */
export default function BookCard({ book }) {
  const { 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    setSelectedBookModal, 
    setSampleReaderBook,
    setVirtualReadingBook
  } = useBookStore();

  const wishlisted = isInWishlist(book.id);

  return (
    <article className="book-card animate-fade">
      {/* Cover Image & Top Actions */}
      <div className="card-cover-container">
        {book.badge && (
          <span className="card-badge">{book.badge}</span>
        )}

        <button
          type="button"
          className={`card-wishlist-btn ${wishlisted ? 'wishlisted' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(book);
          }}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          title={wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
        >
          <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {book.isGoogleDataset && (
          <span className="card-google-pill" title="Verified Google Books Dataset">
            ⚡ Google Books
          </span>
        )}

        <img
          src={book.coverImage}
          alt={book.title}
          className="card-cover-image"
          loading="lazy"
          onClick={() => setSelectedBookModal(book)}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80';
          }}
        />

        {/* Hover Quick Read & View Actions */}
        <div className="card-hover-actions">
          <button
            type="button"
            className="quick-preview-btn vr-quick-glow"
            onClick={(e) => {
              e.stopPropagation();
              setVirtualReadingBook(book);
            }}
            title="Read Virtual Summary & Key Takeaways"
          >
            <Sparkles size={13} color="var(--accent-primary)" />
            <span>Virtual Read</span>
          </button>

          <button
            type="button"
            className="quick-preview-btn"
            onClick={(e) => {
              e.stopPropagation();
              setSampleReaderBook(book);
            }}
            title="Read sample chapter"
          >
            <BookOpen size={13} />
            <span>Look Inside</span>
          </button>
          
          <button
            type="button"
            className="quick-preview-btn"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBookModal(book);
            }}
            title="View full details"
          >
            <Eye size={13} />
            <span>Details</span>
          </button>
        </div>
      </div>

      {/* Book Metadata Body */}
      <div className="card-body">
        <span className="card-genre">{book.genre}</span>
        <h3 
          className="card-title" 
          onClick={() => setSelectedBookModal(book)}
          title={book.title}
        >
          {book.title}
        </h3>
        <p className="card-author">by {book.author}</p>

        <div className="card-rating-row">
          <div className="star-rating-icons">
            <Star size={14} fill="currentColor" />
          </div>
          <span style={{ fontWeight: 600 }}>{book.rating}</span>
          <span className="rating-count">({book.reviewsCount})</span>
        </div>

        {/* Virtual Reading Shortcut right above footer for instant value discovery */}
        <button
          type="button"
          className="card-vr-pill-btn"
          onClick={() => setVirtualReadingBook(book)}
          title="Worried about cost? Read 3-minute key summary & important topics first!"
        >
          <Sparkles size={13} />
          <span>Virtual Read & Topics</span>
        </button>

        {/* Price & Add to Cart Action */}
        <div className="card-footer">
          <div className="card-price-container">
            <span className="card-price">₹{book.price}</span>
            {book.originalPrice && (
              <span className="card-original-price">₹{book.originalPrice}</span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <button
              type="button"
              className="card-add-cart-btn"
              onClick={() => addToCart(book, 1)}
              aria-label={`Add ${book.title} to cart`}
            >
              <ShoppingBag size={14} />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
