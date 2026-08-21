import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  Divider,
  Stack,
  Alert,
  Card,
  CardContent
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import StorageIcon from '@mui/icons-material/Storage';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { useNotification } from '../../context/NotificationContext';
import { INITIAL_BOOKS, INITIAL_CHAPTERS, INITIAL_TOPICS } from '../../api/mockData';
import { KEYS, setStoredItem } from '../../utils/localStorage';

export const SettingsAdminPage = () => {
  const { showNotification } = useNotification();
  const [settings, setSettings] = useState({
    siteName: 'Kanz al-Ulūm',
    subtitle: 'Digital Islamic Knowledge & Reading Platform',
    contactEmail: 'admin@kanz.org',
    storageMode: 'Browser LocalStorage Engine'
  });

  const handleSave = () => {
    showNotification('Platform settings updated successfully!', 'success');
  };

  const handleClearAllData = () => {
    if (window.confirm('Are you sure you want to delete ALL Kitabs, chapters, and topics? This will clear all frontend storage.')) {
      setStoredItem(KEYS.BOOKS, []);
      setStoredItem(KEYS.CHAPTERS, []);
      setStoredItem(KEYS.TOPICS, []);
      showNotification('All Kitabs cleared from local storage. You can now add Kitabs from scratch.', 'info');
      setTimeout(() => window.location.reload(), 600);
    }
  };

  const handleResetSampleData = () => {
    if (window.confirm('Reset local storage with initial sample seed Kitabs?')) {
      setStoredItem(KEYS.BOOKS, INITIAL_BOOKS);
      setStoredItem(KEYS.CHAPTERS, INITIAL_CHAPTERS);
      setStoredItem(KEYS.TOPICS, INITIAL_TOPICS);
      showNotification('Sample seed Kitabs restored successfully!', 'success');
      setTimeout(() => window.location.reload(), 600);
    }
  };

  return (
    <Box sx={{ maxWidth: 850 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={800} color="#0F382C" sx={{ mb: 0.5 }}>
          Platform & Local Storage Settings
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Configure site parameters and manage frontend persistent storage datasets.
        </Typography>
      </Box>

      {/* General Settings */}
      <Paper elevation={2} sx={{ p: 4, borderRadius: 4, border: '1px solid rgba(15, 56, 44, 0.1)', mb: 4 }}>
        <Typography variant="h6" fontWeight={700} color="#0F382C" sx={{ mb: 3 }}>
          ⚙️ General Configuration
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Site Title"
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Contact Email"
              value={settings.contactEmail}
              onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Subtitle Badge"
              value={settings.subtitle}
              onChange={(e) => setSettings({ ...settings, subtitle: e.target.value })}
            />
          </Grid>
        </Grid>

        <Stack direction="row" justifyContent="flex-end" sx={{ mt: 3 }}>
          <Button
            variant="contained"
            color="primary"
            startIcon={<SaveIcon />}
            onClick={handleSave}
            sx={{ bgcolor: '#0F382C', fontWeight: 700, px: 3, '&:hover': { bgcolor: '#0B2920' } }}
          >
            Save Settings
          </Button>
        </Stack>
      </Paper>

      {/* Local Storage Dataset Controls */}
      <Paper elevation={2} sx={{ p: 4, borderRadius: 4, border: '1px solid rgba(15, 56, 44, 0.1)' }}>
        <Typography variant="h6" fontWeight={700} color="#0F382C" sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
          <StorageIcon sx={{ color: '#D4AF37' }} />
          Frontend Storage Dataset Controls
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          All Admin additions, cover photos, chapters, topics, and audio tracks are saved permanently in browser LocalStorage.
        </Typography>

        <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
          When an Admin adds, edits, or deletes a Kitab, the changes immediately sync into LocalStorage and update the public reader catalog.
        </Alert>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button
            variant="outlined"
            color="error"
            startIcon={<DeleteSweepIcon />}
            onClick={handleClearAllData}
            sx={{ fontWeight: 700 }}
          >
            Wipe All Kitabs Data (Clear Storage)
          </Button>

          <Button
            variant="outlined"
            color="primary"
            startIcon={<RestartAltIcon />}
            onClick={handleResetSampleData}
            sx={{ fontWeight: 700, color: '#0F382C', borderColor: '#0F382C' }}
          >
            Restore Sample Seed Kitabs
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};
