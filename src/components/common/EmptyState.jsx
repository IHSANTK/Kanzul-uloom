import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import { ErrorState } from './ErrorState';

export const EmptyState = ({ title = "لا توجد نتائج متاحة حالياً", message = "جرب البحث بكلمات أخرى أو اختر تصنيفاً مختلفاً.", actionText, onAction }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 6,
        textAlign: 'center',
        borderRadius: 4,
        border: '2px dashed rgba(15, 56, 44, 0.15)',
        bgcolor: 'rgba(15, 56, 44, 0.02)',
        my: 4
      }}
    >
      <Box
        sx={{
          width: 70,
          height: 70,
          borderRadius: '50%',
          bgcolor: 'rgba(212, 175, 55, 0.15)',
          color: '#0F382C',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mx: 'auto',
          mb: 2
        }}
      >
        <SearchOffIcon sx={{ fontSize: 36, color: '#D4AF37' }} />
      </Box>

      <Typography
        variant="h5"
        sx={{ fontFamily: '"Amiri", serif', fontWeight: 700, color: '#0F382C', mb: 1 }}
      >
        {title}
      </Typography>

      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 450, mx: 'auto', mb: 3 }}>
        {message}
      </Typography>

      {actionText && onAction && (
        <Button variant="contained" color="primary" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </Paper>
  );
};

export { ErrorState };
