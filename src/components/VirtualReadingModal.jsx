import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  BookOpen, 
  ShoppingBag, 
  CheckCircle2, 
  Lightbulb, 
  Layers, 
  Target, 
  Quote, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';

/**
 * VirtualReadingModal Component
 * 
 * Beginner Concept Explanation:
 * This component solves buyer hesitation by summarizing the vital concepts,
 * actionable takeaways, important topics, and ROI of the book.
 * It demonstrates tabbed state navigation, conditional rendering,
 * and high-converting CTA interactions in React.
 */
export default function VirtualReadingModal() {
  const { 
    virtualReadingBook, 
    setVirtualReadingBook, 
    setSampleReaderBook, 
    addToCart,
    addToast 
  } = useBookStore();

  const [activeTab, setActiveTab] = useState('summary'); // 'summary' | 'takeaways' | 'topics' | 'value' | 'quotes'
  const [selectedTopicIndex, setSelectedTopicIndex] = useState(0);

  if (!virtualReadingBook) return null;

  const book = virtualReadingBook;
  const vr = book.virtualReading || {
    readTime: '3 min summary',
    quickSummary: book.description,
    keyTakeaways: [
      'Core principles and foundational insights for mastery.',
      'Practical tools and mental models to apply immediately.',
      'Overcoming common obstacles with proven frameworks.'
    ],
    importantTopics: [
      { topic: 'Key Foundational Concept', summary: book.description }
    ],
    valueProposition: 'Guaranteed to deliver high-yield insights and save countless hours of trial and error.',
    targetAudience: 'Any eager reader looking to expand their knowledge.',
    keyQuotes: ['“Knowledge applied is power.”']
  };

  const handleInstantBuy = () => {
    addToCart(book, 1);
    setVirtualReadingBook(null);
    addToast(`Great choice! "${book.title}" added to your cart at ₹${book.price} 🎉`, 'success');
  };

  return (
    <div 
      className="modal-backdrop"
      onClick={() => setVirtualReadingBook(null)}
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="virtual-reading-modal-content animate-fade"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header className="virtual-reading-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div className="vr-badge-icon">
              <Sparkles size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="vr-tag">✨ Virtual Reading & Key Insights</span>
                <span className="vr-read-time">{vr.readTime || '3 min summary'}</span>
              </div>
              <h2 className="vr-book-title">{book.title}</h2>
              <p className="vr-book-author">by {book.author}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div className="vr-price-badge">
              <span>Only</span>
              <strong className="font-mono">₹{book.price}</strong>
            </div>

            <button
              type="button"
              className="modal-close-btn"
              style={{ position: 'static' }}
              onClick={() => setVirtualReadingBook(null)}
              aria-label="Close Virtual Reading"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {/* Confidence Banner */}
        <div className="vr-confidence-banner">
          <TrendingUp size={18} color="#10B981" />
          <span>
            <strong>98% Reader Confidence:</strong> Preview the core insights below to see why this book is 100% worth every rupee.
          </span>
        </div>

        {/* Navigation Tabs */}
        <nav className="vr-nav-tabs" role="tablist">
          <button
            type="button"
            className={`vr-tab-btn ${activeTab === 'summary' ? 'active' : ''}`}
            onClick={() => setActiveTab('summary')}
          >
            <BookOpen size={16} />
            <span>Executive Summary</span>
          </button>

          <button
            type="button"
            className={`vr-tab-btn ${activeTab === 'takeaways' ? 'active' : ''}`}
            onClick={() => setActiveTab('takeaways')}
          >
            <Lightbulb size={16} />
            <span>Key Takeaways ({vr.keyTakeaways?.length || 0})</span>
          </button>

          <button
            type="button"
            className={`vr-tab-btn ${activeTab === 'topics' ? 'active' : ''}`}
            onClick={() => setActiveTab('topics')}
          >
            <Layers size={16} />
            <span>Important Topics</span>
          </button>

          <button
            type="button"
            className={`vr-tab-btn ${activeTab === 'value' ? 'active' : ''}`}
            onClick={() => setActiveTab('value')}
          >
            <Target size={16} />
            <span>Who Is It For & ROI</span>
          </button>

          <button
            type="button"
            className={`vr-tab-btn ${activeTab === 'quotes' ? 'active' : ''}`}
            onClick={() => setActiveTab('quotes')}
          >
            <Quote size={16} />
            <span>Quotes</span>
          </button>
        </nav>

        {/* Tab Content Body */}
        <div className="vr-content-body">
          {/* TAB 1: EXECUTIVE SUMMARY */}
          {activeTab === 'summary' && (
            <div className="animate-fade">
              <h3 className="vr-section-title">
                <Sparkles size={18} color="var(--accent-primary)" />
                <span>The Big Picture (2-Minute Brief)</span>
              </h3>
              <p className="vr-paragraph-lead">
                {vr.quickSummary}
              </p>

              <div className="vr-book-highlight-box">
                <h4>🎯 Why this book stands out</h4>
                <p>{book.description}</p>
              </div>
            </div>
          )}

          {/* TAB 2: KEY TAKEAWAYS */}
          {activeTab === 'takeaways' && (
            <div className="animate-fade">
              <h3 className="vr-section-title">
                <Lightbulb size={18} color="var(--accent-gold)" />
                <span>High-Yield Actionable Takeaways</span>
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                Essential lessons you will master after reading the complete book:
              </p>

              <div className="vr-takeaways-grid">
                {vr.keyTakeaways?.map((takeaway, idx) => (
                  <div key={idx} className="vr-takeaway-card">
                    <div className="vr-takeaway-num">{idx + 1}</div>
                    <div className="vr-takeaway-text">{takeaway}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: IMPORTANT TOPICS & CHAPTER BREAKDOWNS */}
          {activeTab === 'topics' && (
            <div className="animate-fade">
              <h3 className="vr-section-title">
                <Layers size={18} color="var(--accent-primary)" />
                <span>Deep Dive into Key Topics</span>
              </h3>

              <div className="vr-topics-layout">
                {/* Topic Selector List */}
                <div className="vr-topics-list">
                  {vr.importantTopics?.map((t, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`vr-topic-btn ${selectedTopicIndex === idx ? 'active' : ''}`}
                      onClick={() => setSelectedTopicIndex(idx)}
                    >
                      <span className="font-mono">0{idx + 1}</span>
                      <span>{t.topic}</span>
                    </button>
                  ))}
                </div>

                {/* Topic Content Panel */}
                <div className="vr-topic-detail-card">
                  <h4>{vr.importantTopics?.[selectedTopicIndex]?.topic}</h4>
                  <p>{vr.importantTopics?.[selectedTopicIndex]?.summary}</p>
                  <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-primary)', fontSize: '0.8rem', fontWeight: 600 }}>
                    <CheckCircle2 size={15} />
                    <span>Full chapter includes deep examples & step-by-step case studies</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: WHO IS IT FOR & ROI */}
          {activeTab === 'value' && (
            <div className="animate-fade">
              <div className="vr-value-grid">
                <div className="vr-value-card">
                  <div className="vr-value-icon" style={{ background: '#EDE9FE', color: '#7C3AED' }}>
                    <Target size={22} />
                  </div>
                  <h4>Who Gets The Highest Value?</h4>
                  <p>{vr.targetAudience}</p>
                </div>

                <div className="vr-value-card highlight">
                  <div className="vr-value-icon" style={{ background: '#D1FAE5', color: '#10B981' }}>
                    <ShieldCheck size={22} />
                  </div>
                  <h4>Why It's Worth ₹{book.price}</h4>
                  <p>{vr.valueProposition}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: GOLDEN QUOTES */}
          {activeTab === 'quotes' && (
            <div className="animate-fade">
              <h3 className="vr-section-title">
                <Quote size={18} color="var(--accent-primary)" />
                <span>Golden Quotes & Highlights</span>
              </h3>

              <div className="vr-quotes-stack">
                {vr.keyQuotes?.map((quote, idx) => (
                  <blockquote key={idx} className="vr-quote-card">
                    <p>{quote}</p>
                    <footer>— {book.author}, <em>{book.title}</em></footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Fixed Conversion Footer */}
        <footer className="virtual-reading-footer">
          <div className="vr-footer-left">
            <div className="vr-satisfaction-badge">
              <CheckCircle2 size={16} color="#10B981" />
              <span>Satisfied with these insights?</span>
            </div>
            <p className="vr-footer-subtext">
              Own the complete book & unlocks all chapters for just <strong className="font-mono" style={{ color: 'var(--accent-primary)', fontSize: '1rem' }}>₹{book.price}</strong>
            </p>
          </div>

          <div className="vr-footer-actions">
            <button
              type="button"
              className="btn-secondary"
              style={{ fontSize: '0.85rem' }}
              onClick={() => {
                setVirtualReadingBook(null);
                setSampleReaderBook(book);
              }}
            >
              <BookOpen size={16} />
              <span>Read Sample Ch. 1</span>
            </button>

            <button
              type="button"
              className="btn-primary vr-buy-now-btn"
              onClick={handleInstantBuy}
            >
              <ShoppingBag size={17} />
              <span>Buy Full Book (₹{book.price})</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
