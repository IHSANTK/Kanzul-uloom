// Global Full-Text Search API Service
import { getStoredItem, KEYS } from '../utils/localStorage';

export const searchApi = {
  search: async (query, filters = {}) => {
    await new Promise(res => setTimeout(res, 250));
    if (!query || query.trim().length === 0) return [];

    const searchTerm = query.trim().toLowerCase();
    const books = getStoredItem(KEYS.BOOKS);
    const chapters = getStoredItem(KEYS.CHAPTERS);
    const topics = getStoredItem(KEYS.TOPICS);

    // Map helper for fast lookups
    const bookMap = new Map(books.map(b => [b.id, b]));
    const chapterMap = new Map(chapters.map(c => [c.id, c]));

    const results = [];

    // 1. Search in Published Books
    books.filter(b => b.status === 'published').forEach(book => {
      if (
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.description.toLowerCase().includes(searchTerm)
      ) {
        results.push({
          id: `src-book-${book.id}`,
          type: 'book',
          typeLabel: 'كتاب',
          bookId: book.id,
          bookName: book.title,
          chapterName: null,
          topicId: null,
          topicName: null,
          title: book.title,
          matchedText: book.description,
          thumbnail: book.coverImage,
          category: book.category
        });
      }
    });

    // 2. Search in Published Topics & Content Blocks
    topics.filter(t => t.status === 'published').forEach(topic => {
      const chapter = chapterMap.get(topic.chapterId);
      const book = bookMap.get(topic.bookId);

      if (!book || book.status !== 'published') return;

      const bookName = book ? book.title : '';
      const chapterName = chapter ? chapter.title : '';

      // Match Topic Title or Description
      let matchedInTopic = false;
      if (
        topic.title.toLowerCase().includes(searchTerm) ||
        topic.description.toLowerCase().includes(searchTerm)
      ) {
        results.push({
          id: `src-topic-${topic.id}`,
          type: 'topic',
          typeLabel: 'موضوع',
          bookId: topic.bookId,
          chapterId: topic.chapterId,
          topicId: topic.id,
          bookName,
          chapterName,
          topicName: topic.title,
          title: topic.title,
          matchedText: topic.description,
          thumbnail: book.coverImage,
          category: book.category
        });
        matchedInTopic = true;
      }

      // Match inside dynamic Content Blocks (Text, Image caption, Audio title)
      if (Array.isArray(topic.blocks)) {
        topic.blocks.forEach((block, idx) => {
          if (block.type === 'text' && block.content) {
            // Strip HTML tags for clean match snippet
            const plainText = block.content.replace(/<[^>]+>/g, ' ');
            if (plainText.toLowerCase().includes(searchTerm)) {
              results.push({
                id: `src-blk-${block.id || idx}`,
                type: 'text',
                typeLabel: 'نص تعليمي',
                bookId: topic.bookId,
                chapterId: topic.chapterId,
                topicId: topic.id,
                bookName,
                chapterName,
                topicName: topic.title,
                title: topic.title,
                matchedText: getSnippet(plainText, searchTerm),
                thumbnail: book.coverImage,
                category: book.category
              });
            }
          } else if (block.type === 'image' && block.caption) {
            if (block.caption.toLowerCase().includes(searchTerm)) {
              results.push({
                id: `src-img-${block.id || idx}`,
                type: 'image',
                typeLabel: 'صورة توضيحية',
                bookId: topic.bookId,
                chapterId: topic.chapterId,
                topicId: topic.id,
                bookName,
                chapterName,
                topicName: topic.title,
                title: topic.title,
                matchedText: block.caption,
                thumbnail: block.url || book.coverImage,
                category: book.category
              });
            }
          } else if (block.type === 'audio' && block.title) {
            if (block.title.toLowerCase().includes(searchTerm)) {
              results.push({
                id: `src-aud-${block.id || idx}`,
                type: 'audio',
                typeLabel: 'تسجيل صوتي',
                bookId: topic.bookId,
                chapterId: topic.chapterId,
                topicId: topic.id,
                bookName,
                chapterName,
                topicName: topic.title,
                title: topic.title,
                matchedText: block.title,
                thumbnail: book.coverImage,
                category: book.category
              });
            }
          }
        });
      }
    });

    // Apply Filter by category or type if provided
    let filteredResults = results;
    if (filters.category && filters.category !== 'الكل') {
      filteredResults = filteredResults.filter(r => r.category === filters.category);
    }
    if (filters.type && filters.type !== 'الكل') {
      filteredResults = filteredResults.filter(r => r.type === filters.type);
    }

    return filteredResults;
  },

  getSuggestions: async (query) => {
    if (!query || query.trim().length < 2) return [];
    const results = await searchApi.search(query);
    // Return top 5 titles
    return Array.from(new Set(results.map(r => r.title))).slice(0, 5);
  }
};

function getSnippet(text, term, length = 120) {
  const index = text.toLowerCase().indexOf(term);
  if (index === -1) return text.substring(0, length);
  const start = Math.max(0, index - 40);
  const end = Math.min(text.length, index + term.length + 80);
  return (start > 0 ? '...' : '') + text.substring(start, end) + (end < text.length ? '...' : '');
}
