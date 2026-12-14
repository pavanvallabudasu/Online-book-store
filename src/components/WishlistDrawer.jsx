import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';

/**
 * WishlistDrawer Component
 * 
 * Beginner Concept Explanation:
 * Displays user's saved wishlist books. Provides an easy way to transfer 
 * saved items directly into the shopping cart.
 */
export default function WishlistDrawer() {
  const { 
    wishlist, 
    isWishlistOpen, 
    setIsWishlistOpen, 
    toggleWishlist, 
    moveWishlistToCart,
    addToCart,
    addToast
  } = useBookStore();

  if (!isWishlistOpen) return null;

  const handleMoveAllToCart = () => {
    wishlist.forEach((book) => {
      addToCart(book, 1);
      toggleWishlist(book);
    });
    addToast('All wishlist items moved to cart! 🛍️', 'success');
  };

  return (
    <div 
      className="drawer-backdrop" 
      onClick={() => setIsWishlistOpen(false)}
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="drawer-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <header className="drawer-header">
          <div className="drawer-title">
            <Heart size={20} color="#E11D48" fill="#E11D48" />
            <span>Saved Wishlist ({wishlist.length})</span>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            style={{ position: 'static' }}
            onClick={() => setIsWishlistOpen(false)}
            aria-label="Close wishlist drawer"
          >
            <X size={18} />
          </button>
        </header>

        {/* Drawer Body: Wishlist Items */}
        <div className="drawer-body">
          {wishlist.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3.5rem 1rem', color: 'var(--text-muted)' }}>
              <Heart size={48} strokeWidth={1.5} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.4rem' }}>Your wishlist is empty</h4>
              <p style={{ fontSize: '0.85rem', marginBottom: '1.25rem' }}>
                Click the heart icon on any book to save it for later reading.
              </p>
              <button
                type="button"
                className="btn-primary"
                style={{ fontSize: '0.85rem' }}
                onClick={() => setIsWishlistOpen(false)}
              >
                Explore Books
              </button>
            </div>
          ) : (
            wishlist.map((book) => (
              <div key={book.id} className="drawer-item-card">
                <img 
                  src={book.coverImage} 
                  alt={book.title} 
                  className="drawer-item-cover"
                />

                <div className="drawer-item-details">
                  <div>
                    <h4 className="drawer-item-title">{book.title}</h4>
                    <p className="drawer-item-author">{book.author}</p>
                    <span className="font-mono" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      ₹{book.price}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ padding: '0.35rem 0.8rem', fontSize: '0.78rem' }}
                      onClick={() => moveWishlistToCart(book)}
                    >
                      <ShoppingBag size={13} />
                      <span>Move to Cart</span>
                    </button>

                    <button
                      type="button"
                      style={{ color: 'var(--text-muted)', padding: '4px', marginLeft: 'auto' }}
                      onClick={() => toggleWishlist(book)}
                      title="Remove from wishlist"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {wishlist.length > 0 && (
          <footer className="drawer-footer">
            <button
              type="button"
              className="btn-checkout-cta"
              onClick={handleMoveAllToCart}
            >
              <span>Move All to Cart</span>
              <ArrowRight size={18} />
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}
