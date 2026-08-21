import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  Stack,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip
} from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import TopicIcon from '@mui/icons-material/Topic';
import ListAltIcon from '@mui/icons-material/ListAlt';
import ImageIcon from '@mui/icons-material/Image';
import AudioFileIcon from '@mui/icons-material/AudioFile';
import PublishedWithChangesIcon from '@mui/icons-material/PublishedWithChanges';
import DraftsIcon from '@mui/icons-material/Drafts';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import ArticleIcon from '@mui/icons-material/Article';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import { DashboardCard } from '../../components/admin/DashboardCard';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { booksApi } from '../../api/booksApi';
import { chaptersApi } from '../../api/chaptersApi';
import { topicsApi } from '../../api/topicsApi';
import { mediaApi } from '../../api/mediaApi';
import { subAdminsApi } from '../../api/subAdminsApi';
import { useAuth } from '../../context/AuthContext';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const { isSuperAdmin, role } = useAuth();

  const [stats, setStats] = useState({
    booksCount: 0,
    chaptersCount: 0,
    topicsCount: 0,
    imagesCount: 0,
    audioCount: 0,
    subAdminsCount: 0,
    publishedCount: 0,
    draftsCount: 0
  });
  const [recentTopics, setRecentTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const books = await booksApi.getAll();
      const chapters = await chaptersApi.getAll();
      const topics = await topicsApi.getAll();
      const media = await mediaApi.getAll();
      const subAdmins = await subAdminsApi.getAll();

      const publishedTopics = topics.filter(t => t.status === 'published').length;
      const draftTopics = topics.filter(t => t.status === 'draft').length;

      setStats({
        booksCount: books.length,
        chaptersCount: chapters.length,
        topicsCount: topics.length,
        imagesCount: media.images.length,
        audioCount: media.audioFiles.length + books.filter(b => !!b.audioUrl).length,
        subAdminsCount: subAdmins.length,
        publishedCount: publishedTopics,
        draftsCount: draftTopics
      });

      setRecentTopics(topics.slice(0, 5));
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSkeleton count={6} />;
  }

  return (
    <Box>
      {/* Header Overview */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} color="#0F382C" sx={{ mb: 0.5 }}>
            Platform Statistics Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Overview of Kitabs, chapters, content topics, audio recitations, and sub-admin activity.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1.5}>
          {isSuperAdmin && (
            <Button
              variant="outlined"
              color="primary"
              startIcon={<SupervisorAccountIcon />}
              onClick={() => navigate('/admin/subadmins')}
              sx={{ borderColor: '#0F382C', color: '#0F382C', fontWeight: 700 }}
            >
              Manage Sub-Admins
            </Button>
          )}

          <Button
            variant="contained"
            color="primary"
            startIcon={<AddCircleIcon />}
            onClick={() => navigate('/admin/books/new')}
            sx={{ bgcolor: '#0F382C', fontWeight: 700, '&:hover': { bgcolor: '#0B2920' } }}
          >
            Add New Kitab
          </Button>
        </Stack>
      </Box>

      {/* KPI Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 5 }}>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Kitabs"
            value={stats.booksCount}
            icon={MenuBookIcon}
            color="#0F382C"
            subtitle="Platform library catalog"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Chapters"
            value={stats.chaptersCount}
            icon={ListAltIcon}
            color="#1B5443"
            subtitle="Organized across Kitabs"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Topics"
            value={stats.topicsCount}
            icon={TopicIcon}
            color="#D4AF37"
            subtitle="Lessons & educational text"
          />
        </Grid>

        {isSuperAdmin && (
          <Grid item xs={12} sm={6} md={3}>
            <DashboardCard
              title="Active Sub-Admins"
              value={stats.subAdminsCount}
              icon={SupervisorAccountIcon}
              color="#0F382C"
              subtitle="Managed by Main Admin"
            />
          </Grid>
        )}

        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Audio Recitations"
            value={stats.audioCount}
            icon={AudioFileIcon}
            color="#1E40AF"
            subtitle="MP3 audio clips attached"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Illustrations & Photos"
            value={stats.imagesCount}
            icon={ImageIcon}
            color="#C5A059"
            subtitle="Manuscript & topic images"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Published Content"
            value={stats.publishedCount}
            icon={PublishedWithChangesIcon}
            color="#15803D"
            subtitle="Live for public readers"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Drafts in Progress"
            value={stats.draftsCount}
            icon={DraftsIcon}
            color="#B45309"
            subtitle="Under review & editing"
          />
        </Grid>
      </Grid>

      {/* Recent Topics Activity & Quick Navigation */}
      <Grid container spacing={4}>
        <Grid item xs={12} md={7}>
          <Paper elevation={1} sx={{ p: 3, borderRadius: 4, border: '1px solid rgba(15, 56, 44, 0.1)' }}>
            <Typography variant="h6" fontWeight={700} color="#0F382C" sx={{ mb: 2 }}>
              📌 Recent Topics & Lessons
            </Typography>

            <List disablePadding>
              {recentTopics.map((topic, idx) => (
                <React.Fragment key={topic.id}>
                  {idx > 0 && <Divider component="li" />}
                  <ListItem
                    sx={{ py: 1.5, px: 1, cursor: 'pointer', '&:hover': { bgcolor: 'rgba(15, 56, 44, 0.04)' } }}
                    onClick={() => navigate(`/admin/topics/edit/${topic.id}`)}
                  >
                    <ListItemIcon sx={{ color: '#D4AF37' }}>
                      <ArticleIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary={topic.title}
                      secondary={`Created: ${new Date(topic.createdAt).toLocaleDateString('en-US')}`}
                      primaryTypographyProps={{ fontWeight: 700, color: '#0F382C', dir: 'rtl', textAlign: 'right' }}
                    />
                    <Chip
                      label={topic.status === 'published' ? 'Published' : 'Draft'}
                      color={topic.status === 'published' ? 'success' : 'warning'}
                      size="small"
                      sx={{ ml: 1, fontWeight: 700 }}
                    />
                  </ListItem>
                </React.Fragment>
              ))}
            </List>

            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Button onClick={() => navigate('/admin/topics')} sx={{ color: '#0F382C', fontWeight: 700 }}>
                View All Topics →
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper elevation={1} sx={{ p: 3, borderRadius: 4, border: '1px solid rgba(15, 56, 44, 0.1)', bgcolor: '#F8FAFC' }}>
            <Typography variant="h6" fontWeight={700} color="#0F382C" sx={{ mb: 2 }}>
              🚀 Quick Management Shortcuts
            </Typography>

            <Stack spacing={2}>
              {isSuperAdmin && (
                <Button variant="contained" color="secondary" fullWidth size="large" onClick={() => navigate('/admin/subadmins')} sx={{ bgcolor: '#D4AF37', color: '#0F382C', fontWeight: 700, '&:hover': { bgcolor: '#C5A059' } }}>
                  + Manage Sub-Admins
                </Button>
              )}
              <Button variant="outlined" color="primary" fullWidth size="large" onClick={() => navigate('/admin/books/new')} sx={{ borderColor: '#0F382C', color: '#0F382C', fontWeight: 700 }}>
                + Create New Kitab
              </Button>
              <Button variant="outlined" color="primary" fullWidth size="large" onClick={() => navigate('/admin/chapters/new')} sx={{ borderColor: '#0F382C', color: '#0F382C', fontWeight: 700 }}>
                + Add New Chapter
              </Button>
              <Button variant="contained" fullWidth size="large" onClick={() => navigate('/admin/topics/new')} sx={{ bgcolor: '#0F382C', fontWeight: 700, '&:hover': { bgcolor: '#0B2920' } }}>
                + Add New Topic & Content Block
              </Button>
              <Button variant="text" fullWidth size="large" onClick={() => navigate('/admin/media')} sx={{ color: '#64748B', fontWeight: 700 }}>
                🎧 Browse Audio & Media Library
              </Button>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};
