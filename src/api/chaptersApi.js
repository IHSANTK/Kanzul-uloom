// Chapters API Service (Guarantees Published Filtering for Public Readers)
import { getStoredItem, setStoredItem, KEYS } from '../utils/localStorage';

export const chaptersApi = {
  getByBookId: async (bookId, filters = {}) => {
    await new Promise(res => setTimeout(res, 200));
    let chapters = getStoredItem(KEYS.CHAPTERS).filter(c => c.bookId === bookId);
    const books = getStoredItem(KEYS.BOOKS);

    if (filters.status === 'published') {
      const publishedBookIds = new Set(books.filter(b => b.status === 'published').map(b => b.id));
      chapters = chapters.filter(c => c.status === 'published' && publishedBookIds.has(c.bookId));
    } else if (filters.status) {
      chapters = chapters.filter(c => c.status === filters.status);
    }
    return chapters.sort((a, b) => (a.order || 0) - (b.order || 0));
  },

  getAll: async (filters = {}) => {
    await new Promise(res => setTimeout(res, 200));
    let chapters = getStoredItem(KEYS.CHAPTERS);
    const books = getStoredItem(KEYS.BOOKS);

    if (filters.status === 'published') {
      const publishedBookIds = new Set(books.filter(b => b.status === 'published').map(b => b.id));
      chapters = chapters.filter(c => c.status === 'published' && publishedBookIds.has(c.bookId));
    } else if (filters.status) {
      chapters = chapters.filter(c => c.status === filters.status);
    }
    if (filters.bookId) {
      chapters = chapters.filter(c => c.bookId === filters.bookId);
    }
    return chapters.sort((a, b) => (a.order || 0) - (b.order || 0));
  },

  getById: async (id) => {
    await new Promise(res => setTimeout(res, 200));
    const chapters = getStoredItem(KEYS.CHAPTERS);
    const chap = chapters.find(c => c.id === id);
    if (!chap) throw new Error('Chapter not found.');
    return chap;
  },

  create: async (chapterData) => {
    await new Promise(res => setTimeout(res, 300));
    const chapters = getStoredItem(KEYS.CHAPTERS);
    const newChapter = {
      id: `chap-${Date.now()}`,
      order: chapterData.order || chapters.filter(c => c.bookId === chapterData.bookId).length + 1,
      status: chapterData.status || 'draft',
      createdAt: new Date().toISOString(),
      ...chapterData
    };
    chapters.push(newChapter);
    setStoredItem(KEYS.CHAPTERS, chapters);

    // Update parent book chapters count
    updateBookCounts(chapterData.bookId);

    return newChapter;
  },

  update: async (id, updates) => {
    await new Promise(res => setTimeout(res, 300));
    const chapters = getStoredItem(KEYS.CHAPTERS);
    const index = chapters.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Chapter not found for update.');

    chapters[index] = {
      ...chapters[index],
      ...updates
    };
    setStoredItem(KEYS.CHAPTERS, chapters);
    return chapters[index];
  },

  delete: async (id) => {
    await new Promise(res => setTimeout(res, 300));
    let chapters = getStoredItem(KEYS.CHAPTERS);
    const target = chapters.find(c => c.id === id);
    const bookId = target ? target.bookId : null;

    chapters = chapters.filter(c => c.id !== id);
    setStoredItem(KEYS.CHAPTERS, chapters);

    // Cascade delete topics belonging to this chapter
    let topics = getStoredItem(KEYS.TOPICS);
    topics = topics.filter(t => t.chapterId !== id);
    setStoredItem(KEYS.TOPICS, topics);

    if (bookId) {
      updateBookCounts(bookId);
    }

    return { success: true, id };
  }
};

function updateBookCounts(bookId) {
  const books = getStoredItem(KEYS.BOOKS);
  const chapters = getStoredItem(KEYS.CHAPTERS);
  const topics = getStoredItem(KEYS.TOPICS);

  const bookIndex = books.findIndex(b => b.id === bookId);
  if (bookIndex !== -1) {
    const chaptersCount = chapters.filter(c => c.bookId === bookId).length;
    const topicsCount = topics.filter(t => t.bookId === bookId).length;
    books[bookIndex].chaptersCount = chaptersCount;
    books[bookIndex].topicsCount = topicsCount;
    books[bookIndex].updatedAt = new Date().toISOString();
    setStoredItem(KEYS.BOOKS, books);
  }
}
