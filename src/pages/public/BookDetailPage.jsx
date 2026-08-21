import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Chip,
  Button,
  Breadcrumbs,
  Link,
  Stack,
  Divider
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import TopicIcon from '@mui/icons-material/Topic';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import AudiotrackIcon from '@mui/icons-material/Audiotrack';
import { ChapterAccordion } from '../../components/common/ChapterAccordion';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { ErrorState } from '../../components/common/ErrorState';
import { AudioPlayerBlock } from '../../components/reading/AudioPlayerBlock';
import { booksApi } from '../../api/booksApi';
import { chaptersApi } from '../../api/chaptersApi';
import { topicsApi } from '../../api/topicsApi';
import { useAuth } from '../../context/AuthContext';

export const BookDetailPage = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  const [book, setBook] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [topicsMap, setTopicsMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBookData();
  }, [bookId]);

  const fetchBookData = async () => {
    setLoading(true);
    setError(null);
    try {
      const bookData = await booksApi.getById(bookId);

      // Block access if book is draft and user is not admin
      if (bookData.status !== 'published' && !isAdmin) {
        throw new Error('This Kitab is currently an unpublished draft and cannot be viewed by readers.');
      }

      const chaptersData = await chaptersApi.getByBookId(bookId, { status: 'published' });
      const topicsData = await topicsApi.getAll({ bookId, status: 'published' });

      // Group topics by chapterId
      const map = {};
      topicsData.forEach(t => {
        if (!map[t.chapterId]) map[t.chapterId] = [];
        map[t.chapterId].push(t);
      });

      setBook(bookData);
      setChapters(chaptersData);
      setTopicsMap(map);
    } catch (err) {
      setError(err.message || 'Failed to load Kitab details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 6 }}>
        <LoadingSkeleton type="reading" />
      </Container>
    );
  }

  if (error || !book) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <ErrorState message={error} onRetry={fetchBookData} />
      </Container>
    );
  }

  return (
    <Box sx={{ py: 5 }}>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Box sx={{ mb: 3 }}>
          <Breadcrumbs separator={<NavigateNextIcon fontSize="small" sx={{ color: '#D4AF37' }} />}>
            <Link component={RouterLink} to="/" color="inherit" underline="hover">Home</Link>
            <Link component={RouterLink} to="/books" color="inherit" underline="hover">All Kitabs</Link>
            <Typography color="primary.main" sx={{ fontWeight: 700, dir: 'rtl' }}>{book.title}</Typography>
          </Breadcrumbs>
        </Box>

        {/* Book Header Overview Card */}
        <Paper
          elevation={2}
          sx={{
            p: { xs: 3, md: 4 },
            mb: 4,
            borderRadius: 4,
            border: '1px solid rgba(15, 56, 44, 0.12)',
            background: 'linear-gradient(135deg, #FFFFFF 0%, #FAF8F5 100%)'
          }}
        >
          <Grid container spacing={4} alignItems="center">
            {/* Book Cover Image */}
            <Grid item xs={12} md={3.5}>
              <Box
                sx={{
                  borderRadius: 3,
                  overflow: 'hidden',
                  boxShadow: '0 12px 30px rgba(15, 56, 44, 0.2)',
                  border: '2px solid #D4AF37',
                  height: 340
                }}
              >
                <img
                  src={book.coverImage}
                  alt={book.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>
            </Grid>

            {/* Book Info */}
            <Grid item xs={12} md={8.5}>
              <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
                <Chip
                  label={book.category || 'General'}
                  size="small"
                  sx={{ bgcolor: '#0F382C', color: '#FFFFFF', fontWeight: 700 }}
                />
                {book.audioUrl && (
                  <Chip
                    icon={<AudiotrackIcon sx={{ color: '#0F382C !important', fontSize: '14px' }} />}
                    label="Audio Recitation"
                    size="small"
                    sx={{ bgcolor: '#D4AF37', color: '#0F382C', fontWeight: 700 }}
                  />
                )}
              </Stack>

              <Typography
                variant="h2"
                component="h1"
                gutterBottom
                sx={{ fontFamily: '"Amiri", serif', fontWeight: 700, color: '#0F382C', lineHeight: 1.25, dir: 'rtl', textAlign: 'right' }}
              >
                {book.title}
              </Typography>

              <Stack direction="row" spacing={1} alignItems="center" justify-content="flex-end" sx={{ color: '#D4AF37', mb: 2, dir: 'rtl' }}>
                <PersonIcon />
                <Typography variant="h6" sx={{ color: '#4B5563', fontWeight: 600 }}>
                  المؤلف: {book.author}
                </Typography>
              </Stack>

              <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.8, fontSize: '1.05rem', dir: 'rtl', textAlign: 'right' }}>
                {book.description}
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Stack direction="row" spacing={3} alignItems="center">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <MenuBookIcon sx={{ color: '#D4AF37' }} />
                  <Typography variant="body1" sx={{ fontWeight: 700, color: '#0F382C' }}>
                    {chapters.length} Chapters
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TopicIcon sx={{ color: '#D4AF37' }} />
                  <Typography variant="body1" sx={{ fontWeight: 700, color: '#0F382C' }}>
                    {Object.values(topicsMap).reduce((acc, arr) => acc + arr.length, 0)} Topics
                  </Typography>
                </Box>
              </Stack>
            </Grid>
          </Grid>
        </Paper>

        {/* Audio Player Section if Audio is Available */}
        {book.audioUrl && (
          <Box sx={{ mb: 5 }}>
            <AudioPlayerBlock
              audioUrl={book.audioUrl}
              title={book.audioTitle || `Audio Recitation: ${book.title}`}
              reciter={book.reciter || book.author}
            />
          </Box>
        )}

        {/* Chapters & Topics Tree List */}
        <Box sx={{ mb: 6 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 800, color: '#0F382C', mb: 3 }}
          >
            📖 Kitab Chapters & Topics
          </Typography>

          {chapters.length === 0 ? (
            <Paper sx={{ p: 4, textAlign: 'center', color: '#94A3B8', borderRadius: 3 }}>
              No published chapters available in this Kitab yet.
            </Paper>
          ) : (
            chapters.map((chap, idx) => (
              <ChapterAccordion
                key={chap.id}
                chapter={chap}
                topics={topicsMap[chap.id] || []}
                defaultExpanded={idx === 0}
              />
            ))
          )}
        </Box>
      </Container>
    </Box>
  );
};
