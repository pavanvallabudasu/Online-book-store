import React from 'react';
import { SlidersHorizontal, RotateCcw, Star, Tag } from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';

/**
 * FilterSidebar Component
 * 
 * Beginner Concept Explanation:
 * Provides multi-faceted controls for narrowing down search results.
 * Changes to these input states immediately re-filter the `filteredBooks` array.
 */
export default function FilterSidebar() {
  const { 
    priceRange, 
    setPriceRange, 
    minRating, 
    setMinRating, 
    resetFilters,
    addToast
  } = useBookStore();

  const ratingOptions = [
    { label: 'All Ratings', value: 0 },
    { label: '4.0 ★ & Above', value: 4.0 },
    { label: '4.5 ★ & Above', value: 4.5 },
    { label: '4.8 ★ & Above (Top Tier)', value: 4.8 }
  ];

  const handleCopyCoupon = (code) => {
    navigator.clipboard?.writeText(code);
    addToast(`Copied "${code}" to clipboard! Paste at checkout 🎟️`, 'info');
  };

  return (
    <aside className="filters-sidebar" aria-label="Catalog Filters">
      <div className="filters-header">
        <div className="filters-title">
          <SlidersHorizontal size={18} />
          <span>Filters</span>
        </div>
        <button 
          type="button" 
          className="btn-reset-filters"
          onClick={resetFilters}
          title="Reset all filters to defaults"
        >
          Reset All
        </button>
      </div>

      {/* Price Range Slider */}
      <div className="filter-group">
        <label htmlFor="price-slider" className="filter-label">
          <span>Max Price</span>
          <span style={{ color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)' }}>
            ₹{priceRange}
          </span>
        </label>
        <input
          id="price-slider"
          type="range"
          min="200"
          max="1500"
          step="25"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="price-slider"
        />
        <div className="price-range-values">
          <span>₹200</span>
          <span>₹1500</span>
        </div>
      </div>

      {/* Minimum Star Rating */}
      <div className="filter-group">
        <div className="filter-label">Customer Rating</div>
        <div className="rating-filter-options">
          {ratingOptions.map((opt) => {
            const isSelected = minRating === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                className={`rating-option-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setMinRating(opt.value)}
              >
                <span>{opt.label}</span>
                {opt.value > 0 && <Star size={14} fill="currentColor" color="var(--accent-gold)" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Special Offer Coupon Promo Callout */}
      <div className="promo-callout">
        <h4>🎁 Reader Discount</h4>
        <p>Get 20% off your entire order with code:</p>
        <button 
          type="button"
          className="promo-code-badge"
          onClick={() => handleCopyCoupon('BOOKWORM20')}
          title="Click to copy promo code"
        >
          <Tag size={12} style={{ display: 'inline', marginRight: '4px' }} />
          BOOKWORM20
        </button>
      </div>
    </aside>
  );
}
