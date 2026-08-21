import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Tabs,
  Tab,
  TextField,
  MenuItem,
  Paper
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import SortIcon from '@mui/icons-material/Sort';
import { BookCard } from '../../components/common/BookCard';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { EmptyState } from '../../components/common/EmptyState';
import { booksApi } from '../../api/booksApi';

export const BooksPage = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const categories = [
    { label: 'All Categories', value: 'All' },
    { label: 'Hadith Sciences (الحديث الشريف)', value: 'الحديث الشريف' },
    { label: 'Creed & Fiqh (العقيدة والفقه)', value: 'العقيدة والفقه' },
    { label: 'Quran Tafsir (تفسير القرآن)', value: 'تفسير القرآن' },
    { label: 'Seerah & History (السيرة والتاريخ)', value: 'السيرة والتاريخ' },
    { label: 'Ethics & Wisdom (الأخلاق والرقائق)', value: 'الأخلاق والرقائق' }
  ];

  useEffect(() => {
    fetchBooks();
  }, [selectedCategory, sortBy]);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      let data = await booksApi.getAll({
        status: 'published',
        category: selectedCategory === 'All' ? null : selectedCategory
      });

      // Sort results
      if (sortBy === 'newest') {
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      } else if (sortBy === 'chapters') {
        data.sort((a, b) => (b.chaptersCount || 0) - (a.chaptersCount || 0));
      } else if (sortBy === 'title') {
        data.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
      }

      setBooks(data);
    } catch (err) {
      console.error('Error fetching books:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredBooks = books.filter(b => 
    (b.title && b.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (b.author && b.author.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <Box sx={{ py: 6, minHeight: '80vh' }}>
      <Container maxWidth="xl">
        {/* Page Header */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h3"
            sx={{ fontWeight: 800, color: '#0F382C', mb: 1 }}
          >
            📚 All Kitabs Catalog
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Browse educational and classical Kitabs organized by science, with full text reading and audio recitations
          </Typography>
        </Box>

        {/* Filters and Controls Toolbar */}
        <Paper elevation={1} sx={{ p: 2, mb: 4, borderRadius: 3 }}>
          <Grid container spacing={2} alignItems="center">
            {/* Search filter input */}
            <Grid item xs={12} md={5}>
              <TextField
                fullWidth
                size="small"
                placeholder="Filter by Kitab name, author, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ color: '#94A3B8', mr: 1 }} />
                }}
              />
            </Grid>

            {/* Sorting selector */}
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                select
                fullWidth
                size="small"
                label="Sort By"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                InputProps={{
                  startAdornment: <SortIcon sx={{ color: '#94A3B8', mr: 1 }} />
                }}
              >
                <MenuItem value="newest">Newest Additions</MenuItem>
                <MenuItem value="chapters">Most Chapters & Topics</MenuItem>
                <MenuItem value="title">Alphabetical (A - Z)</MenuItem>
              </TextField>
            </Grid>

            {/* Total Count Badge */}
            <Grid item xs={12} sm={6} md={4} sx={{ textAlign: { sm: 'right' } }}>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#0F382C' }}>
                Showing {filteredBooks.length} Kitabs
              </Typography>
            </Grid>
          </Grid>

          {/* Category Tabs */}
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mt: 2 }}>
            <Tabs
              value={selectedCategory}
              onChange={(e, val) => setSelectedCategory(val)}
              variant="scrollable"
              scrollButtons="auto"
              textColor="primary"
              indicatorColor="primary"
            >
              {categories.map((cat) => (
                <Tab key={cat.value} label={cat.label} value={cat.value} sx={{ fontWeight: 700 }} />
              ))}
            </Tabs>
          </Box>
        </Paper>

        {/* Books Grid View */}
        {loading ? (
          <LoadingSkeleton count={6} />
        ) : filteredBooks.length === 0 ? (
          <EmptyState
            title="No Kitabs matching your filter"
            message="Try searching for another Kitab name, author, or select a different category."
            actionText="View All Kitabs"
            onAction={() => { setSelectedCategory('All'); setSearchQuery(''); }}
          />
        ) : (
          <Grid container spacing={3}>
            {filteredBooks.map((book) => (
              <Grid item xs={12} sm={6} md={4} key={book.id}>
                <BookCard book={book} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};
