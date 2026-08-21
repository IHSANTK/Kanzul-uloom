import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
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
import VisibilityIcon from '@mui/icons-material/Visibility';
import ArticleIcon from '@mui/icons-material/Article';
import ImageIcon from '@mui/icons-material/Image';
import AudioFileIcon from '@mui/icons-material/AudioFile';
import FilterListIcon from '@mui/icons-material/FilterList';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { topicsApi } from '../../api/topicsApi';
import { booksApi } from '../../api/booksApi';
import { chaptersApi } from '../../api/chaptersApi';
import { useNotification } from '../../context/NotificationContext';

export const TopicsAdminPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const filterParam = searchParams.get('filter');

  const { showNotification } = useNotification();
  const [topics, setTopics] = useState([]);
  const [books, setBooks] = useState([]);
  const [chapters, setChapters] = useState([]);
  const [selectedBook, setSelectedBook] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState(filterParam === 'draft' ? 'draft' : 'All');
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    fetchData();
  }, [selectedBook, selectedStatus]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const booksData = await booksApi.getAll();
      const chaptersData = await chaptersApi.getAll();
      setBooks(booksData);
      setChapters(chaptersData);

      const filterObj = {};
      if (selectedBook !== 'All') filterObj.bookId = selectedBook;
      if (selectedStatus !== 'All') filterObj.status = selectedStatus;

      const topicsData = await topicsApi.getAll(filterObj);
      setTopics(topicsData);
    } catch (err) {
      showNotification('Failed to load topics list', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getBookTitle = (bId) => books.find(b => b.id === bId)?.title || 'Unspecified Kitab';
  const getChapterTitle = (cId) => chapters.find(c => c.id === cId)?.title || 'Unspecified Chapter';

  const handleToggleStatus = async (topic) => {
    try {
      const newStatus = topic.status === 'published' ? 'draft' : 'published';
      await topicsApi.update(topic.id, { status: newStatus });
      showNotification(`Topic status updated to: ${newStatus.toUpperCase()}`, 'success');
      fetchData();
    } catch (err) {
      showNotification('Failed to update topic status', 'error');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    try {
      await topicsApi.delete(deleteId);
      showNotification('Topic and its media blocks deleted successfully.', 'success');
      setDeleteId(null);
      fetchData();
    } catch (err) {
      showNotification('Failed to delete topic', 'error');
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} color="#0F382C" sx={{ mb: 0.5 }}>
            Topics & Lesson Builder Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Create, edit, and publish multi-block lessons (Arabic text, images, and audio recitations).
          </Typography>
        </Box>

        <Button
          variant="contained"
          color="primary"
          startIcon={<AddCircleIcon />}
          onClick={() => navigate('/admin/topics/new')}
          sx={{ bgcolor: '#0F382C', fontWeight: 700, px: 3, '&:hover': { bgcolor: '#0B2920' } }}
        >
          Create New Topic Block
        </Button>
      </Box>

      {/* Filters Toolbar */}
      <Paper elevation={1} sx={{ p: 2, mb: 3, borderRadius: 3 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            select
            fullWidth
            size="small"
            label="Filter by Kitab"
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

          <TextField
            select
            fullWidth
            size="small"
            label="Filter by Status"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <MenuItem value="All">All Statuses</MenuItem>
            <MenuItem value="published">Published Only</MenuItem>
            <MenuItem value="draft">Drafts Only</MenuItem>
          </TextField>
        </Stack>
      </Paper>

      {/* Topics Table */}
      {loading ? (
        <LoadingSkeleton count={3} />
      ) : (
        <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 3, border: '1px solid rgba(15, 56, 44, 0.1)' }}>
          <Table>
            <TableHead sx={{ bgcolor: 'rgba(15, 56, 44, 0.06)' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Topic Title</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Kitab & Chapter</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Media Blocks</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'center' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {topics.map((topic) => {
                const textCount = topic.blocks?.filter(b => b.type === 'text').length || 0;
                const imageCount = topic.blocks?.filter(b => b.type === 'image').length || 0;
                const audioCount = topic.blocks?.filter(b => b.type === 'audio').length || 0;

                return (
                  <TableRow key={topic.id} hover>
                    <TableCell align="left">
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0F382C', textAlign: 'left' }}>
                        {topic.title}
                      </Typography>
                      {topic.description && (
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'left' }}>
                          {topic.description}
                        </Typography>
                      )}
                    </TableCell>

                    <TableCell align="left">
                      <Typography variant="body2" sx={{ fontWeight: 600, textAlign: 'left' }}>
                        📚 {getBookTitle(topic.bookId)}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'left' }}>
                        📖 {getChapterTitle(topic.chapterId)}
                      </Typography>
                    </TableCell>

                    <TableCell align="left">
                      <Stack direction="row" spacing={0.8} alignItems="center">
                        {textCount > 0 && <Chip icon={<ArticleIcon sx={{ fontSize: 14 }} />} label={`${textCount} Text`} size="small" />}
                        {imageCount > 0 && <Chip icon={<ImageIcon sx={{ fontSize: 14 }} />} label={`${imageCount} Images`} size="small" color="secondary" />}
                        {audioCount > 0 && <Chip icon={<AudioFileIcon sx={{ fontSize: 14 }} />} label={`${audioCount} Audio`} size="small" color="info" />}
                      </Stack>
                    </TableCell>

                    <TableCell align="left">
                      <Chip
                        label={topic.status === 'published' ? 'Published' : 'Draft'}
                        color={topic.status === 'published' ? 'success' : 'warning'}
                        onClick={() => handleToggleStatus(topic)}
                        sx={{ cursor: 'pointer', fontWeight: 700 }}
                      />
                    </TableCell>

                    <TableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Tooltip title="Preview Reader View">
                          <IconButton size="small" onClick={() => navigate(`/topics/${topic.id}`)} sx={{ color: '#0F382C' }}>
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit Topic">
                          <IconButton size="small" onClick={() => navigate(`/admin/topics/edit/${topic.id}`)} sx={{ color: '#D4AF37' }}>
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete Topic">
                          <IconButton size="small" onClick={() => setDeleteId(topic.id)} sx={{ color: '#DC2626' }}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Delete Dialog */}
      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Confirm Topic Deletion"
        message="Are you sure you want to delete this topic and all attached text/image/audio blocks?"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
};
