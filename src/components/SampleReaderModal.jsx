import React, { useState } from 'react';
import { X, BookOpen, ShoppingBag, ZoomIn, ZoomOut, Type, Globe, ExternalLink } from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';

/**
 * SampleReaderModal ("Look Inside") Component
 * 
 * Beginner Concept Explanation:
 * Gives the user a realistic e-reader experience right in the browser.
 * Demonstrates local state customization (adjusting font size and reading theme on the fly).
 */
export default function SampleReaderModal() {
  const { sampleReaderBook, setSampleReaderBook, addToCart } = useBookStore();

  // Reader customization states
  const [fontSize, setFontSize] = useState(1.15); // rem
  const [readerTheme, setReaderTheme] = useState('sepia'); // 'sepia' | 'light' | 'dark'

  if (!sampleReaderBook) return null;

  const book = sampleReaderBook;
  const sample = book.sampleChapter || {
    chapterTitle: 'Sample Excerpt',
    content: book.description
  };

  // Split content by newline to render clean typography paragraphs
  const paragraphs = sample.content.split('\n\n');

  // Reader background styles based on readerTheme
  const getReaderStyles = () => {
    if (readerTheme === 'sepia') {
      return { background: '#F7F2E8', color: '#3B2E2A', border: '1px solid #DFD5C6' };
    }
    if (readerTheme === 'dark') {
      return { background: '#111827', color: '#F3F4F6', border: '1px solid #374151' };
    }
    return { background: '#FFFFFF', color: '#1F2937', border: '1px solid #E5E7EB' };
  };

  const themeStyles = getReaderStyles();

  return (
    <div 
      className="modal-backdrop"
      onClick={() => setSampleReaderBook(null)}
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="reader-modal-container animate-fade"
        style={themeStyles}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Reader Top Bar with Title & Customization Controls */}
        <header className="reader-header" style={{ background: 'transparent', borderColor: 'rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <BookOpen size={20} color="var(--accent-primary)" />
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: 0, color: 'inherit' }}>
                Look Inside: {book.title}
              </h3>
              <span style={{ fontSize: '0.75rem', opacity: 0.75 }}>
                by {book.author}
              </span>
            </div>
          </div>

          {/* Reader Controls Toolbar */}
          <div className="reader-toolbar">
            {/* Font Size Decrement */}
            <button
              type="button"
              className="reader-tool-btn"
              onClick={() => setFontSize((prev) => Math.max(0.9, prev - 0.1))}
              title="Decrease font size"
            >
              <Type size={13} style={{ transform: 'scale(0.85)' }} /> A-
            </button>

            {/* Font Size Increment */}
            <button
              type="button"
              className="reader-tool-btn"
              onClick={() => setFontSize((prev) => Math.min(1.6, prev + 0.1))}
              title="Increase font size"
            >
              <Type size={15} /> A+
            </button>

            {/* Reader Theme Toggles */}
            <button
              type="button"
              className="reader-tool-btn"
              style={{ background: '#FAF6EF', color: '#3B2E2A' }}
              onClick={() => setReaderTheme('sepia')}
              title="Parchment Sepia Mode"
            >
              Sepia
            </button>

            <button
              type="button"
              className="reader-tool-btn"
              style={{ background: '#FFFFFF', color: '#111827' }}
              onClick={() => setReaderTheme('light')}
              title="Daylight Clean Mode"
            >
              Light
            </button>

            <button
              type="button"
              className="reader-tool-btn"
              style={{ background: '#1F2937', color: '#F9FAFB' }}
              onClick={() => setReaderTheme('dark')}
              title="Night Obsidian Mode"
            >
              Dark
            </button>

            {/* Close Reader */}
            <button
              type="button"
              className="reader-tool-btn"
              onClick={() => setSampleReaderBook(null)}
              title="Exit Reader"
            >
              <X size={16} />
            </button>
          </div>
        </header>

        {/* Reader Book Content */}
        <main className="reader-body" style={{ fontSize: `${fontSize}rem` }}>
          <h2 className="reader-chapter-title">
            {sample.chapterTitle}
          </h2>

          {paragraphs.map((para, idx) => (
            <p key={idx} className="reader-paragraph">
              {para}
            </p>
          ))}
        </main>

        {/* Reader Footer: CTA Bar */}
        <footer className="reader-footer" style={{ background: 'transparent', borderColor: 'rgba(0,0,0,0.08)' }}>
          <div>
            <span style={{ fontWeight: 600 }}>Enjoyed this preview?</span>
            <span style={{ opacity: 0.7, marginLeft: '0.4rem' }}>
              Full hardcover & ebook available.
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            {book.previewLink && (
              <a
                href={book.previewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-reader-google"
                title="Open digitized volume on Google Books"
              >
                <Globe size={14} />
                <span>Google Books</span>
                <ExternalLink size={12} />
              </a>
            )}

            <span className="font-mono" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
              ₹{book.price}
            </span>

            <button
              type="button"
              className="btn-primary"
              style={{ padding: '0.45rem 1.15rem', fontSize: '0.85rem' }}
              onClick={() => {
                addToCart(book, 1);
                setSampleReaderBook(null);
              }}
            >
              <ShoppingBag size={15} />
              <span>Get Full Book</span>
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
