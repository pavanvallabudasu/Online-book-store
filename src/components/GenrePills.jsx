import React from 'react';
import { GENRES } from '../data/booksData';
import { useBookStore } from '../context/BookStoreContext';

/**
 * GenrePills Component
 * 
 * Beginner Concept Explanation:
 * Displays a row of category pills. When a user clicks a category, 
 * `setSelectedCategory` updates state, triggering the reactive `useMemo` filter.
 */
export default function GenrePills() {
  const { selectedCategory, setSelectedCategory } = useBookStore();

  return (
    <div className="genre-pills-bar" role="tablist" aria-label="Book Genres">
      {GENRES.map((genre) => {
        const isActive = selectedCategory === genre;
        return (
          <button
            key={genre}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`genre-pill-btn ${isActive ? 'active' : ''}`}
            onClick={() => setSelectedCategory(genre)}
          >
            {genre}
          </button>
        );
      })}
    </div>
  );
}
