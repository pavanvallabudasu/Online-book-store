import React, { useState } from 'react';
import { BookOpen, Send, Heart, Code2 } from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';

/**
 * Footer Component
 * 
 * Beginner Concept Explanation:
 * Consistent footer displaying navigational links, newsletter subscription,
 * and educational callouts highlighting the React technologies used.
 */
export default function Footer() {
  const { setSelectedCategory, addToast } = useBookStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    addToast('🎉 Welcome to the PageHaven Readers Club!', 'success');
    setNewsletterEmail('');
  };

  return (
    <footer className="footer-container">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Col 1: Brand Info */}
          <div className="footer-col">
            <div className="brand-logo" style={{ marginBottom: '0.85rem' }}>
              <div className="brand-icon-wrapper">
                <BookOpen size={20} />
              </div>
              <div className="brand-text">
                Page<span>Haven</span>
              </div>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '320px' }}>
              Your sanctuary for remarkable reads, free sample chapter previews, and cozy reading experiences in Light, Sepia, and Dark modes.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="footer-col">
            <h4>Explore Genres</h4>
            <ul className="footer-links">
              <li><button type="button" onClick={() => setSelectedCategory('Fiction')}>Fiction & Novels</button></li>
              <li><button type="button" onClick={() => setSelectedCategory('Sci-Fi')}>Science Fiction</button></li>
              <li><button type="button" onClick={() => setSelectedCategory('Tech & Coding')}>Tech & Programming</button></li>
              <li><button type="button" onClick={() => setSelectedCategory('Self-Help')}>Self-Improvement</button></li>
              <li><button type="button" onClick={() => setSelectedCategory('Mystery')}>Mystery & Thrillers</button></li>
            </ul>
          </div>

          {/* Col 3: Bookstore Perks */}
          <div className="footer-col">
            <h4>Reader Perks</h4>
            <ul className="footer-links">
              <li><span>🚚 Free Shipping over ₹499</span></li>
              <li><span>📖 Look Inside Chapter Previews</span></li>
              <li><span>🌙 Cozy Sepia & Dark Reading</span></li>
              <li><span>🎟️ Promo Code: <strong>BOOKWORM20</strong></span></li>
              <li><span>🛡️ 30-Day Hassle-Free Returns</span></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="footer-col">
            <h4>Join the Book Club</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Subscribe to get curated book recommendations and 20% off your first hardcover purchase.
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                className="newsletter-input"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit" className="newsletter-btn" aria-label="Subscribe">
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Code2 size={16} color="var(--accent-primary)" />
            <span>Built with <strong>React + Vite</strong> &bull; Beginner-Friendly Architecture</span>
          </div>

          <div>
            &copy; {new Date().getFullYear()} PageHaven Bookstore. Made with <Heart size={13} fill="#E11D48" color="#E11D48" style={{ display: 'inline', verticalAlign: 'middle' }} /> for book lovers.
          </div>
        </div>
      </div>
    </footer>
  );
}
