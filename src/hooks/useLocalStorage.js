import { useState, useEffect } from 'react';

/**
 * useLocalStorage Custom Hook
 * 
 * Beginner Concept Explanation:
 * Custom hooks in React allow us to extract reusable stateful logic.
 * This hook works just like useState, but it automatically synchronizes 
 * the value with the browser's localStorage so data persists even after refreshing!
 *
 * @param {string} key - The localStorage storage key
 * @param {any} initialValue - Default fallback value if nothing is stored
 * @returns {[any, Function]} - [storedValue, setValue]
 */
export function useLocalStorage(key, initialValue) {
  // Initialize state with stored value from localStorage or fallback to initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Whenever storedValue changes, update localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
