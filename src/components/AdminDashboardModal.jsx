import React, { useState, useMemo, useEffect } from 'react';
import {
  X,
  ShieldCheck,
  Package,
  BookOpen,
  DollarSign,
  TrendingUp,
  Users,
  Plus,
  Trash2,
  Edit3,
  Search,
  RotateCcw,
  CheckCircle,
  Clock,
  Truck,
  AlertCircle,
  Eye,
  Save,
  Globe,
  Database,
  RefreshCw,
  ExternalLink,
  DownloadCloud,
  Key,
  Sparkles,
  CheckCircle2,
  XCircle,
  Layers
} from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';
import { GENRES } from '../data/booksData';
import { fetchGoogleBooksQuery } from '../services/googleBooksApi';

/**
 * AdminDashboardModal Component
 * 
 * Provides:
 * 1. Store Analytics Overview (Revenue ₹, Orders, Catalog size, Active Users)
 * 2. Book Catalog CRUD Management (Add, Edit, Delete, Restore catalog)
 * 3. Customer Orders Management with live status switching
 * 4. Google Books Dataset & API Synchronization Suite (Key testing, sync & search importer)
 */
export default function AdminDashboardModal() {
  const {
    isAdminDashboardOpen,
    setIsAdminDashboardOpen,
    currentUser,
    books,
    orders,
    users,
    addBook,
    updateBook,
    deleteBook,
    resetCatalog,
    updateOrderStatus,
    addToast,
    datasetApiKey,
    setDatasetApiKey,
    isDatasetSyncing,
    syncGoogleDataset,
    testDatasetKey,
    restoreFullDataset,
    restoreCuratedOnly
  } = useBookStore();

  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory' | 'orders' | 'dataset'
  const [bookSearch, setBookSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');

  // Google Books Dataset Tab State
  const [keyInput, setKeyInput] = useState(datasetApiKey || '');
  const [keyTestStatus, setKeyTestStatus] = useState(null); // { checking: bool, valid: bool, message: '' }
  const [datasetSearchTerm, setDatasetSearchTerm] = useState('artificial intelligence');
  const [datasetGenreFilter, setDatasetGenreFilter] = useState('Tech & Coding');
  const [datasetSearchResults, setDatasetSearchResults] = useState([]);
  const [isSearchingGoogle, setIsSearchingGoogle] = useState(false);

  useEffect(() => {
    if (datasetApiKey) setKeyInput(datasetApiKey);
  }, [datasetApiKey]);

  // Book Add/Edit Modal Form State
  const [isBookFormOpen, setIsBookFormOpen] = useState(false);
  const [editingBookId, setEditingBookId] = useState(null);
  const [bookFormData, setBookFormData] = useState({
    title: '',
    author: '',
    genre: 'Fiction',
    price: 499,
    originalPrice: 699,
    badge: 'New Arrival',
    format: 'Paperback',
    pages: 320,
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
    description: ''
  });

  // Calculate high-level store metrics
  const totalRevenue = useMemo(() => {
    return orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
  }, [orders]);

  const activeOrdersCount = useMemo(() => {
    return orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled').length;
  }, [orders]);

  // Counts for dataset origins
  const googleBooksCount = useMemo(() => {
    return books.filter((b) => b && b.isGoogleDataset).length;
  }, [books]);

  const curatedBooksCount = useMemo(() => {
    return books.filter((b) => b && !b.isGoogleDataset).length;
  }, [books]);

  const handleVerifyApiKey = async () => {
    if (!keyInput.trim()) {
      addToast('Please enter an API Key to verify', 'error');
      return;
    }
    setKeyTestStatus({ checking: true });
    const result = await testDatasetKey(keyInput.trim());
    if (result.valid) {
      setKeyTestStatus({ checking: false, valid: true, message: 'Google Books API Connected & Verified! ✅' });
      setDatasetApiKey(keyInput.trim());
      addToast('Google Books API Key active & verified! 🌐✨', 'success');
    } else {
      setKeyTestStatus({ checking: false, valid: false, message: result.message || 'Verification failed. Please check key.' });
      addToast(`API Key verification failed: ${result.message}`, 'error');
    }
  };

  const handleSaveKey = () => {
    if (!keyInput.trim()) {
      addToast('API Key cannot be empty', 'error');
      return;
    }
    setDatasetApiKey(keyInput.trim());
    addToast('Dataset API Key saved successfully!', 'success');
  };

  const handleSearchGoogleBooks = async (customQuery = null) => {
    const q = (customQuery || datasetSearchTerm).trim();
    if (!q) {
      addToast('Please enter a search topic or book title', 'info');
      return;
    }
    setIsSearchingGoogle(true);
    try {
      const res = await fetchGoogleBooksQuery(q, {
        apiKey: keyInput || datasetApiKey,
        maxResults: 16,
        targetGenre: datasetGenreFilter !== 'All' ? datasetGenreFilter : null
      });
      setDatasetSearchResults(res.books || []);
      if (!res.books || res.books.length === 0) {
        addToast(`No books found on Google Books for "${q}"`, 'info');
      } else {
        addToast(`Found ${res.books.length} books on Google Books! 📚`, 'success');
      }
    } catch (err) {
      addToast(`Google Books search error: ${err.message}`, 'error');
    } finally {
      setIsSearchingGoogle(false);
    }
  };

  const handleImportSingleBook = (book) => {
    const exists = books.some((b) => b.id === book.id || b.title.toLowerCase() === book.title.toLowerCase());
    if (exists) {
      addToast(`"${book.title}" is already in your catalog!`, 'info');
      return;
    }
    addBook(book);
  };

  const handleImportAllSearched = () => {
    if (!datasetSearchResults.length) return;
    let addedCount = 0;
    const existingIds = new Set(books.map((b) => b.id));
    const existingTitles = new Set(books.map((b) => b.title.toLowerCase()));

    datasetSearchResults.forEach((book) => {
      if (!existingIds.has(book.id) && !existingTitles.has(book.title.toLowerCase())) {
        addBook(book);
        addedCount++;
      }
    });

    if (addedCount > 0) {
      addToast(`Imported ${addedCount} new books into the catalog! 📚🎉`, 'success');
    } else {
      addToast('All searched books are already in the catalog.', 'info');
    }
  };

  // Filter books for inventory management
  const adminFilteredBooks = useMemo(() => {
    return books.filter((b) => {
      if (!b) return false;
      const title = (b.title || '').toLowerCase();
      const author = (b.author || '').toLowerCase();
      const genre = (b.genre || '').toLowerCase();
      const q = (bookSearch || '').toLowerCase().trim();
      const matchQuery = !q || title.includes(q) || author.includes(q);
      const matchGenre = selectedGenre === 'All' || genre === selectedGenre.toLowerCase();
      return matchQuery && matchGenre;
    });
  }, [books, bookSearch, selectedGenre]);

  if (!isAdminDashboardOpen || currentUser?.role !== 'admin') return null;

  const handleOpenAddBook = () => {
    setEditingBookId(null);
    setBookFormData({
      title: '',
      author: '',
      genre: 'Fiction',
      price: 499,
      originalPrice: 699,
      badge: 'New Arrival',
      format: 'Paperback',
      pages: 280,
      coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
      description: 'A captivating book that takes readers on an unforgettable journey.'
    });
    setIsBookFormOpen(true);
  };

  const handleOpenEditBook = (book) => {
    setEditingBookId(book.id);
    setBookFormData({
      title: book.title,
      author: book.author,
      genre: book.genre,
      price: book.price,
      originalPrice: book.originalPrice || Math.round(book.price * 1.3),
      badge: book.badge || '',
      format: book.format || 'Paperback',
      pages: book.pages || 300,
      coverImage: book.coverImage,
      description: book.description || ''
    });
    setIsBookFormOpen(true);
  };

  const handleSaveBook = (e) => {
    e.preventDefault();
    if (!bookFormData.title.trim() || !bookFormData.author.trim()) {
      addToast('Please enter both Title and Author', 'error');
      return;
    }

    if (editingBookId) {
      updateBook(editingBookId, {
        ...bookFormData,
        price: Number(bookFormData.price),
        originalPrice: Number(bookFormData.originalPrice),
        pages: Number(bookFormData.pages)
      });
    } else {
      addBook({
        ...bookFormData,
        price: Number(bookFormData.price),
        originalPrice: Number(bookFormData.originalPrice),
        pages: Number(bookFormData.pages)
      });
    }
    setIsBookFormOpen(false);
  };

  const handleDeleteBook = (bookId, title) => {
    if (window.confirm(`Are you sure you want to remove "${title}" from the catalog?`)) {
      deleteBook(bookId);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={() => setIsAdminDashboardOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-dashboard-title"
    >
      <div
        className="admin-modal-card animate-fade"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          className="modal-close-btn"
          onClick={() => setIsAdminDashboardOpen(false)}
          aria-label="Close Admin Console"
        >
          <X size={18} />
        </button>

        {/* Admin Header */}
        <div className="admin-header">
          <div className="admin-title-row">
            <div className="admin-badge-icon">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h2 id="admin-dashboard-title" className="admin-main-title">
                PageHaven Management Console
              </h2>
              <p className="admin-subtext">
                Authorized Administrator: <strong>{currentUser.name}</strong> ({currentUser.email})
              </p>
            </div>
          </div>

          <div className="admin-top-actions">
            <button
              type="button"
              className="btn-restore-catalog"
              onClick={() => {
                if (window.confirm('Reset catalog back to initial 16 books?')) {
                  resetCatalog();
                }
              }}
              title="Reset books data to original default"
            >
              <RotateCcw size={15} />
              <span>Reset Catalog</span>
            </button>
          </div>
        </div>

        {/* 4 Overview Analytics Metrics */}
        <div className="admin-metrics-grid">
          <div className="metric-card">
            <div className="metric-icon revenue">
              <TrendingUp size={22} />
            </div>
            <div className="metric-data">
              <span className="metric-label">Total Store Revenue</span>
              <h3 className="metric-value">₹{totalRevenue.toLocaleString('en-IN')}</h3>
              <span className="metric-sub positive">Across all processed orders</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon catalog">
              <BookOpen size={22} />
            </div>
            <div className="metric-data">
              <span className="metric-label">Books in Catalog</span>
              <h3 className="metric-value">{books.length}</h3>
              <span className="metric-sub">{GENRES.length - 1} categories</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon orders">
              <Package size={22} />
            </div>
            <div className="metric-data">
              <span className="metric-label">Total Orders</span>
              <h3 className="metric-value">{orders.length}</h3>
              <span className="metric-sub">{activeOrdersCount} in transit/processing</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon users">
              <Users size={22} />
            </div>
            <div className="metric-data">
              <span className="metric-label">Registered Accounts</span>
              <h3 className="metric-value">{users.length}</h3>
              <span className="metric-sub">Readers & Staff</span>
            </div>
          </div>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="admin-nav-tabs">
          <button
            type="button"
            className={`admin-nav-tab ${activeTab === 'inventory' ? 'active' : ''}`}
            onClick={() => setActiveTab('inventory')}
          >
            <BookOpen size={16} />
            <span>Book Catalog Management ({books.length})</span>
          </button>
          <button
            type="button"
            className={`admin-nav-tab ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <Package size={16} />
            <span>Customer Orders Logistics ({orders.length})</span>
          </button>
          <button
            type="button"
            className={`admin-nav-tab ${activeTab === 'dataset' ? 'active' : ''}`}
            onClick={() => setActiveTab('dataset')}
          >
            <Globe size={16} />
            <span>⚡ Google Books Dataset & API ({googleBooksCount})</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="admin-modal-body">
          {/* TAB 1: INVENTORY MANAGEMENT */}
          {activeTab === 'inventory' && (
            <div className="admin-inventory-section">
              {/* Inventory Controls Toolbar */}
              <div className="inventory-toolbar">
                <div className="inventory-search-wrap">
                  <Search size={17} />
                  <input
                    type="text"
                    className="inventory-search-input"
                    placeholder="Search by title or author..."
                    value={bookSearch}
                    onChange={(e) => setBookSearch(e.target.value)}
                  />
                  {bookSearch && (
                    <button
                      type="button"
                      className="clear-search-sm"
                      onClick={() => setBookSearch('')}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <select
                  className="inventory-genre-select"
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
                >
                  {GENRES.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>

                <button
                  type="button"
                  className="btn-add-book-primary"
                  onClick={handleOpenAddBook}
                >
                  <Plus size={17} />
                  <span>Add New Book</span>
                </button>
              </div>

              {/* Inventory Table */}
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Book</th>
                      <th>Genre</th>
                      <th>Price</th>
                      <th>Rating</th>
                      <th>Badge</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adminFilteredBooks.length === 0 ? (
                      <tr>
                        <td colSpan={6} style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                          <BookOpen size={32} style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }} />
                          <p style={{ color: 'var(--text-secondary)' }}>No books match your search or genre filter.</p>
                        </td>
                      </tr>
                    ) : (
                      adminFilteredBooks.map((book) => (
                        <tr key={book.id}>
                          <td>
                            <div className="admin-book-cell">
                              <img
                                src={book.coverImage}
                                alt={book.title}
                                className="admin-book-thumb"
                              />
                              <div>
                                <h4 className="admin-book-title">{book.title}</h4>
                                <span className="admin-book-author">by {book.author}</span>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="genre-tag">{book.genre}</span>
                          </td>
                          <td>
                            <span className="price-tag">₹{book.price}</span>
                            {book.originalPrice && book.originalPrice > book.price && (
                              <span className="orig-price-tag">₹{book.originalPrice}</span>
                            )}
                          </td>
                          <td>
                            <span className="rating-tag">⭐ {book.rating || 4.8}</span>
                          </td>
                          <td>
                            {book.badge ? (
                              <span className="table-badge">{book.badge}</span>
                            ) : (
                              <span className="text-muted" style={{ fontSize: '0.8rem' }}>Standard</span>
                            )}
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <div className="action-buttons-group">
                              <button
                                type="button"
                                className="btn-table-action edit"
                                onClick={() => handleOpenEditBook(book)}
                                title={`Edit ${book.title}`}
                              >
                                <Edit3 size={15} />
                              </button>
                              <button
                                type="button"
                                className="btn-table-action delete"
                                onClick={() => handleDeleteBook(book.id, book.title)}
                                title={`Delete ${book.title}`}
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: ORDERS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="admin-orders-section">
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order ID & Date</th>
                      <th>Customer</th>
                      <th>Purchased Items</th>
                      <th>Total (INR)</th>
                      <th>Status Selector</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length === 0 ? (
                      <tr>
                        <td colSpan={5} style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                          <Package size={32} style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }} />
                          <p style={{ color: 'var(--text-secondary)' }}>No orders placed yet.</p>
                        </td>
                      </tr>
                    ) : (
                      orders.map((order) => (
                        <tr key={order.orderId}>
                          <td>
                            <strong>#{order.orderId}</strong>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                              {order.date}
                            </div>
                          </td>
                          <td>
                            <div style={{ fontWeight: 600 }}>{order.recipient || 'Customer'}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                              {order.email}
                            </div>
                          </td>
                          <td>
                            <div className="admin-order-items-cell">
                              {order.items?.map((it) => (
                                <span key={it.id} className="order-item-chip">
                                  {it.title} &times; {it.quantity}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td>
                            <span className="order-table-price">₹{order.total}</span>
                            <span className="order-table-paymode">{order.paymentMode}</span>
                          </td>
                          <td>
                            <select
                              className={`status-changer-select ${order.status?.toLowerCase()}`}
                              value={order.status || 'Confirmed'}
                              onChange={(e) => updateOrderStatus(order.orderId, e.target.value)}
                            >
                              <option value="Confirmed">Confirmed</option>
                              <option value="Processing">Processing</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: GOOGLE BOOKS DATASET & LIVE API SUITE */}
          {activeTab === 'dataset' && (
            <div className="admin-dataset-section">
              {/* API Key Connection Card */}
              <div className="dataset-config-card">
                <div className="dataset-card-header">
                  <div className="dataset-header-title">
                    <Globe size={22} className="text-accent" />
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1.15rem' }}>Google Books Live Dataset Integration</h4>
                      <p style={{ margin: '3px 0 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                        API Key: <span className="font-mono" style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>{keyInput || datasetApiKey}</span>
                      </p>
                    </div>
                  </div>

                  <div className="dataset-status-pill">
                    <span className="status-dot-active" />
                    <span>API Connected</span>
                  </div>
                </div>

                {/* API Key Input Toolbar */}
                <div className="dataset-key-toolbar">
                  <div className="key-input-wrapper">
                    <Key size={16} className="key-icon" />
                    <input
                      type="text"
                      className="dataset-key-input"
                      value={keyInput}
                      onChange={(e) => setKeyInput(e.target.value)}
                      placeholder="Paste Google Books API Key (AIzaSy...)"
                    />
                  </div>

                  <button
                    type="button"
                    className="btn-test-key"
                    onClick={handleVerifyApiKey}
                    disabled={keyTestStatus?.checking}
                  >
                    {keyTestStatus?.checking ? (
                      <RefreshCw size={15} className="spin-icon" />
                    ) : (
                      <CheckCircle2 size={15} />
                    )}
                    <span>{keyTestStatus?.checking ? 'Testing...' : 'Test Connection'}</span>
                  </button>

                  <button
                    type="button"
                    className="btn-save-key"
                    onClick={handleSaveKey}
                  >
                    <Save size={15} />
                    <span>Save Key</span>
                  </button>
                </div>

                {keyTestStatus && (
                  <div className={`key-status-banner ${keyTestStatus.valid ? 'success' : 'error'}`}>
                    {keyTestStatus.valid ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                    <span>{keyTestStatus.message}</span>
                  </div>
                )}
              </div>

              {/* Dataset Sync & Catalog Actions Grid */}
              <div className="dataset-actions-grid">
                <div className="dataset-action-box">
                  <div className="action-box-icon">
                    <RefreshCw size={22} />
                  </div>
                  <div className="action-box-text">
                    <h5>Live Dataset Synchronization</h5>
                    <p>
                      Queries the Google Books API across Fiction, Sci-Fi, Coding, Business, and more to refresh your catalog live.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-sync-full"
                    onClick={() => syncGoogleDataset()}
                    disabled={isDatasetSyncing}
                  >
                    <RefreshCw size={16} className={isDatasetSyncing ? 'spin-icon' : ''} />
                    <span>{isDatasetSyncing ? 'Synchronizing Google Books...' : 'Sync Curated Google Dataset'}</span>
                  </button>
                </div>

                <div className="dataset-action-box">
                  <div className="action-box-icon restore">
                    <Database size={22} />
                  </div>
                  <div className="action-box-text">
                    <h5>Catalog Presets & Restorations</h5>
                    <p>
                      Currently <strong>{books.length}</strong> total books: {googleBooksCount} from Google Books dataset, {curatedBooksCount} curated classics.
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.6rem', width: '100%', marginTop: 'auto' }}>
                    <button
                      type="button"
                      className="btn-dataset-restore"
                      style={{ flex: 1 }}
                      onClick={restoreFullDataset}
                    >
                      <RotateCcw size={14} />
                      <span>Restore Full (58 Books)</span>
                    </button>
                    <button
                      type="button"
                      className="btn-dataset-secondary"
                      style={{ flex: 1 }}
                      onClick={restoreCuratedOnly}
                    >
                      <span>Curated Only (16)</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Live Search & Importer Explorer */}
              <div className="dataset-explorer-card">
                <div className="explorer-header">
                  <div>
                    <h4 style={{ margin: 0 }}>Search & Import from Google Books API</h4>
                    <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      Explore millions of Google Books volumes and import them directly into your bookstore catalog with 1-click.
                    </p>
                  </div>
                </div>

                {/* Quick Search Chips */}
                <div className="quick-query-chips">
                  <span className="chips-label">Popular topics:</span>
                  {[
                    'Artificial Intelligence',
                    'Bestseller Novels',
                    'Space & Astronomy',
                    'Psychology Habits',
                    'Stock Investing',
                    'Quantum Physics'
                  ].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      className="query-chip-btn"
                      onClick={() => {
                        setDatasetSearchTerm(chip);
                        handleSearchGoogleBooks(chip);
                      }}
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                {/* Search Toolbar */}
                <div className="explorer-search-bar">
                  <div className="explorer-search-input-wrap">
                    <Search size={18} />
                    <input
                      type="text"
                      className="explorer-input"
                      value={datasetSearchTerm}
                      onChange={(e) => setDatasetSearchTerm(e.target.value)}
                      placeholder="Search Google Books by title, author, or keyword..."
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSearchGoogleBooks();
                      }}
                    />
                  </div>

                  <select
                    className="explorer-genre-select"
                    value={datasetGenreFilter}
                    onChange={(e) => setDatasetGenreFilter(e.target.value)}
                  >
                    {GENRES.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>

                  <button
                    type="button"
                    className="btn-search-google"
                    onClick={() => handleSearchGoogleBooks()}
                    disabled={isSearchingGoogle}
                  >
                    {isSearchingGoogle ? (
                      <RefreshCw size={16} className="spin-icon" />
                    ) : (
                      <Search size={16} />
                    )}
                    <span>{isSearchingGoogle ? 'Searching...' : 'Search Google Books'}</span>
                  </button>
                </div>

                {/* Search Results Display */}
                {datasetSearchResults.length > 0 && (
                  <div className="explorer-results-container">
                    <div className="explorer-results-bar">
                      <span>Found <strong>{datasetSearchResults.length}</strong> books on Google Books</span>
                      <button
                        type="button"
                        className="btn-import-all"
                        onClick={handleImportAllSearched}
                      >
                        <DownloadCloud size={16} />
                        <span>Import All Results to Store</span>
                      </button>
                    </div>

                    <div className="explorer-results-grid">
                      {datasetSearchResults.map((book) => {
                        const isAlreadyImported = books.some((b) => b.id === book.id || b.title.toLowerCase() === book.title.toLowerCase());
                        return (
                          <div key={book.id} className="explorer-book-card">
                            <img
                              src={book.coverImage}
                              alt={book.title}
                              className="explorer-thumb"
                              onError={(e) => {
                                e.target.src = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=300&q=80';
                              }}
                            />
                            <div className="explorer-details">
                              <span className="explorer-genre">{book.genre}</span>
                              <h5 className="explorer-title" title={book.title}>{book.title}</h5>
                              <p className="explorer-author">{book.author}</p>
                              <div className="explorer-meta">
                                <span className="explorer-price">₹{book.price}</span>
                                <span className="explorer-pages">{book.pages} pages</span>
                                <span className="explorer-year">{book.publishedYear}</span>
                              </div>
                            </div>
                            <div className="explorer-actions">
                              <button
                                type="button"
                                className={`btn-import-one ${isAlreadyImported ? 'imported' : ''}`}
                                onClick={() => handleImportSingleBook(book)}
                                disabled={isAlreadyImported}
                              >
                                {isAlreadyImported ? (
                                  <>
                                    <CheckCircle size={14} />
                                    <span>In Catalog</span>
                                  </>
                                ) : (
                                  <>
                                    <Plus size={14} />
                                    <span>Import</span>
                                  </>
                                )}
                              </button>
                              {book.previewLink && (
                                <a
                                  href={book.previewLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn-view-preview"
                                  title="Open on Google Books"
                                >
                                  <ExternalLink size={13} />
                                </a>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* SUB-MODAL: ADD / EDIT BOOK FORM */}
        {isBookFormOpen && (
          <div
            className="book-form-overlay"
            onClick={() => setIsBookFormOpen(false)}
          >
            <div
              className="book-form-card animate-fade"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="book-form-header">
                <h3>{editingBookId ? 'Edit Book Details' : 'Add New Book to Inventory'}</h3>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setIsBookFormOpen(false)}
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleSaveBook} className="book-edit-form">
                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Book Title *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={bookFormData.title}
                      onChange={(e) => setBookFormData({ ...bookFormData, title: e.target.value })}
                      placeholder="e.g. The Pragmatic Programmer"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Author Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={bookFormData.author}
                      onChange={(e) => setBookFormData({ ...bookFormData, author: e.target.value })}
                      placeholder="e.g. Andrew Hunt & David Thomas"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Genre</label>
                    <select
                      className="form-control"
                      value={bookFormData.genre}
                      onChange={(e) => setBookFormData({ ...bookFormData, genre: e.target.value })}
                    >
                      {GENRES.filter((g) => g !== 'All').map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Store Price (₹ INR) *</label>
                    <input
                      type="number"
                      className="form-control"
                      value={bookFormData.price}
                      onChange={(e) => setBookFormData({ ...bookFormData, price: e.target.value })}
                      min={49}
                      max={9999}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Original MRP (₹)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={bookFormData.originalPrice}
                      onChange={(e) => setBookFormData({ ...bookFormData, originalPrice: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Display Badge (Optional)</label>
                    <input
                      type="text"
                      className="form-control"
                      value={bookFormData.badge}
                      onChange={(e) => setBookFormData({ ...bookFormData, badge: e.target.value })}
                      placeholder="e.g. Bestseller, Editor's Pick, New"
                    />
                  </div>

                  <div className="form-group full-width">
                    <label>Cover Image URL</label>
                    <input
                      type="url"
                      className="form-control"
                      value={bookFormData.coverImage}
                      onChange={(e) => setBookFormData({ ...bookFormData, coverImage: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>

                  <div className="form-group full-width">
                    <label>Synopsis & Description</label>
                    <textarea
                      rows={3}
                      className="form-control textarea-input"
                      value={bookFormData.description}
                      onChange={(e) => setBookFormData({ ...bookFormData, description: e.target.value })}
                      placeholder="Enter a brief engaging description of the book..."
                    />
                  </div>
                </div>

                <div className="book-form-footer">
                  <button
                    type="button"
                    className="btn-cancel"
                    onClick={() => setIsBookFormOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-save-book">
                    <Save size={16} />
                    <span>{editingBookId ? 'Save Changes' : 'Add to Catalog'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
