import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Box,
  Typography
} from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

export const ConfirmDialog = ({ open, title = 'تأكيد عملية الحذف', message = 'هل أنت تأكد من رغبتك في حذف هذا العنصر؟ لا يمكن التراجع عن هذا الإجراء.', onConfirm, onCancel, confirmText = 'حذف نهائي', cancelText = 'إلغاء' }) => {
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          p: 1
        }
      }}
    >
      <Box sx={{ p: 2, textAlignment: 'center' }}>
        <Box
          sx={{
            width: 60,
            height: 60,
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
          <WarningAmberIcon sx={{ fontSize: 36 }} />
        </Box>

        <DialogTitle sx={{ fontFamily: '"Amiri", serif', fontWeight: 700, fontSize: '1.4rem', color: '#0F382C', p: 0, mb: 1, textAlign: 'center' }}>
          {title}
        </DialogTitle>

        <DialogContent sx={{ p: 0, mb: 2 }}>
          <DialogContentText sx={{ fontFamily: '"Noto Naskh Arabic", sans-serif', color: '#4B5563', textAlign: 'center' }}>
            {message}
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ justifyContent: 'center', gap: 1, px: 0 }}>
          <Button onClick={onCancel} variant="outlined" sx={{ color: '#4B5563', borderColor: '#CBD5E1' }}>
            {cancelText}
          </Button>
          <Button onClick={onConfirm} variant="contained" color="error" sx={{ fontWeight: 700 }}>
            {confirmText}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
