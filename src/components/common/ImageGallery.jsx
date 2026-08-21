import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  IconButton,
  Box,
  Typography
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ZoomInIcon from '@mui/icons-material/ZoomIn';

export const ImageGallery = ({ url, caption, altText }) => {
  const [openLightbox, setOpenLightbox] = useState(false);

  return (
    <Box className="reading-image-block">
      <Box
        onClick={() => setOpenLightbox(true)}
        sx={{
          position: 'relative',
          display: 'inline-block',
          cursor: 'pointer',
          borderRadius: 3,
          overflow: 'hidden',
          '&:hover .zoom-overlay': {
            opacity: 1
          }
        }}
      >
        <img src={url} alt={altText || caption || 'صورة تعليمية'} />
        <Box
          className="zoom-overlay"
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            bgcolor: 'rgba(15, 56, 44, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            opacity: 0,
            transition: 'opacity 0.25s ease'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(0,0,0,0.6)', px: 2, py: 1, borderRadius: 2 }}>
            <ZoomInIcon />
            <Typography variant="body2" sx={{ fontWeight: 600 }}>تكبير الصورة</Typography>
          </Box>
        </Box>
      </Box>

      {caption && (
        <Typography variant="caption" display="block" className="image-caption">
          📌 {caption}
        </Typography>
      )}

      {/* Lightbox Dialog */}
      <Dialog
        open={openLightbox}
        onClose={() => setOpenLightbox(false)}
        maxWidth="lg"
        PaperProps={{
          sx: {
            bgcolor: 'transparent',
            boxShadow: 'none',
            overflow: 'hidden'
          }
        }}
      >
        <Box sx={{ position: 'relative', p: 1, textAlign: 'center' }}>
          <IconButton
            onClick={() => setOpenLightbox(false)}
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              color: '#FFFFFF',
              bgcolor: 'rgba(0,0,0,0.6)',
              '&:hover': { bgcolor: '#DC2626' }
            }}
          >
            <CloseIcon />
          </IconButton>

          <img
            src={url}
            alt={caption || 'صورة مكبرة'}
            style={{
              maxWidth: '90vw',
              maxHeight: '85vh',
              objectFit: 'contain',
              borderRadius: '8px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
            }}
          />

          {caption && (
            <Box sx={{ bgcolor: 'rgba(15, 56, 44, 0.9)', color: '#FFFFFF', p: 2, borderRadius: 2, mt: 1, maxWidth: 800, mx: 'auto' }}>
              <Typography variant="body1" sx={{ fontFamily: '"Noto Naskh Arabic", sans-serif' }}>
                {caption}
              </Typography>
            </Box>
          )}
        </Box>
      </Dialog>
    </Box>
  );
};
