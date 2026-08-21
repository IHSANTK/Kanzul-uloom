import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  IconButton,
  Chip,
  MenuItem,
  TextField,
  Stack,
  Tooltip
} from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FilterListIcon from '@mui/icons-material/FilterList';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { chaptersApi } from '../../api/chaptersApi';
import { booksApi } from '../../api/booksApi';
import { useNotification } from '../../context/NotificationContext';

export const ChaptersAdminPage = () => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const [chapters, setChapters] = useState([]);
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState('All');
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    fetchData();
  }, [selectedBook]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const booksData = await booksApi.getAll();
      setBooks(booksData);

      const filter = selectedBook === 'All' ? {} : { bookId: selectedBook };
      const chaptersData = await chaptersApi.getAll(filter);
      setChapters(chaptersData);
    } catch (err) {
      showNotification('Failed to load chapters list', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getBookTitle = (bookId) => {
    const found = books.find(b => b.id === bookId);
    return found ? found.title : 'Unspecified Kitab';
  };

  const handleToggleStatus = async (chap) => {
    try {
      const newStatus = chap.status === 'published' ? 'draft' : 'published';
      await chaptersApi.update(chap.id, { status: newStatus });
      showNotification(`Chapter status changed to: ${newStatus.toUpperCase()}`, 'success');
      fetchData();
    } catch (err) {
      showNotification('Failed to change status', 'error');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    try {
      await chaptersApi.delete(deleteId);
      showNotification('Chapter and its topics deleted successfully.', 'success');
      setDeleteId(null);
      fetchData();
    } catch (err) {
      showNotification('Failed to delete chapter', 'error');
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} color="#0F382C" sx={{ mb: 0.5 }}>
            Chapters Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Organize, index, and order Kitab chapters and main sections.
          </Typography>
        </Box>

        <Button
          variant="contained"
          color="primary"
          startIcon={<AddCircleIcon />}
          onClick={() => navigate('/admin/chapters/new')}
          sx={{ bgcolor: '#0F382C', fontWeight: 700, px: 3, '&:hover': { bgcolor: '#0B2920' } }}
        >
          Add New Chapter
        </Button>
      </Box>

      {/* Book Filter Dropdown */}
      <Paper elevation={1} sx={{ p: 2, mb: 3, borderRadius: 3 }}>
        <TextField
          select
          fullWidth
          size="small"
          label="Filter Chapters by Kitab"
          value={selectedBook}
          onChange={(e) => setSelectedBook(e.target.value)}
          InputProps={{
            startAdornment: <FilterListIcon sx={{ mr: 1, color: '#94A3B8' }} />
          }}
        >
          <MenuItem value="All">All Kitabs</MenuItem>
          {books.map(b => (
            <MenuItem key={b.id} value={b.id}>{b.title}</MenuItem>
          ))}
        </TextField>
      </Paper>

      {/* Chapters Table */}
      {loading ? (
        <LoadingSkeleton count={3} />
      ) : (
        <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 3, border: '1px solid rgba(15, 56, 44, 0.1)' }}>
          <Table>
            <TableHead sx={{ bgcolor: 'rgba(15, 56, 44, 0.06)' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Order #</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Chapter Title</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Belongs to Kitab</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'center' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {chapters.map((chap) => (
                <TableRow key={chap.id} hover>
                  <TableCell align="left">
                    <Chip label={chap.order || 1} size="small" sx={{ fontWeight: 700, bgcolor: '#0F382C', color: '#D4AF37' }} />
                  </TableCell>
                  <TableCell align="left">
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>
                      {chap.title}
                    </Typography>
                    {chap.description && (
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'left' }}>
                        {chap.description}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell align="left">
                    <Chip label={getBookTitle(chap.bookId)} size="small" variant="outlined" sx={{ fontWeight: 600 }} />
                  </TableCell>
                  <TableCell align="left">
                    <Chip
                      label={chap.status === 'published' ? 'Published' : 'Draft'}
                      color={chap.status === 'published' ? 'success' : 'warning'}
                      onClick={() => handleToggleStatus(chap)}
                      sx={{ cursor: 'pointer', fontWeight: 700 }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Stack direction="row" spacing={1} justifyContent="center">
                      <Tooltip title="Edit Chapter">
                        <IconButton size="small" onClick={() => navigate(`/admin/chapters/edit/${chap.id}`)} sx={{ color: '#D4AF37' }}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete Chapter">
                        <IconButton size="small" onClick={() => setDeleteId(chap.id)} sx={{ color: '#DC2626' }}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Delete Modal */}
      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Confirm Chapter Deletion"
        message="Are you sure you want to delete this chapter? All topics created under it will also be deleted."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
};
