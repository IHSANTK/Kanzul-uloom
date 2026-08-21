import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Chip,
  Button,
  Stack,
  MenuItem,
  TextField
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ArticleIcon from '@mui/icons-material/Article';
import ImageIcon from '@mui/icons-material/Image';
import AudioFileIcon from '@mui/icons-material/AudioFile';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import TopicIcon from '@mui/icons-material/Topic';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { SearchBar } from '../../components/common/SearchBar';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { EmptyState } from '../../components/common/EmptyState';
import { searchApi } from '../../api/searchApi';

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const navigate = useNavigate();

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedType, setSelectedType] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const contentTypes = [
    { label: 'All Content Types', value: 'All' },
    { label: 'Kitabs', value: 'book' },
    { label: 'Topics & Lessons', value: 'topic' },
    { label: 'Text Blocks', value: 'text' },
    { label: 'Images & Illustrations', value: 'image' },
    { label: 'Audio Tracks', value: 'audio' },
  ];

  const categories = ['All', 'الحديث الشريف', 'العقيدة والفقه', 'تفسير القرآن', 'السيرة والتاريخ', 'الأخلاق والرقائق'];

  useEffect(() => {
    if (queryParam) {
      performSearch();
    } else {
      setResults([]);
    }
  }, [queryParam, selectedType, selectedCategory]);

  const performSearch = async () => {
    setLoading(true);
    try {
      const data = await searchApi.search(queryParam, {
        type: selectedType === 'All' ? 'الكل' : selectedType,
        category: selectedCategory === 'All' ? 'الكل' : selectedCategory
      });
      setResults(data);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleResultClick = (res) => {
    if (res.type === 'book') {
      navigate(`/books/${res.bookId}`);
    } else if (res.topicId) {
      navigate(`/topics/${res.topicId}`);
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'book': return <MenuBookIcon sx={{ color: '#0F382C' }} />;
      case 'topic': return <TopicIcon sx={{ color: '#D4AF37' }} />;
      case 'text': return <ArticleIcon sx={{ color: '#0F382C' }} />;
      case 'image': return <ImageIcon sx={{ color: '#D4AF37' }} />;
      case 'audio': return <AudioFileIcon sx={{ color: '#1E40AF' }} />;
      default: return <SearchIcon />;
    }
  };

  return (
    <Box sx={{ py: 6, minHeight: '80vh' }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography
            variant="h3"
            sx={{ fontWeight: 800, color: '#0F382C', mb: 1 }}
          >
            🔍 Global Full-Text Search Engine
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Search across all Kitabs, chapters, topics, text blocks, image captions, and audio recitations
          </Typography>
        </Box>

        {/* Search Bar Container */}
        <Box sx={{ maxWidth: 840, mx: 'auto', mb: 5 }}>
          <SearchBar size="large" />
        </Box>

        {/* Filters Toolbar */}
        {queryParam && (
          <Paper elevation={1} sx={{ p: 2, mb: 4, borderRadius: 3 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Filter by Content Type"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  {contentTypes.map((t) => (
                    <MenuItem key={t.value} value={t.value}>{t.label}</MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Filter by Category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map((c) => (
                    <MenuItem key={c} value={c}>{c === 'All' ? 'All Categories' : c}</MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} md={4} sx={{ textAlign: { md: 'right' } }}>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#0F382C' }}>
                  Results for "{queryParam}": {results.length} items
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        )}

        {/* Search Results List */}
        {!queryParam ? (
          <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 4, bgcolor: 'rgba(15, 56, 44, 0.02)' }}>
            <SearchIcon sx={{ fontSize: 60, color: '#D4AF37', mb: 2 }} />
            <Typography variant="h5" sx={{ color: '#0F382C', fontWeight: 800, mb: 1 }}>
              Enter your search term above to begin global search
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Search examples: "العلم", "النية", "رياض الصالحين", "تفسير"
            </Typography>
          </Paper>
        ) : loading ? (
          <LoadingSkeleton count={4} />
        ) : results.length === 0 ? (
          <EmptyState
            title={`No results matching "${queryParam}"`}
            message="Check your search spelling or try searching with broader keywords."
          />
        ) : (
          <Stack spacing={2.5}>
            {results.map((res) => (
              <Paper
                key={res.id}
                elevation={2}
                onClick={() => handleResultClick(res)}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  cursor: 'pointer',
                  borderLeft: `6px solid ${res.type === 'image' ? '#D4AF37' : res.type === 'audio' ? '#1E40AF' : '#0F382C'}`,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    transform: 'translateX(6px)',
                    boxShadow: '0 8px 25px rgba(15, 56, 44, 0.12)'
                  }
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1, flexWrap: 'wrap', gap: 1 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    {getTypeIcon(res.type)}
                    <Chip
                      label={res.type?.toUpperCase() || 'CONTENT'}
                      size="small"
                      sx={{
                        fontWeight: 700,
                        bgcolor: 'rgba(15, 56, 44, 0.08)',
                        color: '#0F382C'
                      }}
                    />
                    {res.category && (
                      <Chip label={res.category} size="small" variant="outlined" />
                    )}
                  </Stack>

                  <Typography variant="caption" sx={{ color: '#D4AF37', fontWeight: 700, dir: 'rtl' }}>
                    📚 {res.bookName} {res.chapterName ? `← 📖 ${res.chapterName}` : ''}
                  </Typography>
                </Box>

                <Typography
                  variant="h5"
                  sx={{ fontFamily: '"Amiri", serif', fontWeight: 700, color: '#0F382C', mb: 1, dir: 'rtl', textAlign: 'right' }}
                >
                  {res.topicName || res.title}
                </Typography>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    lineHeight: 1.7,
                    mb: 2,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    dir: 'rtl',
                    textAlign: 'right'
                  }}
                >
                  {res.matchedText}
                </Typography>

                <Button
                  size="small"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ color: '#0F382C', fontWeight: 700, p: 0 }}
                >
                  Open Topic & Matched Lesson Block
                </Button>
              </Paper>
            ))}
          </Stack>
        )}
      </Container>
    </Box>
  );
};
