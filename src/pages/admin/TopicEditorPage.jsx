import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  MenuItem,
  Stack,
  Divider,
  Alert
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import PublishIcon from '@mui/icons-material/Publish';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { ContentBlockEditor } from '../../components/admin/ContentBlockEditor';
import { PreviewModal } from '../../components/common/PreviewModal';
import { topicsApi } from '../../api/topicsApi';
import { booksApi } from '../../api/booksApi';
import { chaptersApi } from '../../api/chaptersApi';
import { useNotification } from '../../context/NotificationContext';

export const TopicEditorPage = () => {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const isEditing = Boolean(topicId);

  const [books, setBooks] = useState([]);
  const [chapters, setChapters] = useState([]);
  const [filteredChapters, setFilteredChapters] = useState([]);

  const [formData, setFormData] = useState({
    bookId: '',
    chapterId: '',
    title: '',
    description: '',
    status: 'published',
    blocks: [
      {
        id: 'blk-init-1',
        type: 'text',
        content: '<p>اكتب مقدمة النص التعليمي هنا...</p>',
        alignment: 'rtl'
      }
    ]
  });

  const [previewOpen, setPreviewOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchInitialData();
  }, [topicId]);

  const fetchInitialData = async () => {
    try {
      const booksData = await booksApi.getAll();
      const chaptersData = await chaptersApi.getAll();
      setBooks(booksData);
      setChapters(chaptersData);

      if (isEditing) {
        const topic = await topicsApi.getById(topicId);
        setFormData({
          bookId: topic.bookId || '',
          chapterId: topic.chapterId || '',
          title: topic.title || '',
          description: topic.description || '',
          status: topic.status || 'published',
          blocks: topic.blocks || []
        });

        const sChapters = chaptersData.filter(c => c.bookId === topic.bookId);
        setFilteredChapters(sChapters);
      } else if (booksData.length > 0) {
        const firstBookId = booksData[0].id;
        const sChapters = chaptersData.filter(c => c.bookId === firstBookId);
        setFilteredChapters(sChapters);
        setFormData(prev => ({
          ...prev,
          bookId: firstBookId,
          chapterId: sChapters.length > 0 ? sChapters[0].id : ''
        }));
      }
    } catch (err) {
      showNotification('Failed to load required topic data', 'error');
    }
  };

  const handleBookChange = (e) => {
    const selectedBId = e.target.value;
    const sChapters = chapters.filter(c => c.bookId === selectedBId);
    setFilteredChapters(sChapters);
    setFormData({
      ...formData,
      bookId: selectedBId,
      chapterId: sChapters.length > 0 ? sChapters[0].id : ''
    });
  };

  const handleSave = async (targetStatus) => {
    if (!formData.bookId || !formData.chapterId || !formData.title.trim()) {
      showNotification('Please select a Kitab, chapter, and enter topic title.', 'error');
      return;
    }

    setLoading(true);
    try {
      const dataToSave = { ...formData, status: targetStatus || formData.status };
      if (isEditing) {
        await topicsApi.update(topicId, dataToSave);
        showNotification('Topic and blocks updated successfully!', 'success');
      } else {
        await topicsApi.create(dataToSave);
        showNotification('Topic created and published successfully!', 'success');
      }
      navigate('/admin/topics');
    } catch (err) {
      showNotification('Error saving topic data.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      {/* Page Header Bar */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} color="#0F382C" sx={{ mb: 0.5 }}>
            {isEditing ? 'Edit Topic & Content Blocks' : 'Create Topic (Multi-Block Builder)'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Select hierarchy (Kitab → Chapter → Topic) and compose formatted text, images, and audio blocks.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1.5}>
          <Button
            variant="outlined"
            color="info"
            startIcon={<VisibilityIcon />}
            onClick={() => setPreviewOpen(true)}
            sx={{ fontWeight: 600 }}
          >
            Live Reader Preview
          </Button>

          <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate('/admin/topics')} sx={{ color: '#0F382C', borderColor: '#0F382C' }}>
            Cancel & Back
          </Button>
        </Stack>
      </Box>

      {/* Main Topic Form */}
      <Paper elevation={2} sx={{ p: 4, borderRadius: 4, border: '1px solid rgba(15, 56, 44, 0.1)', mb: 4 }}>
        <Typography variant="h6" color="#0F382C" fontWeight={800} sx={{ mb: 2 }}>
          📌 Topic Hierarchy & Meta
        </Typography>

        <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
          Topic title and description should be entered in <strong>Arabic</strong> for proper display in reader mode.
        </Alert>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6}>
            <TextField
              select
              fullWidth
              label="Select Parent Kitab"
              value={formData.bookId}
              onChange={handleBookChange}
              required
            >
              {books.map(b => (
                <MenuItem key={b.id} value={b.id}>{b.title}</MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              select
              fullWidth
              label="Select Parent Chapter"
              name="chapterId"
              value={formData.chapterId}
              onChange={(e) => setFormData({ ...formData, chapterId: e.target.value })}
              required
            >
              {filteredChapters.map(c => (
                <MenuItem key={c.id} value={c.id}>{c.title}</MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>

        <TextField
          fullWidth
          label="Topic Title (عنوان الموضوع بالعربية)"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="مثال: حديث: إنما الأعمال بالنيات"
          required
          inputProps={{ dir: 'rtl' }}
          sx={{ mb: 3 }}
        />

        <TextField
          fullWidth
          multiline
          rows={2}
          label="Topic Summary / Brief Description (وصف مختصر بالعربية)"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          inputProps={{ dir: 'rtl' }}
          sx={{ mb: 4 }}
        />

        <Divider sx={{ my: 4 }} />

        {/* Dynamic Multi-Block Content Editor */}
        <ContentBlockEditor
          blocks={formData.blocks}
          onChange={(updatedBlocks) => setFormData({ ...formData, blocks: updatedBlocks })}
        />

        <Divider sx={{ my: 4 }} />

        {/* Save Triggers */}
        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button
            variant="outlined"
            color="warning"
            startIcon={<SaveIcon />}
            disabled={loading}
            onClick={() => handleSave('draft')}
            sx={{ fontWeight: 700 }}
          >
            Save as Draft
          </Button>

          <Button
            variant="contained"
            color="primary"
            startIcon={<PublishIcon />}
            disabled={loading}
            onClick={() => handleSave('published')}
            sx={{ bgcolor: '#0F382C', fontWeight: 700, px: 3, '&:hover': { bgcolor: '#0B2920' } }}
          >
            Save & Publish Topic
          </Button>
        </Stack>
      </Paper>

      {/* Live Preview Modal Component */}
      <PreviewModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        topicTitle={formData.title}
        topicDescription={formData.description}
        blocks={formData.blocks}
      />
    </Box>
  );
};
