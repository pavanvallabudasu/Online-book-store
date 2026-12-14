import React from 'react';
import { BookX, ArrowUpDown, Globe, RefreshCw, Search, BookOpen, Sparkles } from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';
import BookCard from './BookCard';

/**
 * BookGrid Component
 * 
 * Displays the list of books based on current filter/search/sort criteria.
 * Includes interactive Dataset Source filtering (All, Google Books, Curated Classics)
 * and 1-click Live Google Books synchronization.
 */
export default function BookGrid() {
  const { 
    books,
    filteredBooks, 
    sortBy, 
    setSortBy, 
    resetFilters, 
    searchQuery,
    datasetFilter,
    setDatasetFilter,
    isDatasetSyncing,
    syncGoogleDataset
  } = useBookStore();

  const googleCount = books.filter((b) => b.isGoogleDataset).length;
  const curatedCount = books.filter((b) => !b.isGoogleDataset).length;

  return (
    <main id="catalog" className="catalog-content-area" aria-label="Book Catalog">
      {/* Dataset Source Toggle & Live Sync Bar */}
      <div className="dataset-source-strip">
        <div className="dataset-pill-group">
          <button
            type="button"
            className={`dataset-source-pill ${datasetFilter === 'all' ? 'active' : ''}`}
            onClick={() => setDatasetFilter('all')}
          >
            <span>All Books</span>
            <span className="pill-badge">{books.length}</span>
          </button>

          <button
            type="button"
            className={`dataset-source-pill google-pill ${datasetFilter === 'google' ? 'active' : ''}`}
            onClick={() => setDatasetFilter('google')}
            title="Filter books from Google Books Dataset"
          >
            <Globe size={14} />
            <span>Google Books Dataset</span>
            <span className="pill-badge">{googleCount}</span>
          </button>

          <button
            type="button"
            className={`dataset-source-pill ${datasetFilter === 'curated' ? 'active' : ''}`}
            onClick={() => setDatasetFilter('curated')}
            title="Filter curated editorial collection"
          >
            <span>Curated Classics</span>
            <span className="pill-badge">{curatedCount}</span>
          </button>
        </div>

        <button
          type="button"
          className="dataset-sync-btn"
          onClick={() => syncGoogleDataset()}
          disabled={isDatasetSyncing}
          title="Sync latest volumes from Google Books API"
        >
          <RefreshCw size={14} className={isDatasetSyncing ? 'spin-icon' : ''} />
          <span>{isDatasetSyncing ? 'Syncing...' : 'Sync Dataset'}</span>
        </button>
      </div>

      {/* Catalog Header Bar with Results Count & Sort Dropdown */}
      <div className="catalog-header-bar">
        <div className="catalog-results-info">
          Showing <strong>{filteredBooks.length}</strong> books
          {searchQuery && <span> for &ldquo;<em>{searchQuery}</em>&rdquo;</span>}
          {datasetFilter === 'google' && <span className="dataset-active-tag"> (Google Books Dataset)</span>}
          {datasetFilter === 'curated' && <span className="dataset-active-tag"> (Curated Classics)</span>}
        </div>

        <div className="sort-wrapper">
          <label htmlFor="sort-select" className="sort-label">
            <ArrowUpDown size={15} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
            Sort by:
          </label>
          <select
            id="sort-select"
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="featured">Featured & Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Customer Rating</option>
            <option value="title">Title: A to Z</option>
          </select>
        </div>
      </div>

      {/* Book Grid Cards or Empty State */}
      {filteredBooks.length > 0 ? (
        <div className="books-grid">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="empty-catalog">
          <BookX size={54} strokeWidth={1.5} />
          <h3>No books found</h3>
          <p>We couldn't find any books matching your current search or filter criteria.</p>
          
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {searchQuery && (
              <button 
                type="button" 
                className="btn-primary"
                onClick={() => syncGoogleDataset({ query: searchQuery })}
                disabled={isDatasetSyncing}
              >
                <Globe size={16} />
                <span>Fetch &ldquo;{searchQuery}&rdquo; from Google Books API</span>
              </button>
            )}
            <button 
              type="button" 
              className="btn-secondary"
              onClick={resetFilters}
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
