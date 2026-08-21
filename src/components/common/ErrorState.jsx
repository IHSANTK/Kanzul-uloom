import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';

export const ErrorState = ({ title = "حدث خطأ غير متوقع", message = "تعذر تحميل البيانات المطلوب عرضها. يرجى المحاولة مرة أخرى.", onRetry }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 6,
        textAlign: 'center',
        borderRadius: 4,
        border: '1px solid rgba(220, 38, 38, 0.2)',
        bgcolor: 'rgba(220, 38, 38, 0.03)',
        my: 4
      }}
    >
      <Box
        sx={{
          width: 70,
          height: 70,
          borderRadius: '50%',
          bgcolor: 'rgba(220, 38, 38, 0.1)',
          color: '#DC2626',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mx: 'auto',
          mb: 2
        }}
      >
        <ErrorOutlineIcon sx={{ fontSize: 36 }} />
      </Box>

      <Typography
        variant="h5"
        sx={{ fontFamily: '"Amiri", serif', fontWeight: 700, color: '#DC2626', mb: 1 }}
      >
        {title}
      </Typography>

      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 450, mx: 'auto', mb: 3 }}>
        {message}
      </Typography>

      {onRetry && (
        <Button variant="contained" color="primary" onClick={onRetry}>
          إعادة المحاولة
        </Button>
      )}
    </Paper>
  );
};
