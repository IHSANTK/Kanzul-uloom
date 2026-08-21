import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  MenuItem,
  Stack,
  Grid,
  Alert
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import PublishIcon from '@mui/icons-material/Publish';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { chaptersApi } from '../../api/chaptersApi';
import { booksApi } from '../../api/booksApi';
import { useNotification } from '../../context/NotificationContext';

export const ChapterEditPage = () => {
  const { chapterId } = useParams();
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const isEditing = Boolean(chapterId);

  const [books, setBooks] = useState([]);
  const [formData, setFormData] = useState({
    bookId: '',
    title: '',
    description: '',
    order: 1,
    status: 'published'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    booksApi.getAll().then(data => {
      setBooks(data);
      if (data.length > 0 && !formData.bookId) {
        setFormData(prev => ({ ...prev, bookId: data[0].id }));
      }
    });

    if (isEditing) {
      chaptersApi.getById(chapterId).then(chap => {
        setFormData({
          bookId: chap.bookId || '',
          title: chap.title || '',
          description: chap.description || '',
          order: chap.order || 1,
          status: chap.status || 'published'
        });
      }).catch(err => {
        showNotification('Failed to load chapter data', 'error');
      });
    }
  }, [chapterId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (targetStatus) => {
    if (!formData.bookId || !formData.title.trim()) {
      showNotification('Please select a Kitab and enter the Arabic chapter title.', 'error');
      return;
    }

    setLoading(true);
    try {
      const dataToSave = { ...formData, status: targetStatus || formData.status };
      if (isEditing) {
        await chaptersApi.update(chapterId, dataToSave);
        showNotification('Chapter updated successfully!', 'success');
      } else {
        await chaptersApi.create(dataToSave);
        showNotification('Chapter created successfully!', 'success');
      }
      navigate('/admin/chapters');
    } catch (err) {
      showNotification('Error saving chapter.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} color="#0F382C" sx={{ mb: 0.5 }}>
            {isEditing ? 'Edit Chapter Details' : 'Add New Chapter'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Select parent Kitab, chapter title (in Arabic), sequence order, and summary.
          </Typography>
        </Box>
        <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate('/admin/chapters')} sx={{ color: '#0F382C', borderColor: '#0F382C' }}>
          Back to Chapters
        </Button>
      </Box>

      <Paper elevation={2} sx={{ p: 4, borderRadius: 4, border: '1px solid rgba(15, 56, 44, 0.1)', maxWidth: 800 }}>
        <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
          Enter the Chapter Title in <strong>Arabic</strong> for proper RTL display in Kitab reader views.
        </Alert>

        <TextField
          select
          fullWidth
          label="Select Parent Kitab (الكتاب التابع له)"
          name="bookId"
          value={formData.bookId}
          onChange={handleChange}
          required
          sx={{ mb: 3 }}
        >
          {books.map(b => (
            <MenuItem key={b.id} value={b.id}>{b.title}</MenuItem>
          ))}
        </TextField>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={8}>
            <TextField
              fullWidth
              label="Chapter Title (عنوان الفصل بالعربية)"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="مثال: باب الإخلاص وإحضار النية"
              required
              inputProps={{ dir: 'rtl' }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              type="number"
              label="Display Order #"
              name="order"
              value={formData.order}
              onChange={handleChange}
            />
          </Grid>
        </Grid>

        <TextField
          fullWidth
          multiline
          rows={3}
          label="Chapter Summary (شرح مختصر للفصل بالعربية)"
          name="description"
          value={formData.description}
          onChange={handleChange}
          inputProps={{ dir: 'rtl' }}
          sx={{ mb: 4 }}
        />

        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button
            variant="outlined"
            color="warning"
            startIcon={<SaveIcon />}
            disabled={loading}
            onClick={() => handleSubmit('draft')}
            sx={{ fontWeight: 700 }}
          >
            Save as Draft
          </Button>

          <Button
            variant="contained"
            color="primary"
            startIcon={<PublishIcon />}
            disabled={loading}
            onClick={() => handleSubmit('published')}
            sx={{ bgcolor: '#0F382C', fontWeight: 700, px: 3, '&:hover': { bgcolor: '#0B2920' } }}
          >
            Save & Publish Chapter
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};
