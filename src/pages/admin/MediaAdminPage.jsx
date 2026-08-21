import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Tabs,
  Tab,
  Card,
  CardMedia,
  CardContent,
  Chip
} from '@mui/material';
import ImageIcon from '@mui/icons-material/Image';
import AudioFileIcon from '@mui/icons-material/AudioFile';
import { MediaUploader } from '../../components/admin/MediaUploader';
import { AudioPlayerBlock } from '../../components/reading/AudioPlayerBlock';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { mediaApi } from '../../api/mediaApi';
import { useNotification } from '../../context/NotificationContext';

export const MediaAdminPage = () => {
  const { showNotification } = useNotification();
  const [tab, setTab] = useState(0);
  const [mediaData, setMediaData] = useState({ images: [], audioFiles: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    setLoading(true);
    try {
      const data = await mediaApi.getAll();
      setMediaData(data);
    } catch (err) {
      showNotification('Failed to load media library', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadComplete = async (file) => {
    try {
      showNotification('Processing file upload...', 'info');
      const uploaded = await mediaApi.uploadFile(file, tab === 0 ? 'image' : 'audio');
      showNotification('File uploaded successfully to media library!', 'success');
      fetchMedia();
    } catch (err) {
      showNotification('File upload failed', 'error');
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={800} color="#0F382C" sx={{ mb: 0.5 }}>
          Media & Audio Tracks Library
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage manuscript illustrations, topic images, and educational audio recitations across all Kitabs.
        </Typography>
      </Box>

      {/* Tabs */}
      <Paper elevation={1} sx={{ mb: 4, borderRadius: 3 }}>
        <Tabs
          value={tab}
          onChange={(e, val) => setTab(val)}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
        >
          <Tab icon={<ImageIcon />} label={`Images Gallery (${mediaData.images.length})`} sx={{ fontWeight: 700 }} />
          <Tab icon={<AudioFileIcon />} label={`Audio Tracks (${mediaData.audioFiles.length})`} sx={{ fontWeight: 700 }} />
        </Tabs>
      </Paper>

      {/* Media Drag & Drop Uploader */}
      <Box sx={{ mb: 5 }}>
        <MediaUploader type={tab === 0 ? 'image' : 'audio'} onUploadComplete={handleUploadComplete} />
      </Box>

      {/* Media Grid Display */}
      {loading ? (
        <LoadingSkeleton count={4} />
      ) : tab === 0 ? (
        <Grid container spacing={3}>
          {mediaData.images.map((img) => (
            <Grid item xs={12} sm={6} md={4} key={img.id}>
              <Card sx={{ borderRadius: 3, height: '100%', border: '1px solid #E2E8F0' }}>
                <CardMedia component="img" height="200" image={img.url} alt={img.caption} />
                <CardContent>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0F382C', mb: 0.5, dir: 'rtl', textAlign: 'right' }}>
                    📌 {img.caption || 'Illustration Image'}
                  </Typography>
                  {img.topicTitle && (
                    <Chip label={`Topic: ${img.topicTitle}`} size="small" variant="outlined" sx={{ fontWeight: 600 }} />
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Grid container spacing={3}>
          {mediaData.audioFiles.map((aud) => (
            <Grid item xs={12} sm={6} key={aud.id}>
              <AudioPlayerBlock audioUrl={aud.url} title={aud.title} reciter={aud.reciter || 'Educational Recitation'} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};
