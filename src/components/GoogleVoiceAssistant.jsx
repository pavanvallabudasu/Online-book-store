import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  X, 
  Send, 
  BookOpen, 
  ShoppingBag, 
  HelpCircle, 
  ChevronRight
} from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';
import { GENRES } from '../data/booksData';

/**
 * GoogleVoiceAssistant Component
 * 
 * An intelligent, interactive voice companion for PageHaven powered by the
 * Web Speech API (SpeechRecognition & SpeechSynthesis).
 * 
 * Features:
 * - Recognizable Google 4-color theme (Blue #4285F4, Red #EA4335, Yellow #FBBC05, Green #34A853)
 * - Animated Google visualizer dots & audio wave bars
 * - Real-time interim speech transcription
 * - Natural text-to-speech with Mute/Unmute audio controls
 * - Built-in Web Audio API sound chimes (listening & success tones)
 * - Deep bookstore control: Search, filter genres, price limits, sort options, 
 *   cart management, wishlist, checkout, book previews, virtual summaries, theme switches & AI recommendations!
 * - Fallback text input for accessibility and non-speech environments
 * - Floating action widget & keyboard shortcut (Alt + V)
 */

// Helper to synthesize subtle Google-style audio chimes without external assets
const playAssistantSound = (type = 'start') => {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    if (type === 'start') {
      // Pleasant 2-tone ascending chime (Google Assistant style)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc2.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(ctx.currentTime);
      osc1.stop(ctx.currentTime + 0.1);
      osc2.start(ctx.currentTime + 0.1);
      osc2.stop(ctx.currentTime + 0.28);
    } else if (type === 'success') {
      // Pleasant confirmation chord
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18); // A5

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.3);
    }
  } catch {
    // Audio context may be restricted before user gesture
  }
};

// Inspiring literary quotes for book lovers
const LITERARY_QUOTES = [
  { quote: "A reader lives a thousand lives before he dies. The man who never reads lives only one.", author: "George R.R. Martin" },
  { quote: "There is no friend as loyal as a book.", author: "Ernest Hemingway" },
  { quote: "I have always imagined that Paradise will be a kind of library.", author: "Jorge Luis Borges" },
  { quote: "Books are a uniquely portable magic.", author: "Stephen King" },
  { quote: "Until I feared I would lose it, I never loved to read. One does not love breathing.", author: "Harper Lee" }
];

export default function GoogleVoiceAssistant() {
  const {
    books,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    setSortBy,
    setPriceRange,
    cart,
    addToCart,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    wishlist,
    toggleWishlist,
    setIsWishlistOpen,
    setIsCheckoutOpen,
    setSelectedBookModal,
    setSampleReaderBook,
    setVirtualReadingBook,
    theme,
    setTheme,
    currentUser,
    setIsAuthModalOpen,
    setIsProfileModalOpen,
    setIsAdminDashboardOpen,
    logout,
    addToast,
    isVoiceAssistantOpen,
    setIsVoiceAssistantOpen
  } = useBookStore();

  // Assistant states
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(() => {
    return localStorage.getItem('pagehaven_assistant_muted') === 'true';
  });
  const [interimTranscript, setInterimTranscript] = useState('');
  const [textInput, setTextInput] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [permissionError, setPermissionError] = useState(null);

  // Conversation history
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hi there! I'm your Google Voice Assistant for PageHaven. How can I help you find or explore books today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: [
        'Search Atomic Habits',
        'Recommend a book',
        'Filter Fantasy',
        'What is in my cart?',
        'Turn on dark mode'
      ]
    }
  ]);

  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Auto-scroll conversation log
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, interimTranscript, isListening]);

  // Persist mute state
  useEffect(() => {
    localStorage.setItem('pagehaven_assistant_muted', isMuted ? 'true' : 'false');
    if (isMuted && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [isMuted]);

  // Keyboard shortcut: Alt + V to toggle assistant
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.altKey && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault();
        setIsVoiceAssistantOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsVoiceAssistantOpen]);

  // Text to speech implementation
  const speak = useCallback((text) => {
    if (isMuted || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();

    // Clean plain text without markdown for speech
    const cleanText = text
      .replace(/[*_#`~]/g, '')
      .replace(/₹/g, 'rupees ')
      .replace(/\s+/g, ' ')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.02;
    utterance.pitch = 1.0;

    // Pick best English voice (prefer Google voice if available in Chrome)
    const voices = window.speechSynthesis.getVoices();
    const googleVoice = voices.find((v) => 
      v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural'))
    );
    const standardVoice = voices.find((v) => v.lang.startsWith('en'));
    if (googleVoice) {
      utterance.voice = googleVoice;
    } else if (standardVoice) {
      utterance.voice = standardVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [isMuted]);

  // Helper to find closest book by query
  const findMatchingBook = useCallback((rawQuery) => {
    const q = rawQuery.toLowerCase().trim();
    if (!q) return null;

    // Direct match
    let match = books.find((b) => b.title.toLowerCase().includes(q));
    if (match) return match;

    // Author match
    match = books.find((b) => b.author.toLowerCase().includes(q));
    if (match) return match;

    // Keyword word-by-word match
    const words = q.split(/\s+/).filter(w => w.length > 2 && !['the', 'and', 'for', 'about', 'book'].includes(w));
    if (words.length > 0) {
      match = books.find((b) => 
        words.some((word) => b.title.toLowerCase().includes(word) || b.author.toLowerCase().includes(word))
      );
    }
    return match || null;
  }, [books]);

  // Process voice/text command
  const processCommand = useCallback((input) => {
    const command = input.trim();
    if (!command) return;

    const lower = command.toLowerCase();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Add user message to conversation
    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: command,
      timestamp: time
    };

    setMessages((prev) => [...prev, userMsg]);
    playAssistantSound('success');

    // Assistant response container
    let replyText = '';
    let bookAttachment = null;
    let actionChips = [];

    // --- 1. SEARCH CATALOG ---
    if (lower.startsWith('search for ') || lower.startsWith('search ') || lower.startsWith('find ') || lower.startsWith('look for ') || lower.startsWith('show me ')) {
      const query = lower
        .replace(/^(search for|search|find|look for|show me)\s+/, '')
        .replace(/\b(books?|in the store)\b/gi, '')
        .trim();

      if (query) {
        setSearchQuery(query);
        const matches = books.filter(b => 
          b.title.toLowerCase().includes(query) ||
          b.author.toLowerCase().includes(query) ||
          b.genre.toLowerCase().includes(query)
        );

        if (matches.length > 0) {
          replyText = `Found ${matches.length} book${matches.length > 1 ? 's' : ''} matching "${query}". Here you go!`;
          bookAttachment = matches[0];
          actionChips = [{ label: 'View Search Results', action: () => {
            const el = document.querySelector('.catalog-layout');
            el?.scrollIntoView({ behavior: 'smooth' });
            setIsVoiceAssistantOpen(false);
          }}];
        } else {
          replyText = `I couldn't find any books matching "${query}". Showing all catalog results for "${query}".`;
        }
      } else {
        replyText = "What book or author would you like me to search for?";
      }
    }

    // --- 2. CATEGORY / GENRE FILTER ---
    else if (lower.includes('genre') || lower.includes('category') || lower.startsWith('filter ') || lower.startsWith('show ')) {
      const matchedGenre = GENRES.find((g) => {
        if (g === 'All') return lower.includes('all books') || lower.includes('reset filter') || lower.includes('all genres');
        if (g === 'Tech & Coding') return lower.includes('tech') || lower.includes('coding') || lower.includes('programming');
        if (g === 'Sci-Fi') return lower.includes('sci fi') || lower.includes('sci-fi') || lower.includes('science fiction');
        if (g === 'Self-Help') return lower.includes('self help') || lower.includes('self-help') || lower.includes('productivity');
        return lower.includes(g.toLowerCase());
      });

      if (matchedGenre) {
        setSelectedCategory(matchedGenre);
        replyText = matchedGenre === 'All' 
          ? "Reset genre filter. Showing all book categories!" 
          : `Filtered catalog to show ${matchedGenre} books.`;
        actionChips = [{ label: `Explore ${matchedGenre}`, action: () => {
          const el = document.querySelector('.catalog-layout');
          el?.scrollIntoView({ behavior: 'smooth' });
          setIsVoiceAssistantOpen(false);
        }}];
      } else {
        // Fallback to book search if it wasn't a genre
        const book = findMatchingBook(command);
        if (book) {
          replyText = `Here is "${book.title}" by ${book.author} (₹${book.price}). Would you like to read the sample or add it to cart?`;
          bookAttachment = book;
        } else {
          setSearchQuery(command);
          replyText = `Searching catalog for "${command}"...`;
        }
      }
    }

    // --- 3. SORTING ---
    else if (lower.includes('sort by') || lower.includes('cheapest') || lower.includes('price low') || lower.includes('highest rated')) {
      if (lower.includes('low to high') || lower.includes('cheapest') || lower.includes('lowest price')) {
        setSortBy('price-low');
        replyText = "Sorted catalog by price: lowest to highest.";
      } else if (lower.includes('high to low') || lower.includes('expensive')) {
        setSortBy('price-high');
        replyText = "Sorted catalog by price: highest to lowest.";
      } else if (lower.includes('rating') || lower.includes('top rated') || lower.includes('best rated')) {
        setSortBy('rating');
        replyText = "Sorted catalog by highest customer rating.";
      } else if (lower.includes('title') || lower.includes('alphabetical') || lower.includes('a to z')) {
        setSortBy('title');
        replyText = "Sorted catalog alphabetically from A to Z.";
      } else {
        setSortBy('featured');
        replyText = "Reset catalog sort to Featured books.";
      }
    }

    // --- 4. PRICE FILTER ---
    else if (lower.includes('under') && (lower.includes('rupees') || lower.includes('inr') || lower.includes('₹') || /\d+/.test(lower))) {
      const match = lower.match(/\d+/);
      if (match) {
        const val = parseInt(match[0], 10);
        setPriceRange(Math.min(1500, Math.max(300, val)));
        replyText = `Applied price filter: Showing books under ₹${val}.`;
      } else {
        replyText = "Please tell me the maximum price, for example: 'Books under 500 rupees'.";
      }
    }

    // --- 5. BOOK DETAILS & SUMMARY ---
    else if (lower.startsWith('tell me about ') || lower.startsWith('details of ') || lower.startsWith('open ') || lower.startsWith('info on ')) {
      const target = lower.replace(/^(tell me about|details of|open|info on)\s+/, '').replace(/\bbook\b/gi, '').trim();
      const book = findMatchingBook(target);
      if (book) {
        replyText = `"${book.title}" by ${book.author} is rated ${book.rating} stars. ${book.description.slice(0, 140)}...`;
        bookAttachment = book;
        setSelectedBookModal(book);
      } else {
        replyText = `I couldn't find a book matching "${target}". Would you like me to recommend one?`;
      }
    }

    // --- 6. SAMPLE CHAPTER READER ---
    else if (lower.includes('sample') || lower.includes('read chapter') || lower.includes('preview')) {
      const target = lower.replace(/.*(sample of|preview of|read chapter of|preview|sample)\s*/, '').replace(/\bbook\b/gi, '').trim();
      const book = target ? findMatchingBook(target) : books[0];
      if (book) {
        setSampleReaderBook(book);
        replyText = `Opening the Look Inside sample preview for "${book.title}"! Enjoy reading.`;
        bookAttachment = book;
      } else {
        replyText = "Which book would you like to preview? You can say: 'Read sample of Atomic Habits'.";
      }
    }

    // --- 7. VIRTUAL READING & KEY INSIGHTS ---
    else if (lower.includes('virtual reading') || lower.includes('summary of') || lower.includes('key insights') || lower.includes('takeaways')) {
      const target = lower.replace(/.*(virtual reading for|summary of|key insights of|takeaways from|virtual reading)\s*/, '').replace(/\bbook\b/gi, '').trim();
      const book = target ? findMatchingBook(target) : books[0];
      if (book) {
        setVirtualReadingBook(book);
        replyText = `Opening Virtual Reading & AI Key Insights for "${book.title}".`;
        bookAttachment = book;
      } else {
        replyText = "Which book would you like the virtual summary for?";
      }
    }

    // --- 8. CART MANAGEMENT ---
    else if (lower.startsWith('add ') && lower.includes('to cart')) {
      const target = lower.replace(/^add\s+/, '').replace(/\s+to cart.*$/, '').replace(/\bbook\b/gi, '').trim();
      const book = findMatchingBook(target);
      if (book) {
        addToCart(book, 1);
        replyText = `Added "${book.title}" to your cart for ₹${book.price}!`;
        bookAttachment = book;
        actionChips = [{ label: 'View Shopping Cart', action: () => setIsCartOpen(true) }];
      } else {
        replyText = `I couldn't identify which book to add. Try saying: "Add The Midnight Library to cart".`;
      }
    } else if (lower.includes('open cart') || lower.includes('view cart') || lower.includes('show cart') || lower.includes('my cart') || lower.includes('shopping bag')) {
      setIsCartOpen(true);
      const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
      const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      replyText = totalCount > 0 
        ? `You have ${totalCount} item${totalCount > 1 ? 's' : ''} in your cart totaling ₹${totalPrice}. Opening cart drawer now!`
        : "Your shopping cart is currently empty. Would you like some book recommendations?";
      actionChips = [{ label: 'Proceed to Checkout', action: () => { setIsCartOpen(false); setIsCheckoutOpen(true); } }];
    } else if (lower.includes('close cart')) {
      setIsCartOpen(false);
      replyText = "Closed shopping cart drawer.";
    } else if (lower.includes('clear cart') || lower.includes('empty cart')) {
      clearCart();
      replyText = "Your shopping cart has been cleared.";
    }

    // --- 9. WISHLIST MANAGEMENT ---
    else if (lower.startsWith('add ') && lower.includes('wishlist')) {
      const target = lower.replace(/^add\s+/, '').replace(/\s+to wishlist.*$/, '').replace(/\bbook\b/gi, '').trim();
      const book = findMatchingBook(target);
      if (book) {
        toggleWishlist(book);
        replyText = `Added "${book.title}" to your saved wishlist! ❤️`;
        bookAttachment = book;
        actionChips = [{ label: 'Open Wishlist', action: () => setIsWishlistOpen(true) }];
      } else {
        replyText = "Which book would you like to add to your wishlist?";
      }
    } else if (lower.includes('open wishlist') || lower.includes('show wishlist') || lower.includes('saved books')) {
      setIsWishlistOpen(true);
      replyText = `You have ${wishlist.length} book${wishlist.length !== 1 ? 's' : ''} in your wishlist. Opening now!`;
    } else if (lower.includes('close wishlist')) {
      setIsWishlistOpen(false);
      replyText = "Closed wishlist.";
    }

    // --- 10. CHECKOUT ---
    else if (lower.includes('checkout') || lower.includes('proceed to pay') || lower.includes('place order')) {
      if (cart.length === 0) {
        replyText = "Your cart is currently empty. Add books to your cart first!";
      } else {
        setIsCartOpen(false);
        setIsCheckoutOpen(true);
        replyText = "Opening secure checkout. You're ready to place your order!";
      }
    }

    // --- 11. THEME SWITCHING ---
    else if (lower.includes('dark mode') || lower.includes('night mode') || lower.includes('dark theme')) {
      setTheme('dark');
      replyText = "Switched to Obsidian Dark Mode. Easy on your eyes for nighttime reading! 🌙";
    } else if (lower.includes('light mode') || lower.includes('day mode') || lower.includes('light theme')) {
      setTheme('light');
      replyText = "Switched to Clean Light Mode. Crisp and bright! ☀️";
    } else if (lower.includes('sepia mode') || lower.includes('cozy mode') || lower.includes('paper mode')) {
      setTheme('sepia');
      replyText = "Switched to Warm Sepia Paper Mode. Perfect for cozy reading sessions! ☕";
    } else if (lower.includes('switch theme') || lower.includes('toggle theme') || lower.includes('change theme')) {
      const next = theme === 'light' ? 'sepia' : theme === 'sepia' ? 'dark' : 'light';
      setTheme(next);
      replyText = `Theme switched to ${next.toUpperCase()} mode.`;
    }

    // --- 12. ACCOUNT & AUTH ---
    else if (lower.includes('login') || lower.includes('sign in') || lower.includes('sign up')) {
      setIsAuthModalOpen(true);
      replyText = "Opening account sign-in modal.";
    } else if (lower.includes('my orders') || lower.includes('profile') || lower.includes('track order')) {
      if (currentUser) {
        setIsProfileModalOpen(true);
        replyText = `Opening profile and order history for ${currentUser.name}.`;
      } else {
        setIsAuthModalOpen(true);
        replyText = "Please sign in to view your orders and profile.";
      }
    } else if (lower.includes('admin') || lower.includes('dashboard') || lower.includes('management console')) {
      if (currentUser?.role === 'admin') {
        setIsAdminDashboardOpen(true);
        replyText = "Opening Admin Management Console.";
      } else {
        setIsAuthModalOpen(true);
        replyText = "Please log in with administrator credentials to access the admin panel.";
      }
    } else if (lower.includes('sign out') || lower.includes('logout')) {
      logout();
      replyText = "You have been safely signed out. Have a wonderful day!";
    }

    // --- 13. RECOMMENDATION ENGINE ---
    else if (lower.includes('recommend') || lower.includes('what should i read') || lower.includes('suggest') || lower.includes('surprise me') || lower.includes('bestseller')) {
      // Pick top-rated or random bestseller
      const bestsellers = books.filter(b => b.badge === 'Bestseller' || b.rating >= 4.7);
      const chosen = bestsellers[Math.floor(Math.random() * bestsellers.length)] || books[0];
      bookAttachment = chosen;
      replyText = `I highly recommend "${chosen.title}" by ${chosen.author}! It's a ${chosen.badge || 'reader favorite'} with a stellar ${chosen.rating}★ rating for ₹${chosen.price}.`;
      actionChips = [
        { label: 'View Book Details', action: () => setSelectedBookModal(chosen) },
        { label: 'Read Free Sample', action: () => setSampleReaderBook(chosen) },
        { label: 'Add to Cart (₹' + chosen.price + ')', action: () => addToCart(chosen) }
      ];
    }

    // --- 14. LITERARY QUOTE ---
    else if (lower.includes('quote') || lower.includes('inspire') || lower.includes('wisdom')) {
      const q = LITERARY_QUOTES[Math.floor(Math.random() * LITERARY_QUOTES.length)];
      replyText = `Here's an inspiring thought: "${q.quote}" — ${q.author}`;
    }

    // --- 15. HELP & COMMANDS ---
    else if (lower.includes('help') || lower.includes('what can you do') || lower.includes('commands') || lower.includes('capabilities')) {
      replyText = "I can help you search books, filter genres, sort catalog, add items to cart, open free chapter samples, show virtual AI summaries, toggle dark mode, and recommend top bestsellers! Check out the voice commands cheat sheet below.";
      setShowHelp(true);
    }

    // --- 16. CLOSE MODALS ---
    else if (lower.includes('close assistant') || lower.includes('exit') || lower.includes('dismiss') || lower.includes('bye')) {
      replyText = "Goodbye! Happy reading with PageHaven.";
      setTimeout(() => setIsVoiceAssistantOpen(false), 1200);
    }

    // --- 17. FALLBACK: GENERAL SEARCH ---
    else {
      // Try finding book directly
      const book = findMatchingBook(command);
      if (book) {
        replyText = `I found "${book.title}" by ${book.author} (₹${book.price}). Would you like to read the sample or view details?`;
        bookAttachment = book;
        actionChips = [
          { label: 'View Details', action: () => setSelectedBookModal(book) },
          { label: 'Add to Cart', action: () => addToCart(book) }
        ];
      } else {
        setSearchQuery(command);
        replyText = `I searched PageHaven for "${command}". Take a look at the matching titles!`;
      }
    }

    // Create Assistant Response Message
    const assistantMsg = {
      id: (Date.now() + 1).toString(),
      sender: 'assistant',
      text: replyText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      book: bookAttachment,
      actionChips: actionChips
    };

    setMessages((prev) => [...prev, assistantMsg]);
    speak(replyText);
  }, [
    books,
    cart,
    wishlist,
    theme,
    currentUser,
    setSearchQuery,
    setSelectedCategory,
    setSortBy,
    setPriceRange,
    addToCart,
    clearCart,
    setIsCartOpen,
    toggleWishlist,
    setIsWishlistOpen,
    setIsCheckoutOpen,
    setSelectedBookModal,
    setSampleReaderBook,
    setVirtualReadingBook,
    setTheme,
    setIsAuthModalOpen,
    setIsProfileModalOpen,
    setIsAdminDashboardOpen,
    logout,
    setIsVoiceAssistantOpen,
    findMatchingBook,
    speak
  ]);

  // Initialize Web Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setPermissionError(null);
      setInterimTranscript('');
      playAssistantSound('start');
    };

    recognition.onresult = (event) => {
      let interim = '';
      let final = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          final += transcript;
        } else {
          interim += transcript;
        }
      }

      setInterimTranscript(interim || final);

      if (final) {
        setIsListening(false);
        setInterimTranscript('');
        processCommand(final);
      }
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      setInterimTranscript('');
      if (event.error === 'not-allowed') {
        setPermissionError('Microphone access was denied. Please allow microphone permissions in your browser bar, or type your command below.');
      } else if (event.error === 'no-speech') {
        // Silently reset
      } else {
        console.warn('Speech recognition error:', event.error);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      try {
        recognition.abort();
      } catch {
        // cleanup
      }
    };
  }, [processCommand]);

  // Toggle listening session
  const toggleListening = () => {
    if (!speechSupported) {
      addToast('Speech recognition is not supported in this browser. Please type below!', 'info');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      setInterimTranscript('');
    } else {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      try {
        recognitionRef.current?.start();
      } catch (err) {
        console.warn('Recognition start exception:', err);
      }
    }
  };

  // Auto-start listening when modal is explicitly opened
  useEffect(() => {
    if (isVoiceAssistantOpen && speechSupported && !isListening) {
      const timer = setTimeout(() => {
        try {
          recognitionRef.current?.start();
        } catch {
          // May require explicit user gesture in some browsers
        }
      }, 400);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVoiceAssistantOpen]);

  // Handle manual text submission
  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (!textInput.trim()) return;
    const query = textInput.trim();
    setTextInput('');
    processCommand(query);
  };

  // Quick suggestion click
  const handleSuggestionClick = (query) => {
    processCommand(query);
  };

  // Floating button toggle
  const handleFabClick = () => {
    setIsVoiceAssistantOpen(true);
  };

  return (
    <>
      {/* 1. Global Floating Google Assistant Action Widget (FAB) */}
      {!isVoiceAssistantOpen && (
        <button
          type="button"
          className="google-assistant-fab"
          onClick={handleFabClick}
          title="Open Google Voice Assistant (Alt + V)"
          aria-label="Open Google Voice Assistant"
        >
          <div className="google-fab-glow"></div>
          <div className="google-fab-icon-wrap">
            <span className="g-dot blue"></span>
            <span className="g-dot red"></span>
            <span className="g-dot yellow"></span>
            <span className="g-dot green"></span>
          </div>
          <span className="google-fab-text">Google Assistant</span>
          <span className="google-fab-shortcut">Alt+V</span>
        </button>
      )}

      {/* 2. Google Voice Assistant Interactive Dialog Modal */}
      {isVoiceAssistantOpen && (
        <div 
          className="modal-backdrop google-assistant-backdrop"
          onClick={() => setIsVoiceAssistantOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="google-assistant-title"
        >
          <div 
            className="google-assistant-card animate-fade"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with Google 4-Color Branding */}
            <div className="google-assistant-header">
              <div className="google-brand-badge">
                <div className="google-dots-mini">
                  <span className="g-dot blue"></span>
                  <span className="g-dot red"></span>
                  <span className="g-dot yellow"></span>
                  <span className="g-dot green"></span>
                </div>
                <div>
                  <h3 id="google-assistant-title" className="google-title">
                    Google Voice Assistant
                  </h3>
                  <p className="google-subtitle">AI Book Companion for PageHaven</p>
                </div>
              </div>

              {/* Controls: Audio Mute, Help, and Close */}
              <div className="google-header-actions">
                <button
                  type="button"
                  className={`google-icon-btn ${isMuted ? 'muted' : 'active'}`}
                  onClick={() => setIsMuted(!isMuted)}
                  title={isMuted ? 'Unmute voice responses' : 'Mute voice responses'}
                  aria-label="Toggle voice responses"
                >
                  {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                </button>

                <button
                  type="button"
                  className={`google-icon-btn ${showHelp ? 'active' : ''}`}
                  onClick={() => setShowHelp(!showHelp)}
                  title="Voice commands cheat sheet"
                  aria-label="Voice commands cheat sheet"
                >
                  <HelpCircle size={17} />
                </button>

                <button
                  type="button"
                  className="google-icon-btn close"
                  onClick={() => {
                    if (window.speechSynthesis) window.speechSynthesis.cancel();
                    setIsVoiceAssistantOpen(false);
                  }}
                  title="Close Assistant"
                  aria-label="Close Assistant"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Google Visualizer Banner: Equalizer & Status */}
            <div className={`google-visualizer-container ${isListening ? 'listening' : ''} ${isSpeaking ? 'speaking' : ''}`}>
              <div className="google-halo"></div>

              {/* 4 Google Dots Morphing Visualizer */}
              <div className="google-dots-wave">
                <span className="g-wave-bar blue"></span>
                <span className="g-wave-bar red"></span>
                <span className="g-wave-bar yellow"></span>
                <span className="g-wave-bar green"></span>
              </div>

              {/* Status Text & Interim Speech Stream */}
              <div className="google-status-text">
                {isListening ? (
                  <span className="listening-prompt">
                    {interimTranscript ? (
                      <span className="live-transcript">“{interimTranscript}”</span>
                    ) : (
                      "Listening... Speak now"
                    )}
                  </span>
                ) : isSpeaking ? (
                  <span className="speaking-prompt">Speaking answer...</span>
                ) : (
                  <span className="idle-prompt">Tap the mic or select a prompt below</span>
                )}
              </div>

              {/* Big Central Google Mic Action Button */}
              <button
                type="button"
                className={`google-mic-orb ${isListening ? 'active' : ''}`}
                onClick={toggleListening}
                title={isListening ? "Stop listening" : "Start speaking"}
                aria-label={isListening ? "Stop listening" : "Start speaking"}
              >
                {isListening ? (
                  <div className="mic-pulsing-rings">
                    <span className="pulse-ring r1"></span>
                    <span className="pulse-ring r2"></span>
                    <MicOff size={24} className="mic-icon" />
                  </div>
                ) : (
                  <Mic size={24} className="mic-icon" />
                )}
              </button>
            </div>

            {/* Microphone Permission Warning */}
            {permissionError && (
              <div className="google-permission-alert animate-fade">
                <span>⚠️ {permissionError}</span>
              </div>
            )}

            {!speechSupported && (
              <div className="google-permission-alert info animate-fade">
                <span>ℹ️ Web Speech Recognition is natively supported in Google Chrome, Edge, and Chromium. You can also chat using the input bar below!</span>
              </div>
            )}

            {/* Collapsible Voice Commands Cheat Sheet */}
            {showHelp && (
              <div className="google-cheat-sheet animate-fade">
                <div className="cheat-sheet-header">
                  <h4>💡 What you can say to Google Assistant</h4>
                  <button type="button" onClick={() => setShowHelp(false)} className="cheat-sheet-close">
                    <X size={14} />
                  </button>
                </div>
                <div className="cheat-sheet-grid">
                  <div className="cheat-card">
                    <span className="cheat-tag">Search & Explore</span>
                    <code>"Search Atomic Habits"</code>
                    <code>"Find Matt Haig"</code>
                    <code>"Show sci-fi books"</code>
                  </div>
                  <div className="cheat-card">
                    <span className="cheat-tag">Filters & Sort</span>
                    <code>"Filter Fantasy"</code>
                    <code>"Sort by price low to high"</code>
                    <code>"Books under 500 rupees"</code>
                  </div>
                  <div className="cheat-card">
                    <span className="cheat-tag">Cart & Wishlist</span>
                    <code>"Add Sapiens to cart"</code>
                    <code>"What's in my cart?"</code>
                    <code>"Open wishlist"</code>
                    <code>"Proceed to checkout"</code>
                  </div>
                  <div className="cheat-card">
                    <span className="cheat-tag">Look Inside & Themes</span>
                    <code>"Read sample of Midnight Library"</code>
                    <code>"Virtual reading for Atomic Habits"</code>
                    <code>"Turn on dark mode"</code>
                    <code>"Recommend a book"</code>
                  </div>
                </div>
              </div>
            )}

            {/* Conversational Messages Log */}
            <div className="google-chat-log" tabIndex={0} aria-label="Conversation Log">
              {messages.map((msg) => (
                <div key={msg.id} className={`chat-message-row ${msg.sender}`}>
                  <div className="chat-bubble">
                    <div className="chat-bubble-text">{msg.text}</div>

                    {/* Book Attachment Preview Card */}
                    {msg.book && (
                      <div className="assistant-book-card animate-fade">
                        <img 
                          src={msg.book.coverImage} 
                          alt={msg.book.title} 
                          className="assistant-book-cover"
                        />
                        <div className="assistant-book-info">
                          <h4 className="assistant-book-title">{msg.book.title}</h4>
                          <p className="assistant-book-author">by {msg.book.author}</p>
                          <div className="assistant-book-meta">
                            <span className="assistant-book-price">₹{msg.book.price}</span>
                            <span className="assistant-book-rating">★ {msg.book.rating}</span>
                            <span className="assistant-book-genre">{msg.book.genre}</span>
                          </div>
                          <div className="assistant-book-actions">
                            <button
                              type="button"
                              className="btn-asst-action primary"
                              onClick={() => {
                                setSelectedBookModal(msg.book);
                              }}
                            >
                              <BookOpen size={13} />
                              <span>View Details</span>
                            </button>
                            <button
                              type="button"
                              className="btn-asst-action secondary"
                              onClick={() => {
                                addToCart(msg.book);
                              }}
                            >
                              <ShoppingBag size={13} />
                              <span>Add to Cart</span>
                            </button>
                            <button
                              type="button"
                              className="btn-asst-action preview"
                              onClick={() => {
                                setSampleReaderBook(msg.book);
                              }}
                            >
                              <span>Sample</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Interactive Action Chips */}
                    {msg.actionChips && msg.actionChips.length > 0 && (
                      <div className="assistant-chips-wrap">
                        {msg.actionChips.map((chip, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className="asst-chip-btn"
                            onClick={chip.action}
                          >
                            <span>{chip.label}</span>
                            <ChevronRight size={13} />
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Initial Suggestions */}
                    {msg.suggestions && (
                      <div className="assistant-suggestions-row">
                        {msg.suggestions.map((sugg, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className="asst-suggestion-pill"
                            onClick={() => handleSuggestionClick(sugg)}
                          >
                            <span>{sugg}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    <span className="chat-timestamp">{msg.timestamp}</span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Carousel */}
            <div className="google-quick-prompts">
              <span className="prompts-label">Try asking:</span>
              <button
                type="button"
                className="prompt-pill"
                onClick={() => handleSuggestionClick('Recommend a book')}
              >
                ✨ Recommend a book
              </button>
              <button
                type="button"
                className="prompt-pill"
                onClick={() => handleSuggestionClick('What is in my cart?')}
              >
                🛒 What's in my cart?
              </button>
              <button
                type="button"
                className="prompt-pill"
                onClick={() => handleSuggestionClick('Search Atomic Habits')}
              >
                🔍 Find Atomic Habits
              </button>
              <button
                type="button"
                className="prompt-pill"
                onClick={() => handleSuggestionClick(theme === 'dark' ? 'Turn on light mode' : 'Turn on dark mode')}
              >
                🌙 {theme === 'dark' ? 'Light mode' : 'Dark mode'}
              </button>
              <button
                type="button"
                className="prompt-pill"
                onClick={() => handleSuggestionClick('Tell me a book quote')}
              >
                💬 Book Quote
              </button>
            </div>

            {/* Bottom Manual Text Input Bar */}
            <form onSubmit={handleTextSubmit} className="google-text-input-form">
              <input
                type="text"
                className="google-manual-input"
                placeholder="Type or speak a command (e.g. 'Search fiction', 'Open cart')..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
              />
              <button 
                type="button" 
                className={`google-mic-inline-btn ${isListening ? 'active' : ''}`}
                onClick={toggleListening}
                title={isListening ? "Stop listening" : "Listen via microphone"}
                aria-label="Microphone"
              >
                <Mic size={17} />
              </button>
              <button 
                type="submit" 
                className="google-send-btn"
                disabled={!textInput.trim()}
                title="Send query"
                aria-label="Send query"
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
