// Books API Service (Persistent LocalStorage)
import { getStoredItem, setStoredItem, KEYS } from '../utils/localStorage';

export const booksApi = {
  getAll: async (filters = {}) => {
    await new Promise(res => setTimeout(res, 200));
    let books = getStoredItem(KEYS.BOOKS);

    // Apply status filter (e.g. for public users, only 'published')
    if (filters.status) {
      books = books.filter(b => b.status === filters.status);
    }
    if (filters.category && filters.category !== 'All' && filters.category !== 'الكل') {
      books = books.filter(b => b.category === filters.category);
    }
    if (filters.hasAudio) {
      books = books.filter(b => !!b.audioUrl);
    }
    if (filters.query) {
      const q = filters.query.toLowerCase();
      books = books.filter(b => 
        (b.title && b.title.toLowerCase().includes(q)) || 
        (b.author && b.author.toLowerCase().includes(q)) || 
        (b.description && b.description.toLowerCase().includes(q)) ||
        (b.category && b.category.toLowerCase().includes(q))
      );
    }
    return books;
  },

  getById: async (id) => {
    await new Promise(res => setTimeout(res, 150));
    const books = getStoredItem(KEYS.BOOKS);
    const book = books.find(b => b.id === id);
    if (!book) throw new Error('Book not found');
    return book;
  },

  create: async (bookData) => {
    await new Promise(res => setTimeout(res, 300));
    const books = getStoredItem(KEYS.BOOKS);
    const newBook = {
      id: `book-${Date.now()}`,
      chaptersCount: 0,
      topicsCount: 0,
      status: bookData.status || 'draft',
      coverImage: bookData.coverImage || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
      audioUrl: bookData.audioUrl || '',
      audioTitle: bookData.audioTitle || '',
      reciter: bookData.reciter || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...bookData
    };
    books.unshift(newBook);
    setStoredItem(KEYS.BOOKS, books);
    return newBook;
  },

  update: async (id, updates) => {
    await new Promise(res => setTimeout(res, 250));
    const books = getStoredItem(KEYS.BOOKS);
    const index = books.findIndex(b => b.id === id);
    if (index === -1) throw new Error('Book not found for update');
    
    books[index] = {
      ...books[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    setStoredItem(KEYS.BOOKS, books);
    return books[index];
  },

  delete: async (id) => {
    await new Promise(res => setTimeout(res, 250));
    let books = getStoredItem(KEYS.BOOKS);
    books = books.filter(b => b.id !== id);
    setStoredItem(KEYS.BOOKS, books);

    // Cascade delete chapters & topics belonging to this book
    let chapters = getStoredItem(KEYS.CHAPTERS);
    chapters = chapters.filter(c => c.bookId !== id);
    setStoredItem(KEYS.CHAPTERS, chapters);

    let topics = getStoredItem(KEYS.TOPICS);
    topics = topics.filter(t => t.bookId !== id);
    setStoredItem(KEYS.TOPICS, topics);

    return { success: true, id };
  }
};
