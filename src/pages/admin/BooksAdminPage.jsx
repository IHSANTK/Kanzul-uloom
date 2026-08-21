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
  Avatar,
  Stack,
  TextField,
  InputAdornment,
  Tooltip
} from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SearchIcon from '@mui/icons-material/Search';
import AudiotrackIcon from '@mui/icons-material/Audiotrack';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { booksApi } from '../../api/booksApi';
import { useNotification } from '../../context/NotificationContext';

export const BooksAdminPage = () => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const data = await booksApi.getAll();
      setBooks(data);
    } catch (err) {
      showNotification('Failed to load Kitabs list', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (book) => {
    try {
      const newStatus = book.status === 'published' ? 'draft' : 'published';
      await booksApi.update(book.id, { status: newStatus });
      showNotification(`Kitab status changed to: ${newStatus.toUpperCase()}`, 'success');
      fetchBooks();
    } catch (err) {
      showNotification('Failed to update status', 'error');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    try {
      await booksApi.delete(deleteId);
      showNotification('Kitab and its associated chapters deleted successfully.', 'success');
      setDeleteId(null);
      fetchBooks();
    } catch (err) {
      showNotification('Failed to delete Kitab', 'error');
    }
  };

  const filteredBooks = books.filter(b => 
    (b.title && b.title.toLowerCase().includes(search.toLowerCase())) ||
    (b.author && b.author.toLowerCase().includes(search.toLowerCase())) ||
    (b.category && b.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} color="#0F382C" sx={{ mb: 0.5 }}>
            Kitabs Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            View, add, edit, upload covers, attach audio, and publish Kitabs.
          </Typography>
        </Box>

        <Button
          variant="contained"
          color="primary"
          startIcon={<AddCircleIcon />}
          onClick={() => navigate('/admin/books/new')}
          sx={{ bgcolor: '#0F382C', fontWeight: 700, px: 3, '&:hover': { bgcolor: '#0B2920' } }}
        >
          Add New Kitab
        </Button>
      </Box>

      {/* Filter Bar */}
      <Paper elevation={1} sx={{ p: 2, mb: 3, borderRadius: 3 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search by Kitab title, author, or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
        />
      </Paper>

      {/* Table View */}
      {loading ? (
        <LoadingSkeleton count={3} />
      ) : (
        <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 3, border: '1px solid rgba(15, 56, 44, 0.1)' }}>
          <Table>
            <TableHead sx={{ bgcolor: 'rgba(15, 56, 44, 0.06)' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Cover</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Kitab Title & Author</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Audio</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Chapters & Topics</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'center' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredBooks.map((book) => (
                <TableRow key={book.id} hover>
                  <TableCell align="left">
                    <Avatar
                      variant="rounded"
                      src={book.coverImage}
                      alt={book.title}
                      sx={{ width: 50, height: 60, borderRadius: 1.5, border: '1px solid #D4AF37' }}
                    />
                  </TableCell>
                  <TableCell align="left">
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>
                      {book.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'left' }}>
                      Author: {book.author}
                    </Typography>
                  </TableCell>
                  <TableCell align="left">
                    <Chip label={book.category || 'General'} size="small" variant="outlined" sx={{ fontWeight: 600 }} />
                  </TableCell>
                  <TableCell align="left">
                    {book.audioUrl ? (
                      <Chip
                        icon={<AudiotrackIcon sx={{ fontSize: '14px !important', color: '#0F382C !important' }} />}
                        label="Audio Available"
                        size="small"
                        sx={{ bgcolor: 'rgba(212, 175, 55, 0.2)', color: '#0F382C', fontWeight: 700 }}
                      />
                    ) : (
                      <Typography variant="caption" color="text.secondary">No Audio</Typography>
                    )}
                  </TableCell>
                  <TableCell align="left">
                    <Typography variant="body2" sx={{ fontWeight: 600, textAlign: 'left' }}>
                      {book.chaptersCount || 0} Chapters | {book.topicsCount || 0} Topics
                    </Typography>
                  </TableCell>
                  <TableCell align="left">
                    <Chip
                      label={book.status === 'published' ? 'Published' : 'Draft'}
                      color={book.status === 'published' ? 'success' : 'warning'}
                      onClick={() => handleToggleStatus(book)}
                      sx={{ cursor: 'pointer', fontWeight: 700 }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Stack direction="row" spacing={1} justifyContent="center">
                      <Tooltip title="Preview Reader View">
                        <IconButton size="small" onClick={() => navigate(`/books/${book.id}`)} sx={{ color: '#0F382C' }}>
                          <VisibilityIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Edit Kitab">
                        <IconButton size="small" onClick={() => navigate(`/admin/books/edit/${book.id}`)} sx={{ color: '#D4AF37' }}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete Kitab">
                        <IconButton size="small" onClick={() => setDeleteId(book.id)} sx={{ color: '#DC2626' }}>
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

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Confirm Kitab Deletion"
        message="Are you sure you want to delete this Kitab? All related chapters and topic contents will also be removed."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
};
