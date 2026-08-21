import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container } from '@mui/material';
import { ReadingLayout } from '../../components/reading/ReadingLayout';
import { ContentRenderer } from '../../components/reading/ContentRenderer';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { ErrorState } from '../../components/common/ErrorState';
import { topicsApi } from '../../api/topicsApi';
import { booksApi } from '../../api/booksApi';
import { chaptersApi } from '../../api/chaptersApi';
import { useReadingSettings } from '../../context/ReadingSettingsContext';
import { useAuth } from '../../context/AuthContext';

export const TopicReadingPage = () => {
  const { topicId } = useParams();
  const { fontSize, trackReadingHistory } = useReadingSettings();
  const { isAdmin } = useAuth();

  const [topic, setTopic] = useState(null);
  const [book, setBook] = useState(null);
  const [chapter, setChapter] = useState(null);
  const [prevTopic, setPrevTopic] = useState(null);
  const [nextTopic, setNextTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTopicDetails();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [topicId]);

  const fetchTopicDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const topicData = await topicsApi.getById(topicId);
      const bookData = await booksApi.getById(topicData.bookId);
      const chapterData = await chaptersApi.getById(topicData.chapterId);

      // Strict Published Enforcement: Draft topics and topics inside draft Kitabs are hidden from public readers
      if ((topicData.status !== 'published' || bookData.status !== 'published' || chapterData.status !== 'published') && !isAdmin) {
        throw new Error('This Kitab topic is currently an unpublished draft and cannot be viewed by readers.');
      }

      // Fetch adjacent published topics in the same chapter for prev/next navigation
      const siblingTopics = await topicsApi.getByChapterId(topicData.chapterId, { status: 'published' });
      const currentIndex = siblingTopics.findIndex(t => t.id === topicId);

      setPrevTopic(currentIndex > 0 ? siblingTopics[currentIndex - 1] : null);
      setNextTopic(currentIndex < siblingTopics.length - 1 ? siblingTopics[currentIndex + 1] : null);

      setTopic(topicData);
      setBook(bookData);
      setChapter(chapterData);

      // Track user reading history ONLY if topic & book are published
      if (topicData.status === 'published' && bookData.status === 'published') {
        trackReadingHistory({
          id: topicData.id,
          topicId: topicData.id,
          topicTitle: topicData.title,
          bookId: bookData.id,
          bookTitle: bookData.title,
          chapterId: chapterData.id
        });
      }
    } catch (err) {
      setError(err.message || 'Failed to load topic details.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <LoadingSkeleton type="reading" />
      </Container>
    );
  }

  if (error || !topic) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <ErrorState message={error} onRetry={fetchTopicDetails} />
      </Container>
    );
  }

  return (
    <ReadingLayout
      topic={topic}
      book={book}
      chapter={chapter}
      prevTopic={prevTopic}
      nextTopic={nextTopic}
    >
      <ContentRenderer blocks={topic.blocks} fontSize={fontSize} />
    </ReadingLayout>
  );
};
