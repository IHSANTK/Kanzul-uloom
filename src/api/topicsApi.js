// Topics API Service (Guarantees Published Filtering for Public Readers)
import { getStoredItem, setStoredItem, KEYS } from '../utils/localStorage';

export const topicsApi = {
  getByChapterId: async (chapterId, filters = {}) => {
    await new Promise(res => setTimeout(res, 200));
    let topics = getStoredItem(KEYS.TOPICS).filter(t => t.chapterId === chapterId);
    const books = getStoredItem(KEYS.BOOKS);

    if (filters.status === 'published') {
      const publishedBookIds = new Set(books.filter(b => b.status === 'published').map(b => b.id));
      topics = topics.filter(t => t.status === 'published' && publishedBookIds.has(t.bookId));
    } else if (filters.status) {
      topics = topics.filter(t => t.status === filters.status);
    }
    return topics;
  },

  getAll: async (filters = {}) => {
    await new Promise(res => setTimeout(res, 200));
    let topics = getStoredItem(KEYS.TOPICS);
    const books = getStoredItem(KEYS.BOOKS);

    if (filters.status === 'published') {
      const publishedBookIds = new Set(books.filter(b => b.status === 'published').map(b => b.id));
      topics = topics.filter(t => t.status === 'published' && publishedBookIds.has(t.bookId));
    } else if (filters.status) {
      topics = topics.filter(t => t.status === filters.status);
    }
    if (filters.chapterId) {
      topics = topics.filter(t => t.chapterId === filters.chapterId);
    }
    if (filters.bookId) {
      topics = topics.filter(t => t.bookId === filters.bookId);
    }
    return topics;
  },

  getById: async (id) => {
    await new Promise(res => setTimeout(res, 200));
    const topics = getStoredItem(KEYS.TOPICS);
    const topic = topics.find(t => t.id === id);
    if (!topic) throw new Error('Topic not found.');
    return topic;
  },

  create: async (topicData) => {
    await new Promise(res => setTimeout(res, 300));
    const topics = getStoredItem(KEYS.TOPICS);
    const newTopic = {
      id: `topic-${Date.now()}`,
      status: topicData.status || 'draft',
      createdAt: new Date().toISOString(),
      blocks: topicData.blocks || [],
      ...topicData
    };
    topics.push(newTopic);
    setStoredItem(KEYS.TOPICS, topics);

    updateBookCounts(topicData.bookId);

    return newTopic;
  },

  update: async (id, updates) => {
    await new Promise(res => setTimeout(res, 300));
    const topics = getStoredItem(KEYS.TOPICS);
    const index = topics.findIndex(t => t.id === id);
    if (index === -1) throw new Error('Topic not found for update.');

    topics[index] = {
      ...topics[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    setStoredItem(KEYS.TOPICS, topics);
    return topics[index];
  },

  delete: async (id) => {
    await new Promise(res => setTimeout(res, 300));
    let topics = getStoredItem(KEYS.TOPICS);
    const target = topics.find(t => t.id === id);
    const bookId = target ? target.bookId : null;

    topics = topics.filter(t => t.id !== id);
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
