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
  CardMedia,
  Divider,
  Alert,
  Tooltip
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import PublishIcon from '@mui/icons-material/Publish';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AudiotrackIcon from '@mui/icons-material/Audiotrack';
import ImageIcon from '@mui/icons-material/Image';
import { booksApi } from '../../api/booksApi';
import { useNotification } from '../../context/NotificationContext';
import { INITIAL_CATEGORIES } from '../../api/mockData';

export const BookEditPage = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const isEditing = Boolean(bookId);

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: 'الحديث الشريف',
    description: '',
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    audioUrl: '',
    audioTitle: '',
    reciter: '',
    status: 'published'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing) {
      booksApi.getById(bookId).then(data => {
        setFormData({
          title: data.title || '',
          author: data.author || '',
          category: data.category || 'الحديث الشريف',
          description: data.description || '',
          coverImage: data.coverImage || '',
          audioUrl: data.audioUrl || '',
          audioTitle: data.audioTitle || '',
          reciter: data.reciter || '',
          status: data.status || 'published'
        });
      }).catch(err => {
        showNotification('Failed to load Kitab details', 'error');
      });
    }
  }, [bookId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Convert uploaded image file to Base64 for permanent frontend local storage
  const handleImageUpload = (file) => {
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      showNotification('Image size is large. Please select an image under 3MB.', 'warning');
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setFormData(prev => ({ ...prev, coverImage: e.target.result }));
      showNotification('Cover photo attached successfully!', 'success');
    };
    reader.readAsDataURL(file);
  };

  // Convert uploaded audio file to Base64 for local storage
  const handleAudioUpload = (file) => {
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      showNotification('Audio file exceeds 8MB. Consider using an audio MP3 URL for large files.', 'warning');
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setFormData(prev => ({
        ...prev,
        audioUrl: e.target.result,
        audioTitle: prev.audioTitle || file.name.replace(/\.[^/.]+$/, '')
      }));
      showNotification('Audio recitation file attached successfully!', 'success');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (targetStatus) => {
    if (!formData.title.trim() || !formData.author.trim()) {
      showNotification('Please provide Arabic Kitab Title and Author name.', 'error');
      return;
    }

    setLoading(true);
    try {
      const dataToSave = { ...formData, status: targetStatus || formData.status };
      if (isEditing) {
        await booksApi.update(bookId, dataToSave);
        showNotification('Kitab updated successfully!', 'success');
      } else {
        await booksApi.create(dataToSave);
        showNotification('New Kitab created successfully!', 'success');
      }
      navigate('/admin/books');
    } catch (err) {
      showNotification('Error saving Kitab data.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} color="#0F382C" sx={{ mb: 0.5 }}>
            {isEditing ? 'Edit Kitab Details' : 'Add New Kitab'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage Arabic title, scholar/author, category, cover image, and audio recitation.
          </Typography>
        </Box>
        <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate('/admin/books')} sx={{ color: '#0F382C', borderColor: '#0F382C' }}>
          Back to Kitabs
        </Button>
      </Box>

      <Paper elevation={2} sx={{ p: 4, borderRadius: 4, border: '1px solid rgba(15, 56, 44, 0.1)' }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
              Enter the Kitab title, author name, and text descriptions in <strong>Arabic</strong> for proper display in the reader view.
            </Alert>

            {/* Title */}
            <TextField
              fullWidth
              label="Kitab Title (عنوان الكتاب بالعربية)"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="مثال: رياض الصالحين من كلام سيد المرسلين"
              required
              inputProps={{ dir: 'rtl' }}
              sx={{ mb: 3 }}
            />

            {/* Author & Category */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Author / Scholar (اسم المؤلف بالعربية)"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="مثال: الإمام يحيى بن شرف النووي"
                  required
                  inputProps={{ dir: 'rtl' }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  fullWidth
                  label="Educational Category (التصنيف العلمي)"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {INITIAL_CATEGORIES.map(cat => (
                    <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                  ))}
                </TextField>
              </Grid>
            </Grid>

            {/* Description */}
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Kitab Summary & Description (نبذة عن الكتاب بالعربية)"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="وصف مختصر لموضوعات الكتاب وفوايده..."
              inputProps={{ dir: 'rtl' }}
              sx={{ mb: 3 }}
            />

            <Divider sx={{ my: 3 }} />

            {/* Audio Recitation Section */}
            <Box sx={{ p: 2.5, bgcolor: '#F8FAFC', borderRadius: 3, border: '1px dashed #CBD5E1' }}>
              <Typography variant="h6" fontWeight={700} color="#0F382C" sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                <AudiotrackIcon sx={{ color: '#D4AF37' }} />
                Kitab Audio Recitation (Optional)
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                Attach an MP3 link or upload an audio recitation file so readers can listen while reading.
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Audio Track Title"
                    name="audioTitle"
                    value={formData.audioTitle}
                    onChange={handleChange}
                    placeholder="e.g. Full Audio Recitation - Riyad us-Saliheen"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Reciter / Qari Name"
                    name="reciter"
                    value={formData.reciter}
                    onChange={handleChange}
                    placeholder="e.g. Sheikh Abdul Razzaq"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Audio File Direct URL (MP3 Link)"
                    name="audioUrl"
                    value={formData.audioUrl}
                    onChange={handleChange}
                    placeholder="https://example.com/audio.mp3"
                    sx={{ mb: 1.5 }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    variant="outlined"
                    component="label"
                    startIcon={<CloudUploadIcon />}
                    size="small"
                    sx={{ color: '#0F382C', borderColor: '#0F382C' }}
                  >
                    Upload MP3 Audio File
                    <input
                      type="file"
                      hidden
                      accept="audio/*"
                      onChange={(e) => {
                        if (e.target.files[0]) handleAudioUpload(e.target.files[0]);
                      }}
                    />
                  </Button>
                  {formData.audioUrl && (
                    <Typography variant="caption" sx={{ color: 'success.main', ml: 2, fontWeight: 700 }}>
                      ✓ Audio attached
                    </Typography>
                  )}
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Cover Photo Upload Preview */}
          <Grid item xs={12} md={5}>
            <Paper variant="outlined" sx={{ p: 3, textAlign: 'center', borderRadius: 3, bgcolor: '#F8FAFC' }}>
              <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2, color: '#0F382C', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                <ImageIcon sx={{ color: '#D4AF37' }} />
                Kitab Cover Photo
              </Typography>

              <Box sx={{ width: '100%', height: 320, borderRadius: 3, overflow: 'hidden', mb: 2, border: '2px solid #E2E8F0', bgcolor: '#FFFFFF', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
                {formData.coverImage ? (
                  <CardMedia
                    component="img"
                    image={formData.coverImage}
                    alt="Kitab Cover"
                    sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography color="text.secondary">No Cover Selected</Typography>
                  </Box>
                )}
              </Box>

              <TextField
                fullWidth
                size="small"
                label="Cover Image URL"
                name="coverImage"
                value={formData.coverImage}
                onChange={handleChange}
                sx={{ mb: 2 }}
              />

              <Button
                variant="contained"
                component="label"
                fullWidth
                startIcon={<CloudUploadIcon />}
                sx={{ bgcolor: '#0F382C', py: 1, '&:hover': { bgcolor: '#0B2920' } }}
              >
                Upload Image File
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files[0]) handleImageUpload(e.target.files[0]);
                  }}
                />
              </Button>
            </Paper>
          </Grid>
        </Grid>

        {/* Action Buttons */}
        <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 4 }}>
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
            Save & Publish Kitab
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};
