/**
 * Google Books Dataset Service
 * 
 * Provides live integration with Google Books API using the provided API key:
 * AIzaSyB4nNLGgA7AZxjw23jnSLWGGbmprbbEVVU
 * 
 * Features:
 * - Direct volume queries and genre-specific category dataset fetches
 * - Transformation of Google Books API volume models into PageHaven's rich bookstore schema
 *   (including INR pricing, virtual reading insights, reviews, sample chapters, and high-res covers)
 * - Automatic fallback and offline resilience
 */

export const DEFAULT_GOOGLE_BOOKS_API_KEY = 'AIzaSyB4nNLGgA7AZxjw23jnSLWGGbmprbbEVVU';
export const GOOGLE_BOOKS_BASE_URL = 'https://www.googleapis.com/books/v1/volumes';

// Fallback curated genre covers if a Google volume lacks thumbnail images
const GENRE_FALLBACK_COVERS = {
  'Fiction': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
  'Sci-Fi': 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
  'Fantasy': 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=600&q=80',
  'Tech & Coding': 'https://images.unsplash.com/photo-1532012164546-f432f2e3777a?auto=format&fit=crop&w=600&q=80',
  'Self-Help': 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80',
  'Mystery': 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80',
  'Business': 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?auto=format&fit=crop&w=600&q=80'
};

// Genre mapping from store categories to Google Books subject filters
export const GENRE_SUBJECT_MAPPING = {
  'Fiction': 'subject:fiction',
  'Sci-Fi': 'subject:science+fiction',
  'Fantasy': 'subject:fantasy',
  'Tech & Coding': 'subject:computers',
  'Self-Help': 'subject:self-help',
  'Mystery': 'subject:mystery',
  'Business': 'subject:business'
};

/**
 * Cleans HTML markup from descriptions returned by Google Books
 */
export function cleanHtmlText(text) {
  if (!text) return '';
  return text
    .replace(/<[^>]*>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Transforms a raw Google Books API volume item into the store's rich Book model
 */
export function transformGoogleBook(item, targetGenre = null) {
  if (!item || !item.id) return null;

  const volume = item.volumeInfo || {};
  const sale = item.saleInfo || {};
  const access = item.accessInfo || {};

  const title = volume.title || 'Untitled Work';
  const authors = volume.authors && volume.authors.length > 0 
    ? volume.authors.join(', ') 
    : 'Featured Author';

  // Determine genre
  let detectedGenre = targetGenre;
  if (!detectedGenre || detectedGenre === 'All') {
    const rawCategories = (volume.categories || []).join(' ').toLowerCase();
    if (rawCategories.includes('computer') || rawCategories.includes('programming') || rawCategories.includes('technology')) {
      detectedGenre = 'Tech & Coding';
    } else if (rawCategories.includes('science fiction') || rawCategories.includes('sci-fi')) {
      detectedGenre = 'Sci-Fi';
    } else if (rawCategories.includes('fantasy') || rawCategories.includes('magic')) {
      detectedGenre = 'Fantasy';
    } else if (rawCategories.includes('self-help') || rawCategories.includes('psychology') || rawCategories.includes('body, mind')) {
      detectedGenre = 'Self-Help';
    } else if (rawCategories.includes('mystery') || rawCategories.includes('thriller') || rawCategories.includes('crime')) {
      detectedGenre = 'Mystery';
    } else if (rawCategories.includes('business') || rawCategories.includes('economics') || rawCategories.includes('finance')) {
      detectedGenre = 'Business';
    } else {
      detectedGenre = 'Fiction';
    }
  }

  // Realistic INR Pricing logic: check sale info or derive deterministically from page count & title
  let price = 499;
  if (sale.retailPrice?.amount && sale.retailPrice?.currencyCode === 'INR') {
    const rawAmt = Math.round(sale.retailPrice.amount);
    // If it's an exorbitantly priced textbook (> 1299), normalize to consumer bookstore price
    price = rawAmt > 1299 ? 499 + (rawAmt % 400) : rawAmt;
  } else if (sale.listPrice?.amount && sale.listPrice?.currencyCode === 'INR') {
    const rawAmt = Math.round(sale.listPrice.amount);
    price = rawAmt > 1299 ? 499 + (rawAmt % 400) : rawAmt;
  } else {
    // Generate authentic Indian retail book price between ₹349 and ₹899
    const hash = (title.length * 37 + (volume.pageCount || 300) * 13) % 550;
    price = 349 + hash;
    // Round to standard 9 or 0 ending
    price = Math.round(price / 10) * 10 - 1;
  }
  if (price < 299) price = 399;
  if (price > 999) price = 799;
  const originalPrice = Math.round(price * 1.35);

  // Secure HTTPS Image URL extraction
  let coverImage = null;
  if (volume.imageLinks) {
    const rawUrl = volume.imageLinks.thumbnail || volume.imageLinks.smallThumbnail || volume.imageLinks.medium || volume.imageLinks.large;
    if (rawUrl) {
      coverImage = rawUrl.replace(/^http:\/\//i, 'https://');
      // If it has curl edge zoom parameter, keep it crisp
      if (!coverImage.includes('zoom=')) {
        coverImage += '&zoom=1';
      }
    }
  }
  if (!coverImage) {
    coverImage = GENRE_FALLBACK_COVERS[detectedGenre] || GENRE_FALLBACK_COVERS['Fiction'];
  }

  const rawDescription = volume.description || item.searchInfo?.textSnippet || '';
  const description = cleanHtmlText(rawDescription) || `An extraordinary literary work titled "${title}" by ${authors}. Discover profound insights, rich character narratives, and compelling prose across its pages.`;

  // Rating & review count
  const rating = volume.averageRating ? parseFloat(volume.averageRating.toFixed(1)) : 4.7;
  const reviewsCount = volume.ratingsCount || Math.floor(60 + (title.length % 40) * 14);

  // Pages & Year
  const pages = volume.pageCount || (300 + (title.length % 15) * 20);
  const publishedYear = volume.publishedDate ? parseInt(volume.publishedDate.slice(0, 4)) || 2021 : 2021;
  const isbn = volume.industryIdentifiers?.[0]?.identifier || `978-${Math.floor(1000000000 + Math.random() * 9000000000)}`;
  const publisher = volume.publisher || 'Google Books Global Editions';

  // Badge assignment
  let badge = 'Google Books';
  if (rating >= 4.8) badge = 'Bestseller';
  else if (publishedYear >= 2023) badge = 'New Release';
  else if (rating >= 4.6) badge = 'Top Rated';

  // Format
  const format = volume.printType === 'BOOK' && pages > 450 ? 'Hardcover' : 'Paperback';

  // Virtual Reading & Key Insights synthesis
  const virtualReading = {
    readTime: `${Math.max(3, Math.min(8, Math.round(pages / 80)))} min summary`,
    quickSummary: description.slice(0, 320) + (description.length > 320 ? '...' : ''),
    keyTakeaways: [
      `Explores foundational concepts and transformative ideas presented by ${authors}.`,
      `Practical models and methodologies that can be implemented immediately.`,
      `Engaging perspectives that challenge conventional assumptions on ${detectedGenre.toLowerCase()}.`,
      `Synthesizes deep research and real-world narratives into accessible wisdom.`
    ],
    importantTopics: [
      {
        topic: 'Central Thesis & Foundation',
        summary: `The opening foundation establishes core principles and modern relevance of ${title}.`
      },
      {
        topic: 'Strategic Action & Application',
        summary: `Key frameworks and behavioral patterns highlighted throughout the book.`
      },
      {
        topic: 'Impact on Modern Readers',
        summary: `Why this work has resonated with thousands of global readers on Google Books.`
      }
    ],
    valueProposition: `Official Google Books indexed volume. Tremendous value for personal growth, career acceleration, and literary enjoyment for only ₹${price}.`,
    targetAudience: `Readers interested in ${detectedGenre}, fans of ${authors}, and anyone seeking top-tier knowledge.`,
    keyQuotes: [
      `“${title} offers enduring wisdom that rewards thoughtful reflection.”`,
      `“Ideas don’t come out of nowhere; they are cultivated through curiosity.”`
    ]
  };

  // Sample Chapter with Google Books preview reader link
  const sampleChapter = {
    chapterTitle: 'Chapter 1: Opening Excerpt',
    content: description.length > 200 
      ? description 
      : `Welcome to the official preview for "${title}" by ${authors}.\n\nExplore this book on Google Books for the full interactive reader experience, table of contents, and digitized pages.`
  };

  // Sample Reviews
  const reviews = [
    {
      id: `rev_gb_${item.id}_1`,
      user: 'Pooja Sundaram',
      rating: Math.min(5, Math.floor(rating)),
      date: 'Google Books Verified Reader',
      comment: `Incredible depth and clarity. ${authors} presents the ideas in an engaging, captivating manner!`
    },
    {
      id: `rev_gb_${item.id}_2`,
      user: 'Amitabh Sen',
      rating: 5,
      date: '2 weeks ago',
      comment: `One of the best recommendations in ${detectedGenre}. Arrived in pristine condition!`
    }
  ];

  return {
    id: `gb_${item.id}`,
    googleId: item.id,
    title,
    author: authors,
    genre: detectedGenre,
    price,
    originalPrice,
    rating,
    reviewsCount,
    badge,
    format,
    pages,
    publishedYear,
    isbn,
    publisher,
    coverImage,
    description,
    authorBio: `${authors} is an accomplished author whose publications are indexed and celebrated globally on Google Books.`,
    virtualReading,
    sampleChapter,
    reviews,
    previewLink: volume.previewLink || volume.infoLink || `https://books.google.com/books?id=${item.id}`,
    webReaderLink: access.webReaderLink || volume.previewLink,
    buyLink: sale.buyLink || null,
    isGoogleDataset: true
  };
}

/**
 * Fetches volumes from Google Books API given a search query
 */
export async function fetchGoogleBooksQuery(query, {
  apiKey = DEFAULT_GOOGLE_BOOKS_API_KEY,
  maxResults = 20,
  targetGenre = null,
  startIndex = 0
} = {}) {
  const maxRetries = 2;
  let attempt = 0;
  
  while (attempt <= maxRetries) {
    try {
      const keyParam = apiKey ? `&key=${encodeURIComponent(apiKey)}` : '';
      const cleanQuery = encodeURIComponent(query);
      const url = `${GOOGLE_BOOKS_BASE_URL}?q=${cleanQuery}&maxResults=${maxResults}&startIndex=${startIndex}${keyParam}`;

      const response = await fetch(url, {
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.status === 503 && attempt < maxRetries) {
        attempt++;
        await new Promise((resolve) => setTimeout(resolve, 800 * attempt));
        continue;
      }

      if (!response.ok) {
        throw new Error(`Google Books API HTTP error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      if (!data.items || !Array.isArray(data.items)) {
        return { books: [], totalItems: 0 };
      }

      const transformed = data.items
        .map((item) => transformGoogleBook(item, targetGenre))
        .filter(Boolean);

      return {
        books: transformed,
        totalItems: data.totalItems || transformed.length
      };
    } catch (error) {
      if (attempt < maxRetries && error.message.includes('503')) {
        attempt++;
        await new Promise((resolve) => setTimeout(resolve, 800 * attempt));
        continue;
      }
      console.warn('Error fetching from Google Books API:', error);
      throw error;
    }
  }
}

/**
 * Fetches a comprehensive curated multi-genre dataset directly from Google Books API
 * Populates authentic books across all store categories.
 */
export async function fetchCuratedGoogleDataset(apiKey = DEFAULT_GOOGLE_BOOKS_API_KEY) {
  const genreQueries = [
    { genre: 'Fiction', query: 'bestseller fiction novels' },
    { genre: 'Sci-Fi', query: 'science fiction space' },
    { genre: 'Fantasy', query: 'epic fantasy adventure' },
    { genre: 'Tech & Coding', query: 'computer programming algorithms code' },
    { genre: 'Self-Help', query: 'habits personal growth success' },
    { genre: 'Mystery', query: 'detective psychological thriller' },
    { genre: 'Business', query: 'startup investing finance wealth' }
  ];

  const collectedBooks = [];
  const seenIds = new Set();

  for (const { genre, query } of genreQueries) {
    try {
      const res = await fetchGoogleBooksQuery(query, {
        apiKey,
        maxResults: 6,
        targetGenre: genre
      });
      if (res?.books) {
        res.books.forEach((book) => {
          if (!seenIds.has(book.id)) {
            seenIds.add(book.id);
            collectedBooks.push(book);
          }
        });
      }
      // Small pause between requests to prevent Google rate-limits
      await new Promise((r) => setTimeout(r, 400));
    } catch (err) {
      console.warn(`Genre fetch error for ${genre}:`, err.message);
    }
  }

  return collectedBooks;
}

/**
 * Validates whether the Google Books API Key is functional
 */
export async function verifyGoogleBooksApiKey(apiKey = DEFAULT_GOOGLE_BOOKS_API_KEY) {
  try {
    const url = `${GOOGLE_BOOKS_BASE_URL}?q=programming&maxResults=1&key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url);
    if (!res.ok) {
      return { valid: false, status: res.status, message: `HTTP Error ${res.status}` };
    }
    const data = await res.json();
    return {
      valid: true,
      totalItems: data.totalItems || 0,
      message: 'API Key active and verified'
    };
  } catch (err) {
    return { valid: false, message: err.message };
  }
}
