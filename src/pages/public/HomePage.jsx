import React, { useState, useEffect } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Paper,
  Stack
} from '@mui/material';
import HistoryIcon from '@mui/icons-material/History';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import { SearchBar } from '../../components/common/SearchBar';
import { BookCard } from '../../components/common/BookCard';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { booksApi } from '../../api/booksApi';
import { topicsApi } from '../../api/topicsApi';
import { useReadingSettings } from '../../context/ReadingSettingsContext';
import { useAuth } from '../../context/AuthContext';

export const HomePage = () => {
  const navigate = useNavigate();
  const { readingHistory } = useReadingSettings();
  const { isAdmin } = useAuth();

  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [recentTopics, setRecentTopics] = useState([]);
  const [publishedHistory, setPublishedHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const books = await booksApi.getAll({ status: 'published' });
        const topics = await topicsApi.getAll({ status: 'published' });

        setFeaturedBooks(books.slice(0, 6));
        setRecentTopics(topics.slice(0, 4));

        // Filter reading history to ONLY show published items
        const pubBookIds = new Set(books.map(b => b.id));
        const pubTopicIds = new Set(topics.map(t => t.id));
        const validHistory = readingHistory.filter(
          item => pubBookIds.has(item.bookId) && pubTopicIds.has(item.topicId || item.id)
        );
        setPublishedHistory(validHistory);
      } catch (err) {
        console.error('Error fetching homepage data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [readingHistory]);

  const categories = [
    { title: 'Hadith Sciences', arTag: 'الحديث الشريف', icon: '📚', color: '#0F382C' },
    { title: 'Quran Tafsir', arTag: 'تفسير القرآن', icon: '📖', color: '#D4AF37' },
    { title: 'Creed & Fiqh', arTag: 'العقيدة والفقه', icon: '⚖️', color: '#1E40AF' },
    { title: 'Seerah & History', arTag: 'السيرة والتاريخ', icon: '🕌', color: '#B45309' },
    { title: 'Ethics & Wisdom', arTag: 'الأخلاق والرقائق', icon: '💎', color: '#15803D' },
    { title: 'Arabic Language', arTag: 'اللغة العربية', icon: '✒️', color: '#6B21A8' },
  ];

  return (
    <Box>
      {/* Light Luxury Hero Section */}
      <Paper
        elevation={0}
        sx={{
          background: 'linear-gradient(135deg, #FFFFFF 0%, #FAF6EE 50%, #F5EFE0 100%)',
          color: '#0F382C',
          pt: { xs: 7, md: 9 },
          pb: { xs: 9, md: 11 },
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '0 0 36px 36px',
          boxShadow: '0 10px 40px rgba(15, 56, 44, 0.06)',
          borderBottom: '2px solid rgba(212, 175, 55, 0.3)'
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          <Typography
            variant="h1"
            component="h1"
            gutterBottom
            sx={{
              fontFamily: '"Outfit", sans-serif',
              fontSize: { xs: '2.8rem', sm: '4.2rem', md: '5.2rem' },
              fontWeight: 800,
              color: '#0F382C',
              lineHeight: 1.15,
              mb: 1.5,
              letterSpacing: '-0.5px'
            }}
          >
            KANZ AL-ULŪM
          </Typography>

          <Typography
            variant="h5"
            sx={{
              fontFamily: '"Outfit", sans-serif',
              fontWeight: 600,
              color: '#475569',
              maxWidth: 780,
              mx: 'auto',
              mb: 5,
              fontSize: { xs: '1.15rem', sm: '1.4rem' },
              lineHeight: 1.6
            }}
          >
            Discover, Read, and Listen to Classical Educational Kitabs with Full Audio Recitations & Search
          </Typography>

          {/* Hero Global Search Bar */}
          <Box sx={{ maxWidth: 820, mx: 'auto', filter: 'drop-shadow(0 10px 25px rgba(15, 56, 44, 0.08))' }}>
            <SearchBar size="large" placeholder="Search by Kitab title, scholar, topic, or keyword..." />
          </Box>
        </Container>
      </Paper>

      {/* Continue Reading User History Bar (Guaranteed Published Items Only) */}
      {publishedHistory.length > 0 && (
        <Container maxWidth="xl" sx={{ mt: -4, position: 'relative', zIndex: 10 }}>
          <Paper
            elevation={4}
            sx={{
              p: 3,
              borderRadius: 4,
              border: '2px solid #D4AF37',
              background: 'linear-gradient(135deg, #FFFFFF 0%, #FAF8F5 100%)',
              boxShadow: '0 12px 35px rgba(15, 56, 44, 0.08)'
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2 }}>
              <HistoryIcon sx={{ color: '#D4AF37', fontSize: 28 }} />
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#0F382C' }}>
                Continue Reading (Recent History)
              </Typography>
            </Stack>
            <Grid container spacing={2}>
              {publishedHistory.slice(0, 3).map((item) => (
                <Grid item xs={12} sm={4} key={item.topicId || item.id}>
                  <Paper
                    variant="outlined"
                    onClick={() => navigate(`/topics/${item.topicId || item.id}`)}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        transform: 'translateY(-3px)',
                        borderColor: '#D4AF37',
                        bgcolor: 'rgba(212, 175, 55, 0.08)',
                        boxShadow: '0 6px 20px rgba(212, 175, 55, 0.15)'
                      }
                    }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 800, color: '#0F382C', mb: 0.5, textAlign: 'left' }}>
                      📌 {item.topicTitle || item.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block" sx={{ textAlign: 'left' }}>
                      📚 {item.bookTitle || 'Kitab'}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Container>
      )}

      {/* Educational Categories Section (100% Dead-Centered Flexbox Layout for Mobile, Tablet & Desktop) */}
      <Container maxWidth="xl" sx={{ py: 9 }}>
        <Box sx={{ textAlign: 'center', mx: 'auto', mb: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: '#0F382C', mb: 1.5, textAlign: 'center' }}>
            Educational Categories
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640, mx: 'auto', fontSize: '1.05rem', textAlign: 'center' }}>
            Explore Kitabs categorized across classical Islamic sciences and educational disciplines
          </Typography>
        </Box>

        {/* Flexbox Layout guarantees centering on ALL screens */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'stretch',
            gap: 3,
            maxWidth: 1240,
            mx: 'auto'
          }}
        >
          {categories.map((cat, idx) => (
            <Paper
              key={idx}
              elevation={2}
              onClick={() => navigate(`/books?category=${encodeURIComponent(cat.arTag)}`)}
              sx={{
                flex: { xs: '1 1 calc(45% - 12px)', sm: '1 1 180px', md: '1 1 170px' },
                maxWidth: { xs: 'calc(50% - 12px)', sm: 220, md: 190 },
                minWidth: 140,
                p: 3,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                mx: 'auto',
                borderRadius: 4,
                cursor: 'pointer',
                border: '1px solid rgba(15, 56, 44, 0.08)',
                background: '#FFFFFF',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  bgcolor: cat.color
                },
                '&:hover': {
                  transform: 'translateY(-8px) scale(1.03)',
                  borderColor: '#D4AF37',
                  boxShadow: '0 14px 35px rgba(15, 56, 44, 0.15)'
                }
              }}
            >
              <Typography variant="h2" sx={{ mb: 1.5, textAlign: 'center', width: '100%' }}>{cat.icon}</Typography>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#0F382C', fontSize: '1rem', textAlign: 'center', width: '100%' }}>
                {cat.title}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>

      {/* Featured Published Books Section */}
      <Container maxWidth="xl" sx={{ pb: 9 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#0F382C' }}>
              📚 Published Kitabs & Works
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Collection of published educational Kitabs added by platform Admin
            </Typography>
          </Box>
          <Button
            component={RouterLink}
            to="/books"
            endIcon={<ArrowForwardIcon />}
            variant="contained"
            sx={{ bgcolor: '#0F382C', fontWeight: 800, px: 3, py: 1, '&:hover': { bgcolor: '#0B2920' } }}
          >
            Browse Catalog
          </Button>
        </Box>

        {loading ? (
          <LoadingSkeleton count={3} />
        ) : featuredBooks.length === 0 ? (
          <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 4, bgcolor: '#FFFFFF', border: '2px dashed rgba(15, 56, 44, 0.2)', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
            <AutoStoriesIcon sx={{ fontSize: 56, color: '#D4AF37', mb: 2 }} />
            <Typography variant="h4" fontWeight={800} color="#0F382C" sx={{ mb: 1 }}>
              No Published Kitabs Available
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: 640, mx: 'auto' }}>
              All drafted Kitabs remain strictly hidden until published by the Admin. Log in as Admin to publish your Kitabs!
            </Typography>
            {isAdmin ? (
              <Button
                variant="contained"
                startIcon={<AddCircleIcon />}
                onClick={() => navigate('/admin/books/new')}
                sx={{ bgcolor: '#0F382C', fontWeight: 800, px: 3.5, py: 1.2 }}
              >
                Add or Publish Kitab Now
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={() => navigate('/admin/login')}
                sx={{ bgcolor: '#0F382C', fontWeight: 800, px: 3.5, py: 1.2 }}
              >
                Sign In as Admin
              </Button>
            )}
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {featuredBooks.map((book) => (
              <Grid item xs={12} sm={6} md={4} key={book.id}>
                <BookCard book={book} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>

      {/* Recently Added Published Topics */}
      {recentTopics.length > 0 && (
        <Box sx={{ bgcolor: '#FAF8F5', py: 9, borderTop: '1px solid rgba(15, 56, 44, 0.08)' }}>
          <Container maxWidth="xl">
            <Box sx={{ mb: 5 }}>
              <Typography variant="h3" sx={{ fontWeight: 800, color: '#0F382C' }}>
                📌 Recently Added Topics & Lessons
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Quick access to newly published topics with text explanations and audio recordings
              </Typography>
            </Box>

            <Grid container spacing={3}>
              {recentTopics.map((topic) => (
                <Grid item xs={12} sm={6} key={topic.id}>
                  <Paper
                    elevation={2}
                    onClick={() => navigate(`/topics/${topic.id}`)}
                    sx={{
                      p: 3.5,
                      borderRadius: 4,
                      cursor: 'pointer',
                      borderLeft: '6px solid #D4AF37',
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        transform: 'translateX(8px)',
                        boxShadow: '0 12px 30px rgba(15, 56, 44, 0.12)'
                      }
                    }}
                  >
                    <Typography variant="h5" sx={{ fontFamily: '"Amiri", serif', fontWeight: 700, color: '#0F382C', mb: 1, textAlign: 'left' }}>
                      {topic.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, textAlign: 'left', lineHeight: 1.7 }}>
                      {topic.description}
                    </Typography>
                    <Button size="small" endIcon={<ArrowForwardIcon />} sx={{ color: '#0F382C', fontWeight: 800, p: 0 }}>
                      Read Full Topic Lesson
                    </Button>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
      )}
    </Box>
  );
};
