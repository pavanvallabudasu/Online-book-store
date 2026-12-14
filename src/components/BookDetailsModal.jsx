import React, { useState } from 'react';
import { 
  X, 
  Star, 
  BookOpen, 
  Heart, 
  ShoppingBag, 
  Calendar, 
  Layers, 
  Bookmark, 
  Send,
  Sparkles,
  TrendingUp,
  Globe,
  ExternalLink
} from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';

/**
 * BookDetailsModal Component
 * 
 * Beginner Concept Explanation:
 * Displays deep metadata, reader reviews, and an interactive review submission form.
 * Includes direct access to the Virtual Reading key insights right near the price option,
 * plus interactive Google Books Reader integration.
 */
export default function BookDetailsModal() {
  const { 
    selectedBookModal, 
    setSelectedBookModal, 
    setSampleReaderBook,
    setVirtualReadingBook,
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    addReview 
  } = useBookStore();

  // Local state for the "Write a Review" form
  const [userName, setUserName] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [userComment, setUserComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  if (!selectedBookModal) return null;

  const book = selectedBookModal;
  const wishlisted = isInWishlist(book.id);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!userComment.trim()) return;

    addReview(book.id, {
      user: userName,
      rating: userRating,
      comment: userComment
    });

    // Reset local form
    setUserName('');
    setUserComment('');
    setUserRating(5);
    setShowReviewForm(false);
  };

  return (
    <div 
      className="modal-backdrop"
      onClick={() => setSelectedBookModal(null)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-book-title"
    >
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()} // Prevent clicking modal inner from closing
      >
        {/* Close Button */}
        <button
          type="button"
          className="modal-close-btn"
          onClick={() => setSelectedBookModal(null)}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Top Section: Cover & Metadata Grid */}
        <div className="book-details-modal-grid">
          {/* Left: Book Cover & Quick Reader Actions */}
          <div className="modal-cover-column">
            <img 
              src={book.coverImage} 
              alt={book.title} 
              className="modal-cover-image" 
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80';
              }}
            />
            
            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', background: 'linear-gradient(135deg, #7C3AED, #4F46E5)', boxShadow: '0 4px 14px rgba(124, 58, 237, 0.35)' }}
              onClick={() => {
                setSelectedBookModal(null);
                setVirtualReadingBook(book);
              }}
            >
              <Sparkles size={16} />
              <span>✨ Virtual Reading & Topics</span>
            </button>

            <button
              type="button"
              className="btn-secondary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => {
                setSampleReaderBook(book);
              }}
            >
              <BookOpen size={16} />
              <span>Read Sample Ch. 1</span>
            </button>

            {book.previewLink && (
              <a
                href={book.previewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-google-reader"
                title="Open interactive digitized book preview on Google Books"
              >
                <Globe size={15} />
                <span>Open Google Books Reader</span>
                <ExternalLink size={13} />
              </a>
            )}
          </div>

          {/* Right: Book Details & Actions */}
          <div className="modal-info-column">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <span className="card-genre">{book.genre}</span>
              {book.isGoogleDataset && (
                <span className="google-verified-chip">
                  ⚡ Google Books Dataset
                </span>
              )}
            </div>
            <h2 id="modal-book-title" className="modal-book-title">{book.title}</h2>
            <p className="modal-book-author">by <strong>{book.author}</strong></p>

            <div className="card-rating-row" style={{ fontSize: '0.9rem' }}>
              <div className="star-rating-icons">
                <Star size={16} fill="currentColor" />
              </div>
              <strong style={{ color: 'var(--accent-gold)' }}>{book.rating}</strong>
              <span className="rating-count">({book.reviewsCount} customer reviews)</span>
            </div>

            {/* Quick Specs Grid */}
            <div className="modal-specs-grid">
              <div className="spec-item">
                <span>Format</span>
                <span>{book.format}</span>
              </div>
              <div className="spec-item">
                <span>Pages</span>
                <span>{book.pages} pages</span>
              </div>
              <div className="spec-item">
                <span>Published</span>
                <span>{book.publishedYear}</span>
              </div>
              <div className="spec-item">
                <span>Publisher</span>
                <span>{book.publisher}</span>
              </div>
              <div className="spec-item">
                <span>ISBN</span>
                <span className="font-mono">{book.isbn}</span>
              </div>
              <div className="spec-item">
                <span>Category</span>
                <span>{book.genre}</span>
              </div>
            </div>

            {/* Synopsis Description */}
            <h4 style={{ fontSize: '0.95rem', marginBottom: '0.4rem', color: 'var(--text-primary)' }}>
              Synopsis
            </h4>
            <p className="modal-synopsis">{book.description}</p>

            {/* Virtual Reading Confidence Hint Box near Price */}
            <div className="modal-vr-cost-hint" onClick={() => { setSelectedBookModal(null); setVirtualReadingBook(book); }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-primary)', fontWeight: 700, fontSize: '0.82rem' }}>
                <Sparkles size={14} />
                <span>Hesitating about the cost? Try Virtual Reading!</span>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Summarize important topics, key takeaways, and ROI in 3 minutes before buying. Click to open.
              </p>
            </div>

            {/* Bottom Actions Bar */}
            <div className="modal-actions-bar">
              <div className="card-price-container">
                <span className="card-price" style={{ fontSize: '1.5rem' }}>
                  ₹{book.price}
                </span>
                {book.originalPrice && (
                  <span className="card-original-price">
                    ₹{book.originalPrice}
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.6rem', marginLeft: 'auto', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-secondary vr-near-price-btn"
                  onClick={() => {
                    setSelectedBookModal(null);
                    setVirtualReadingBook(book);
                  }}
                  title="Preview key topics and summaries"
                >
                  <Sparkles size={15} color="var(--accent-primary)" />
                  <span>Virtual Read</span>
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => toggleWishlist(book)}
                  title={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                >
                  <Heart size={16} fill={wishlisted ? '#E11D48' : 'none'} color={wishlisted ? '#E11D48' : 'currentColor'} />
                  <span>{wishlisted ? 'Saved' : 'Wishlist'}</span>
                </button>

                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => addToCart(book, 1)}
                >
                  <ShoppingBag size={16} />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Customer Reviews & Add Review Form */}
        <div className="modal-reviews-section">
          <div className="reviews-header">
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
              Reader Reviews ({book.reviews?.length || 0})
            </h3>
            
            <button
              type="button"
              className="btn-secondary"
              style={{ fontSize: '0.82rem', padding: '0.4rem 0.85rem' }}
              onClick={() => setShowReviewForm(!showReviewForm)}
            >
              {showReviewForm ? 'Cancel' : '✍️ Write a Review'}
            </button>
          </div>

          {/* Interactive Review Form */}
          {showReviewForm && (
            <form className="write-review-form animate-fade" onSubmit={handleReviewSubmit}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                Share your thoughts on &ldquo;{book.title}&rdquo;
              </h4>
              
              <div className="review-input-row">
                <input
                  type="text"
                  className="review-input"
                  placeholder="Your Name (e.g. Maya Reader)"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  required
                />
                
                <select
                  className="review-input"
                  style={{ width: '130px' }}
                  value={userRating}
                  onChange={(e) => setUserRating(Number(e.target.value))}
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5)</option>
                  <option value={4}>⭐⭐⭐⭐ (4)</option>
                  <option value={3}>⭐⭐⭐ (3)</option>
                  <option value={2}>⭐⭐ (2)</option>
                  <option value={1}>⭐ (1)</option>
                </select>
              </div>

              <textarea
                className="review-textarea"
                rows={3}
                placeholder="What did you love about this book? Characters, pacing, wisdom..."
                value={userComment}
                onChange={(e) => setUserComment(e.target.value)}
                required
              />

              <button
                type="submit"
                className="btn-primary"
                style={{ marginTop: '0.75rem', padding: '0.5rem 1.15rem', fontSize: '0.85rem' }}
              >
                <Send size={14} />
                <span>Submit Review</span>
              </button>
            </form>
          )}

          {/* Reviews List */}
          <div className="reviews-list">
            {book.reviews && book.reviews.length > 0 ? (
              book.reviews.map((rev) => (
                <div key={rev.id} className="review-card">
                  <div className="review-user-row">
                    <span>{rev.user}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--accent-gold)' }}>
                      <Star size={13} fill="currentColor" />
                      <span style={{ fontSize: '0.8rem' }}>{rev.rating}/5</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginLeft: '0.5rem' }}>
                        • {rev.date}
                      </span>
                    </div>
                  </div>
                  <p className="review-comment">{rev.comment}</p>
                </div>
              ))
            ) : (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                No reviews yet. Be the first reader to write one!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
