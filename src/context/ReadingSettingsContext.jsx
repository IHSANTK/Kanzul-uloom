import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStoredItem, setStoredItem, KEYS } from '../utils/localStorage';

const ReadingSettingsContext = createContext();

export const ReadingSettingsProvider = ({ children }) => {
  const [fontSize, setFontSize] = useState(() => {
    return getStoredItem(KEYS.READING_SETTINGS, {})?.fontSize || 18;
  });

  const [readingMode, setReadingMode] = useState(() => {
    return getStoredItem(KEYS.READING_SETTINGS, {})?.readingMode || 'light';
  });

  const [readingHistory, setReadingHistory] = useState(() => {
    return getStoredItem(KEYS.READING_HISTORY, []);
  });

  useEffect(() => {
    setStoredItem(KEYS.READING_SETTINGS, { fontSize, readingMode });
  }, [fontSize, readingMode]);

  const changeFontSize = (delta) => {
    setFontSize(prev => Math.min(28, Math.max(14, prev + delta)));
  };

  const trackReadingHistory = (topicData) => {
    if (!topicData || !topicData.id) return;
    const historyItem = {
      topicId: topicData.id,
      topicTitle: topicData.title,
      bookId: topicData.bookId,
      bookTitle: topicData.bookTitle || '',
      chapterId: topicData.chapterId,
      visitedAt: new Date().toISOString()
    };

    setReadingHistory(prev => {
      const filtered = prev.filter(item => item.topicId !== topicData.id);
      const updated = [historyItem, ...filtered].slice(0, 10);
      setStoredItem(KEYS.READING_HISTORY, updated);
      return updated;
    });
  };

  return (
    <ReadingSettingsContext.Provider
      value={{
        fontSize,
        setFontSize,
        changeFontSize,
        readingMode,
        setReadingMode,
        readingHistory,
        trackReadingHistory
      }}
    >
      {children}
    </ReadingSettingsContext.Provider>
  );
};

export const useReadingSettings = () => useContext(ReadingSettingsContext);
