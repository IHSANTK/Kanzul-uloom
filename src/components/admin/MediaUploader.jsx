import React, { useState } from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ImageIcon from '@mui/icons-material/Image';
import AudioFileIcon from '@mui/icons-material/AudioFile';

export const MediaUploader = ({ type = 'image', onUploadComplete }) => {
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onUploadComplete(e.dataTransfer.files[0]);
    }
  };

  return (
    <Paper
      elevation={0}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      sx={{
        p: 4,
        textAlign: 'center',
        borderRadius: 3,
        border: `2px dashed ${dragOver ? '#D4AF37' : 'rgba(15, 56, 44, 0.25)'}`,
        bgcolor: dragOver ? 'rgba(212, 175, 55, 0.08)' : 'rgba(15, 56, 44, 0.02)',
        transition: 'all 0.25s ease'
      }}
    >
      <Box
        sx={{
          width: 60,
          height: 60,
          borderRadius: '50%',
          bgcolor: type === 'image' ? 'rgba(212, 175, 55, 0.2)' : 'rgba(30, 64, 175, 0.15)',
          color: type === 'image' ? '#0F382C' : '#1E40AF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mx: 'auto',
          mb: 2
        }}
      >
        {type === 'image' ? <ImageIcon sx={{ fontSize: 32 }} /> : <AudioFileIcon sx={{ fontSize: 32 }} />}
      </Box>

      <Typography variant="h6" sx={{ fontWeight: 800, color: '#0F382C', mb: 0.5 }}>
        {type === 'image' ? 'Upload New Image Illustration' : 'Upload Audio Recitation Track'}
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Drag and drop your file here or click to browse computer files
      </Typography>

      <Button
        variant="contained"
        component="label"
        color="primary"
        startIcon={<CloudUploadIcon />}
        sx={{ bgcolor: '#0F382C', fontWeight: 700, px: 3, '&:hover': { bgcolor: '#0B2920' } }}
      >
        Browse Local Files
        <input
          type="file"
          hidden
          accept={type === 'image' ? 'image/*' : 'audio/*'}
          onChange={(e) => {
            if (e.target.files[0]) onUploadComplete(e.target.files[0]);
          }}
        />
      </Button>
    </Paper>
  );
};
