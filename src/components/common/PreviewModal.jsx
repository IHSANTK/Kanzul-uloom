import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { ContentRenderer } from '../reading/ContentRenderer';

export const PreviewModal = ({ open, onClose, topicTitle, topicDescription, blocks = [] }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 4, p: 1 } }}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <VisibilityIcon sx={{ color: '#D4AF37' }} />
          <Typography variant="h5" sx={{ fontFamily: '"Amiri", serif', fontWeight: 700, color: '#0F382C' }}>
            معاينة الموضوع كالمستخدم العادي
          </Typography>
        </Box>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ bgcolor: '#FAF8F5', p: { xs: 2, sm: 4 } }}>
        <Box sx={{ mb: 3, pb: 2, borderBottom: '2px solid #D4AF37' }}>
          <Typography variant="h3" sx={{ fontFamily: '"Amiri", serif', color: '#0F382C', fontWeight: 700, mb: 1 }}>
            {topicTitle || 'عنوان الموضوع'}
          </Typography>
          {topicDescription && (
            <Typography variant="body1" color="text.secondary">
              {topicDescription}
            </Typography>
          )}
        </Box>

        <ContentRenderer blocks={blocks} fontSize={18} />
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} variant="contained" color="primary">
          إغلاق المعاينة
        </Button>
      </DialogActions>
    </Dialog>
  );
};
