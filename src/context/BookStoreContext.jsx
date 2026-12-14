import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { 
  INITIAL_BOOKS, 
  CURATED_BOOKS, 
  GOOGLE_BOOKS_DATASET, 
  DEFAULT_DATASET_KEY, 
  PROMO_CODES 
} from '../data/booksData';
import { 
  fetchCuratedGoogleDataset, 
  fetchGoogleBooksQuery, 
  verifyGoogleBooksApiKey 
} from '../services/googleBooksApi';
import { useLocalStorage } from '../hooks/useLocalStorage';

/**
 * BookStoreContext
 * 
 * Beginner Concept Explanation:
 * React Context provides a way to pass data through the component tree 
 * without having to pass props down manually at every level ("prop drilling").
 * 
 * We store all global application state here:
 * 1. Cart items & totals
 * 2. Wishlist items
 * 3. Color Theme (Light, Sepia, Dark)
 * 4. Active search & filter parameters
 * 5. Open modals (Book details, Look Inside sample reader, Checkout)
 * 6. Toast notifications
 */

// Initial default accounts for testing
const INITIAL_USERS = [
  {
    id: 'usr_admin',
    name: 'Store Administrator',
    email: 'admin@pagehaven.com',
    password: 'admin123',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    phone: '+91 98765 43210',
    address: 'PageHaven HQ, Brigade Road, Bengaluru, Karnataka 560001'
  },
  {
    id: 'usr_rahul',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    password: 'user123',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    phone: '+91 98450 12345',
    address: '142, 4th Cross, Indiranagar, Bengaluru, Karnataka 560038'
  }
];

// Initial sample orders for user history and admin overview
const INITIAL_ORDERS = [
  {
    orderId: 'PH-IN-942815',
    userId: 'usr_rahul',
    recipient: 'Rahul Sharma',
    email: 'rahul@example.com',
    items: [
      {
        id: 'b1',
        title: 'The Midnight Library',
        author: 'Matt Haig',
        price: 499,
        quantity: 1,
        coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'b2',
        title: 'Atomic Habits',
        author: 'James Clear',
        price: 399,
        quantity: 1,
        coverImage: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80'
      }
    ],
    total: 898,
    discount: 0,
    shipping: 0,
    shippingAddress: '142, 4th Cross, Indiranagar, Bengaluru, Karnataka - 560038',
    paymentMode: 'UPI',
    status: 'Delivered',
    date: 'Sep 10, 2026'
  },
  {
    orderId: 'PH-IN-617290',
    userId: 'usr_rahul',
    recipient: 'Rahul Sharma',
    email: 'rahul@example.com',
    items: [
      {
        id: 'b4',
        title: 'Deep Work',
        author: 'Cal Newport',
        price: 449,
        quantity: 1,
        coverImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80'
      }
    ],
    total: 449,
    discount: 49,
    shipping: 49,
    shippingAddress: '142, 4th Cross, Indiranagar, Bengaluru, Karnataka - 560038',
    paymentMode: 'CARD',
    status: 'Shipped',
    date: 'Sep 14, 2026'
  }
];

const BookStoreContext = createContext();

export function BookStoreProvider({ children }) {
  // Dataset API Key provided by user (persisted in localStorage)
  const [datasetApiKey, setDatasetApiKey] = useLocalStorage('pagehaven_dataset_key', DEFAULT_DATASET_KEY);
  const [isDatasetSyncing, setIsDatasetSyncing] = useState(false);
  const [datasetFilter, setDatasetFilter] = useState('all'); // 'all' | 'google' | 'curated'

  // Books collection (stored in state, initialised with full Google Books + curated catalog)
  const [books, setBooks] = useLocalStorage('pagehaven_books_dataset_v3', INITIAL_BOOKS);

  // Cart & Wishlist persisted in localStorage
  const [cart, setCart] = useLocalStorage('pagehaven_cart_inr_v1', []);
  const [wishlist, setWishlist] = useLocalStorage('pagehaven_wishlist_inr_v1', []);

  // Theme: 'light' | 'sepia' | 'dark'
  const [theme, setTheme] = useLocalStorage('pagehaven_theme', 'light');

  // Authentication & Users State
  const [users, setUsers] = useLocalStorage('pagehaven_users_v2', INITIAL_USERS);
  const [currentUser, setCurrentUser] = useLocalStorage('pagehaven_current_user_v2', null);
  const [orders, setOrders] = useLocalStorage('pagehaven_orders_v2', INITIAL_ORDERS);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(1500); // Max price slider (₹0 - ₹1500)
  const [minRating, setMinRating] = useState(0); // 0 (all), 3, 4, 4.5
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'price-low', 'price-high', 'rating', 'title'

  // Modal & Drawer visibility
  const [selectedBookModal, setSelectedBookModal] = useState(null); // Book object for details modal
  const [sampleReaderBook, setSampleReaderBook] = useState(null); // Book object for sample chapter reader
  const [virtualReadingBook, setVirtualReadingBook] = useState(null); // Book object for Virtual Reading & Key Insights
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState(false);

  // Auth & Admin Modals
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('user'); // 'user' | 'admin' | 'register'
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);

  // Coupon promo code
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Toast notification queue
  const [toasts, setToasts] = useState([]);

  // Apply theme to HTML document element for CSS variables
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Helper to trigger floating toast alerts
  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString();
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto-dismiss after 3.5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // --- Cart Management Functions ---
  const addToCart = (book, quantity = 1) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === book.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      }
      return [...prevCart, { ...book, quantity }];
    });
    addToast(`"${book.title}" added to your cart! 🛍️`, 'success');
  };

  const removeFromCart = (bookId) => {
    setCart((prev) => prev.filter((item) => item.id !== bookId));
    addToast('Item removed from cart', 'info');
  };

  const updateCartQuantity = (bookId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(bookId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === bookId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setCouponCode('');
  };

  // --- Wishlist Management Functions ---
  const toggleWishlist = (book) => {
    const isWishlisted = wishlist.some((item) => item.id === book.id);
    if (isWishlisted) {
      setWishlist((prev) => prev.filter((item) => item.id !== book.id));
      addToast(`Removed "${book.title}" from your wishlist`, 'info');
    } else {
      setWishlist((prev) => [...prev, book]);
      addToast(`Added "${book.title}" to your wishlist! ❤️`, 'success');
    }
  };

  const isInWishlist = (bookId) => {
    return wishlist.some((item) => item.id === bookId);
  };

  const moveWishlistToCart = (book) => {
    addToCart(book, 1);
    setWishlist((prev) => prev.filter((item) => item.id !== book.id));
  };

  // --- Coupon Codes ---
  const applyPromoCode = (code) => {
    const upper = code.trim().toUpperCase();
    if (PROMO_CODES[upper]) {
      setAppliedCoupon({ code: upper, ...PROMO_CODES[upper] });
      addToast(`Coupon "${upper}" applied successfully! 🎉`, 'success');
      return true;
    } else {
      addToast('Invalid promo code. Try "BOOKWORM20" or "FREESHIP"', 'error');
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    addToast('Coupon code removed', 'info');
  };

  // --- Add Book Review ---
  const addReview = (bookId, { user, rating, comment }) => {
    const newReview = {
      id: 'rev_' + Date.now(),
      user: user.trim() || 'Anonymous Reader',
      rating: Number(rating) || 5,
      date: 'Just now',
      comment: comment.trim()
    };

    setBooks((prevBooks) =>
      prevBooks.map((b) => {
        if (b.id === bookId) {
          const updatedReviews = [newReview, ...(b.reviews || [])];
          const totalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
          const newAvgRating = (totalRating / updatedReviews.length).toFixed(1);

          return {
            ...b,
            rating: parseFloat(newAvgRating),
            reviewsCount: updatedReviews.length,
            reviews: updatedReviews
          };
        }
        return b;
      })
    );

    // Update selectedBookModal if active
    if (selectedBookModal && selectedBookModal.id === bookId) {
      setSelectedBookModal((prev) => ({
        ...prev,
        reviewsCount: (prev.reviewsCount || 0) + 1,
        reviews: [newReview, ...(prev.reviews || [])]
      }));
    }

    addToast('Thank you! Your review has been published ⭐', 'success');
  };

  // --- Cart Calculations ---
  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  const cartDiscount = useMemo(() => {
    if (!appliedCoupon || !appliedCoupon.discountPercent) return 0;
    return (cartSubtotal * appliedCoupon.discountPercent) / 100;
  }, [cartSubtotal, appliedCoupon]);

  const shippingCost = useMemo(() => {
    if (cart.length === 0) return 0;
    if (appliedCoupon?.freeShipping || cartSubtotal > 499) return 0; // Free shipping over ₹499 or with coupon
    return 49;
  }, [cart, cartSubtotal, appliedCoupon]);

  const cartTotal = useMemo(() => {
    return Math.max(0, cartSubtotal - cartDiscount + shippingCost);
  }, [cartSubtotal, cartDiscount, shippingCost]);

  const cartCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  // --- Filtered & Sorted Books using useMemo ---
  const filteredBooks = useMemo(() => {
    return books
      .filter((book) => {
        if (!book) return false;

        // Dataset source filter
        if (datasetFilter === 'google' && !book.isGoogleDataset) return false;
        if (datasetFilter === 'curated' && book.isGoogleDataset) return false;

        // Safe null-checked search query filter
        const title = (book.title || '').toLowerCase();
        const author = (book.author || '').toLowerCase();
        const genre = (book.genre || '').toLowerCase();
        const query = (searchQuery || '').toLowerCase().trim();

        const matchSearch =
          !query ||
          title.includes(query) ||
          author.includes(query) ||
          genre.includes(query);

        // Category filter
        const matchCategory =
          selectedCategory === 'All' || genre === selectedCategory.toLowerCase();

        // Price range filter
        const matchPrice = (book.price || 0) <= priceRange;

        // Min rating filter
        const matchRating = (book.rating || 0) >= minRating;

        return matchSearch && matchCategory && matchPrice && matchRating;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return (a.price || 0) - (b.price || 0);
        if (sortBy === 'price-high') return (b.price || 0) - (a.price || 0);
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
        return 0; // 'featured' keeps default order
      });
  }, [books, searchQuery, selectedCategory, priceRange, minRating, sortBy, datasetFilter]);

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setPriceRange(60);
    setMinRating(0);
    setSortBy('featured');
  };

  // Surprise Me / Random Book picker
  const pickRandomBook = () => {
    const randomIndex = Math.floor(Math.random() * books.length);
    const randomBook = books[randomIndex];
    setSelectedBookModal(randomBook);
    addToast(`🎲 Found a great pick: "${randomBook.title}"!`, 'info');
  };

  // --- Authentication Handlers ---
  const createAccount = ({ name, email, password, phone = '', address = '', role = 'user' }) => {
    const newUser = {
      id: 'usr_' + Date.now(),
      name,
      email,
      password,
      role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      phone,
      address
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    setIsAuthModalOpen(false);
    addToast(
      role === 'admin'
        ? `Welcome to PageHaven, ${name}! 🛡️ (Admin Mode)`
        : `Welcome to PageHaven, ${name}! 🎉 Happy Reading!`,
      'success'
    );
    return { success: true, user: newUser };
  };

  const login = (email, password, requiredRole = null) => {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPass = (password || '').trim();

    if (!cleanEmail || !cleanPass) {
      addToast('Please enter your email and password.', 'error');
      return { success: false, error: 'Please enter your email and password' };
    }

    const matchedUser = users.find(
      (u) => u.email.toLowerCase() === cleanEmail && u.password === cleanPass
    );

    if (!matchedUser) {
      const emailAlreadyRegistered = users.some((u) => u.email.toLowerCase() === cleanEmail);
      if (!emailAlreadyRegistered) {
        const accountName = cleanEmail
          .split('@')[0]
          .replace(/[._-]+/g, ' ')
          .replace(/\b\w/g, (letter) => letter.toUpperCase()) ||
          (requiredRole === 'admin' ? 'Store Administrator' : 'Reader');
        return createAccount({
          name: accountName,
          email: cleanEmail,
          password: cleanPass,
          role: requiredRole || 'user'
        });
      }

      addToast('Invalid email or password. Please check your credentials.', 'error');
      return { success: false, error: 'Invalid email or password' };
    }

    if (requiredRole && matchedUser.role !== requiredRole) {
      addToast(`Access restricted: this account is not authorized as ${requiredRole}.`, 'error');
      return { success: false, error: 'Unauthorized role' };
    }

    setCurrentUser(matchedUser);
    setIsAuthModalOpen(false);
    addToast(`Welcome back, ${matchedUser.name}! ${matchedUser.role === 'admin' ? '🛡️ (Admin Mode)' : '📖'}`, 'success');
    return { success: true, user: matchedUser };
  };

  const register = ({ name, email, password, phone = '', address = '' }) => {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanName = (name || '').trim();
    const cleanPass = (password || '').trim();

    if (!cleanName || !cleanEmail || !cleanPass) {
      addToast('Please fill in all required registration fields.', 'error');
      return { success: false, error: 'Missing fields' };
    }

    const exists = users.some((u) => u.email.toLowerCase() === cleanEmail);
    if (exists) {
      addToast('An account with this email already exists.', 'error');
      return { success: false, error: 'Email already registered' };
    }

    return createAccount({
      name: cleanName,
      email: cleanEmail,
      password: cleanPass,
      phone: phone.trim(),
      address: address.trim()
    });
  };

  const logout = () => {
    setCurrentUser(null);
    setIsProfileModalOpen(false);
    setIsAdminDashboardOpen(false);
    addToast('You have been logged out successfully.', 'info');
  };

  const updateUserProfile = (updates) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? updatedUser : u))
    );
    addToast('Your profile details have been saved!', 'success');
  };

  // --- Bookstore Catalog CRUD Handlers (Admin) ---
  const addBook = (newBookData) => {
    const newBook = {
      id: 'b_' + Date.now(),
      rating: 4.8,
      reviewsCount: 1,
      format: newBookData.format || 'Paperback',
      publishedYear: new Date().getFullYear(),
      isbn: '978-' + Math.floor(1000000000 + Math.random() * 9000000000),
      publisher: newBookData.publisher || 'PageHaven Press',
      reviews: [
        {
          id: 'rev_initial',
          user: 'Store Editor',
          rating: 5,
          date: 'Just now',
          comment: 'Verified editorial recommendation by PageHaven.'
        }
      ],
      virtualReading: {
        readTime: '3 min summary',
        quickSummary: newBookData.description || 'An inspiring read curated for our readers.',
        keyTakeaways: [
          'High impact insights and practical knowledge.',
          'Valuable lessons distilled for active learning.'
        ],
        importantTopics: [
          { topic: 'Key Core Concept', summary: newBookData.description || 'Detailed exploration of the main theme.' }
        ],
        valueProposition: 'Exceptional addition to any bookshelf.',
        targetAudience: 'Passionate learners and book lovers.',
        keyQuotes: ['“A book is a dream that you hold in your hand.”']
      },
      sampleChapter: {
        chapterTitle: 'Chapter 1: The Beginning',
        content: newBookData.description || 'Preview chapter sample content is loading...'
      },
      ...newBookData
    };

    setBooks((prev) => [newBook, ...prev]);
    addToast(`"${newBook.title}" added to bookstore catalog! 📚`, 'success');
    return newBook;
  };

  const updateBook = (bookId, updatedFields) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === bookId ? { ...b, ...updatedFields } : b))
    );

    // Update active modal if currently showing this book
    if (selectedBookModal && selectedBookModal.id === bookId) {
      setSelectedBookModal((prev) => ({ ...prev, ...updatedFields }));
    }
    addToast('Book details updated successfully!', 'success');
  };

  const deleteBook = (bookId) => {
    setBooks((prev) => prev.filter((b) => b.id !== bookId));
    if (selectedBookModal && selectedBookModal.id === bookId) {
      setSelectedBookModal(null);
    }
    addToast('Book has been removed from catalog', 'info');
  };

  const resetCatalog = () => {
    setBooks(INITIAL_BOOKS);
    addToast(`Catalog restored to complete library (${INITIAL_BOOKS.length} books).`, 'info');
  };

  // --- Google Books Dataset Operations ---
  const syncGoogleDataset = async ({ query = '', genre = null, replace = false } = {}) => {
    setIsDatasetSyncing(true);
    addToast('Connecting to Google Books API dataset... 📡', 'info');
    try {
      let fetchedBooks = [];
      if (query && query.trim()) {
        const res = await fetchGoogleBooksQuery(query.trim(), {
          apiKey: datasetApiKey,
          maxResults: 20,
          targetGenre: genre && genre !== 'All' ? genre : null
        });
        fetchedBooks = res.books || [];
      } else {
        fetchedBooks = await fetchCuratedGoogleDataset(datasetApiKey);
      }

      if (fetchedBooks.length === 0) {
        addToast('No new books retrieved from Google Books API for this query.', 'warning');
        setIsDatasetSyncing(false);
        return false;
      }

      setBooks((prevBooks) => {
        if (replace) {
          return [...fetchedBooks, ...CURATED_BOOKS];
        }
        const existingIds = new Set(prevBooks.map((b) => b.id));
        const newUnique = fetchedBooks.filter((b) => !existingIds.has(b.id));
        return [...newUnique, ...prevBooks];
      });

      addToast(`Successfully synced ${fetchedBooks.length} books from Google Books Dataset! 📚✨`, 'success');
      setIsDatasetSyncing(false);
      return true;
    } catch (err) {
      console.error('Failed to sync dataset:', err);
      addToast(`Sync error: ${err.message || 'Unable to connect to Google Books API'}`, 'error');
      setIsDatasetSyncing(false);
      return false;
    }
  };

  const testDatasetKey = async (keyToTest = datasetApiKey) => {
    return await verifyGoogleBooksApiKey(keyToTest);
  };

  const restoreFullDataset = () => {
    setBooks(INITIAL_BOOKS);
    addToast(`Restored full dataset: ${INITIAL_BOOKS.length} books (Google Books + Curated).`, 'info');
  };

  const restoreCuratedOnly = () => {
    setBooks(CURATED_BOOKS);
    addToast('Catalog reset to 16 curated classic books.', 'info');
  };

  // --- Orders Handlers ---
  const recordOrder = (orderData) => {
    const finalOrder = {
      ...orderData,
      status: orderData.status || 'Confirmed'
    };
    setOrders((prev) => [finalOrder, ...prev]);
    return finalOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderId === orderId ? { ...o, status: newStatus } : o))
    );
    addToast(`Order #${orderId} status changed to ${newStatus}`, 'info');
  };

  const value = {
    books,
    filteredBooks,
    cart,
    cartCount,
    cartSubtotal,
    cartDiscount,
    shippingCost,
    cartTotal,
    wishlist,
    theme,
    setTheme,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    minRating,
    setMinRating,
    sortBy,
    setSortBy,
    resetFilters,
    pickRandomBook,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    toggleWishlist,
    isInWishlist,
    moveWishlistToCart,
    couponCode,
    setCouponCode,
    appliedCoupon,
    applyPromoCode,
    removeCoupon,
    addReview,
    toasts,
    addToast,
    removeToast,
    selectedBookModal,
    setSelectedBookModal,
    sampleReaderBook,
    setSampleReaderBook,
    virtualReadingBook,
    setVirtualReadingBook,
    isCartOpen,
    setIsCartOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    isVoiceAssistantOpen,
    setIsVoiceAssistantOpen,
    // Auth & User / Admin State
    users,
    currentUser,
    orders,
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalMode,
    setAuthModalMode,
    isProfileModalOpen,
    setIsProfileModalOpen,
    isAdminDashboardOpen,
    setIsAdminDashboardOpen,
    login,
    register,
    logout,
    updateUserProfile,
    addBook,
    updateBook,
    deleteBook,
    resetCatalog,
    recordOrder,
    updateOrderStatus,
    // Dataset management
    datasetApiKey,
    setDatasetApiKey,
    isDatasetSyncing,
    datasetFilter,
    setDatasetFilter,
    syncGoogleDataset,
    testDatasetKey,
    restoreFullDataset,
    restoreCuratedOnly
  };

  return (
    <BookStoreContext.Provider value={value}>
      {children}
    </BookStoreContext.Provider>
  );
}

// Custom hook to use bookstore context easily in components
export function useBookStore() {
  const context = useContext(BookStoreContext);
  if (!context) {
    throw new Error('useBookStore must be used within a BookStoreProvider');
  }
  return context;
}
