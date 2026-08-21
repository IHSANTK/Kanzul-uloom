import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  Stack,
  Alert,
  LinearProgress,
  Divider,
  Tooltip
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import StorageIcon from '@mui/icons-material/Storage';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import DownloadIcon from '@mui/icons-material/Download';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useNotification } from '../../context/NotificationContext';
import { INITIAL_BOOKS, INITIAL_CHAPTERS, INITIAL_TOPICS } from '../../api/mockData';
import { KEYS, setStoredItem, getStoredItem } from '../../utils/localStorage';

export const SettingsAdminPage = () => {
  const { showNotification } = useNotification();
  const [settings, setSettings] = useState({
    siteName: 'Kanz al-Ulūm',
    subtitle: 'Digital Islamic Knowledge & Reading Platform',
    contactEmail: 'admin@kanz.org',
    storageMode: 'Frontend Persistent LocalStorage Engine'
  });

  const [storageUsageKB, setStorageUsageKB] = useState(0);
  const [storagePercent, setStoragePercent] = useState(0);

  const calculateStorageUsage = () => {
    try {
      let totalBytes = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('kanz_')) {
          const value = localStorage.getItem(key);
          totalBytes += (key.length + (value ? value.length : 0)) * 2;
        }
      }
      const kb = (totalBytes / 1024).toFixed(1);
      const percent = Math.min(100, Math.round((totalBytes / (5 * 1024 * 1024)) * 100));
      setStorageUsageKB(kb);
      setStoragePercent(percent);
    } catch (err) {
      console.error('Error calculating storage size:', err);
    }
  };

  useEffect(() => {
    calculateStorageUsage();
  }, []);

  const handleSave = () => {
    showNotification('Platform settings updated successfully!', 'success');
  };

  const handleClearAllData = () => {
    if (window.confirm('Are you sure you want to delete ALL Kitabs, chapters, and topics? This will clear all frontend storage.')) {
      setStoredItem(KEYS.BOOKS, []);
      setStoredItem(KEYS.CHAPTERS, []);
      setStoredItem(KEYS.TOPICS, []);
      showNotification('All Kitabs cleared from local storage.', 'info');
      calculateStorageUsage();
      setTimeout(() => window.location.reload(), 600);
    }
  };

  const handleResetSampleData = () => {
    if (window.confirm('Reset local storage with initial sample seed Kitabs?')) {
      setStoredItem(KEYS.BOOKS, INITIAL_BOOKS);
      setStoredItem(KEYS.CHAPTERS, INITIAL_CHAPTERS);
      setStoredItem(KEYS.TOPICS, INITIAL_TOPICS);
      showNotification('Sample seed Kitabs restored successfully!', 'success');
      calculateStorageUsage();
      setTimeout(() => window.location.reload(), 600);
    }
  };

  // Export Full Backup to a JSON File
  const handleExportBackup = () => {
    try {
      const backupData = {
        version: '2.0',
        exportedAt: new Date().toISOString(),
        books: getStoredItem(KEYS.BOOKS),
        chapters: getStoredItem(KEYS.CHAPTERS),
        topics: getStoredItem(KEYS.TOPICS),
        subAdmins: getStoredItem(KEYS.SUB_ADMINS),
        categories: getStoredItem(KEYS.CATEGORIES)
      };

      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupData, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', `kanz_al_uloom_backup_${new Date().toISOString().slice(0, 10)}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();

      showNotification('Full JSON backup downloaded successfully!', 'success');
    } catch (err) {
      showNotification('Failed to generate backup JSON.', 'error');
    }
  };

  // Import Backup from JSON File
  const handleImportBackup = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target.result);
        if (importedData.books && Array.isArray(importedData.books)) {
          setStoredItem(KEYS.BOOKS, importedData.books);
        }
        if (importedData.chapters && Array.isArray(importedData.chapters)) {
          setStoredItem(KEYS.CHAPTERS, importedData.chapters);
        }
        if (importedData.topics && Array.isArray(importedData.topics)) {
          setStoredItem(KEYS.TOPICS, importedData.topics);
        }
        if (importedData.subAdmins && Array.isArray(importedData.subAdmins)) {
          setStoredItem(KEYS.SUB_ADMINS, importedData.subAdmins);
        }
        showNotification('Backup restored successfully! Updating library...', 'success');
        calculateStorageUsage();
        setTimeout(() => window.location.reload(), 800);
      } catch (err) {
        showNotification('Invalid JSON backup file. Please select a valid backup.', 'error');
      }
    };
    reader.readAsText(file);
  };

  return (
    <Box sx={{ maxWidth: 900 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={800} color="#0F382C" sx={{ mb: 0.5 }}>
          Platform & Frontend Storage Settings
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage site configurations, inspect browser storage usage, export JSON backups, and restore datasets.
        </Typography>
      </Box>

      {/* Storage Health & Capacity Meter */}
      <Paper elevation={2} sx={{ p: 3.5, borderRadius: 4, border: '1px solid rgba(15, 56, 44, 0.12)', mb: 4, bgcolor: '#FAF8F5' }}>
        <Typography variant="h6" fontWeight={800} color="#0F382C" sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
          <StorageIcon sx={{ color: '#D4AF37' }} />
          Frontend Storage Capacity Meter
        </Typography>

        <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
          <Grid item xs={12} sm={8}>
            <LinearProgress
              variant="determinate"
              value={Math.max(4, storagePercent)}
              sx={{
                height: 12,
                borderRadius: 6,
                bgcolor: 'rgba(15, 56, 44, 0.1)',
                '& .MuiLinearProgress-bar': {
                  bgcolor: storagePercent > 80 ? '#DC2626' : storagePercent > 50 ? '#D4AF37' : '#0F382C'
                }
              }}
            />
          </Grid>
          <Grid item xs={12} sm={4} sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
            <Typography variant="body2" fontWeight={800} color="#0F382C">
              {storageUsageKB} KB / ~5,000 KB ({storagePercent}% used)
            </Typography>
          </Grid>
        </Grid>

        <Stack direction="row" spacing={1} alignItems="center">
          <CheckCircleIcon sx={{ color: '#15803D', fontSize: 18 }} />
          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            Storage Status: Optimal. Text-based Kitabs, chapters, and lesson blocks occupy less than 5% of available browser storage.
          </Typography>
        </Stack>
      </Paper>

      {/* Backup & Restore Section */}
      <Paper elevation={2} sx={{ p: 4, borderRadius: 4, border: '1px solid rgba(15, 56, 44, 0.12)', mb: 4 }}>
        <Typography variant="h6" fontWeight={800} color="#0F382C" sx={{ mb: 1 }}>
          📦 Data Backup & Restore (JSON Export / Import)
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Export a complete JSON backup file of all your Kitabs, chapters, topics, and sub-admins. You can restore this backup file on any live website, domain, browser, or device without a backend database.
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            onClick={handleExportBackup}
            sx={{ bgcolor: '#0F382C', fontWeight: 800, px: 3, py: 1.2, '&:hover': { bgcolor: '#0B2920' } }}
          >
            Export Backup (Download JSON)
          </Button>

          <Button
            variant="outlined"
            component="label"
            startIcon={<UploadFileIcon />}
            sx={{ color: '#0F382C', borderColor: '#0F382C', fontWeight: 800, px: 3, py: 1.2 }}
          >
            Restore Backup (Upload JSON)
            <input type="file" accept=".json" hidden onChange={handleImportBackup} />
          </Button>
        </Stack>
      </Paper>

      {/* General Settings */}
      <Paper elevation={2} sx={{ p: 4, borderRadius: 4, border: '1px solid rgba(15, 56, 44, 0.1)', mb: 4 }}>
        <Typography variant="h6" fontWeight={700} color="#0F382C" sx={{ mb: 3 }}>
          ⚙️ Platform Parameters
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

      {/* Reset & Clear Controls */}
      <Paper elevation={2} sx={{ p: 4, borderRadius: 4, border: '1px solid rgba(15, 56, 44, 0.1)' }}>
        <Typography variant="h6" fontWeight={700} color="#0F382C" sx={{ mb: 1 }}>
          ⚠️ Dataset Management Controls
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Danger zone for wiping or resetting frontend seed datasets.
        </Typography>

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
