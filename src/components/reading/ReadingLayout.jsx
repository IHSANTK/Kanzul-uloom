import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  IconButton,
  Tooltip,
  Typography,
  Stack,
  LinearProgress,
  Button,
  Divider,
  Breadcrumbs,
  Link
} from '@mui/material';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import ColorLensIcon from '@mui/icons-material/ColorLens';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useReadingSettings } from '../../context/ReadingSettingsContext';

export const ReadingLayout = ({
  topic,
  book,
  chapter,
  prevTopic,
  nextTopic,
  children
}) => {
  const navigate = useNavigate();
  const { fontSize, changeFontSize, setFontSize, readingMode, setReadingMode } = useReadingSettings();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      if (totalHeight > 0) {
        setScrollProgress((currentScroll / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', pb: 8 }}>
      {/* Top Fixed Reading Progress Indicator */}
      <LinearProgress
        variant="determinate"
        value={scrollProgress}
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          zIndex: 1500,
          bgcolor: 'transparent',
          '& .MuiLinearProgress-bar': {
            bgcolor: '#D4AF37'
          }
        }}
      />

      <Container maxWidth="lg" sx={{ pt: 3 }}>
        {/* Breadcrumb Navigation */}
        <Box sx={{ mb: 3 }}>
          <Breadcrumbs
            separator={<NavigateNextIcon fontSize="small" sx={{ color: '#D4AF37' }} />}
            aria-label="breadcrumb"
          >
            <Link component={RouterLink} to="/" color="inherit" underline="hover">
              Home
            </Link>
            <Link component={RouterLink} to="/books" color="inherit" underline="hover">
              All Kitabs
            </Link>
            {book && (
              <Link component={RouterLink} to={`/books/${book.id}`} color="inherit" underline="hover" sx={{ dir: 'rtl' }}>
                {book.title}
              </Link>
            )}
            <Typography color="primary.main" sx={{ fontWeight: 700, dir: 'rtl' }}>
              {topic?.title}
            </Typography>
          </Breadcrumbs>
        </Box>

        {/* Floating / Sticky Reading Controls Toolbar */}
        <Paper
          elevation={3}
          sx={{
            p: 1.5,
            mb: 4,
            borderRadius: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            bgcolor: 'background.paper',
            border: '1px solid rgba(15, 56, 44, 0.12)',
            flexWrap: 'wrap',
            gap: 1
          }}
        >
          <Button
            startIcon={<MenuBookIcon />}
            onClick={() => book && navigate(`/books/${book.id}`)}
            size="small"
            sx={{ fontWeight: 700, color: '#0F382C' }}
          >
            Back to Kitab Chapters
          </Button>

          {/* Font Controls */}
          <Stack direction="row" spacing={1} alignItems="center">
            <Tooltip title="Decrease Font Size">
              <IconButton size="small" onClick={() => changeFontSize(-2)}>
                <ZoomOutIcon />
              </IconButton>
            </Tooltip>

            <Typography variant="caption" sx={{ fontWeight: 700, minWidth: 45, textAlign: 'center' }}>
              {fontSize}px
            </Typography>

            <Tooltip title="Increase Font Size">
              <IconButton size="small" onClick={() => changeFontSize(2)}>
                <ZoomInIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Reset Font Size">
              <IconButton size="small" onClick={() => setFontSize(18)}>
                <RestartAltIcon />
              </IconButton>
            </Tooltip>
          </Stack>

          {/* Reading Mode Switcher */}
          <Stack direction="row" spacing={1} alignItems="center">
            <Tooltip title="Light Mode">
              <IconButton
                size="small"
                onClick={() => setReadingMode('light')}
                sx={{
                  bgcolor: readingMode === 'light' ? 'rgba(15, 56, 44, 0.15)' : 'transparent',
                  color: '#0F382C'
                }}
              >
                <LightModeIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Warm Sepia Mode">
              <IconButton
                size="small"
                onClick={() => setReadingMode('sepia')}
                sx={{
                  bgcolor: readingMode === 'sepia' ? 'rgba(212, 175, 55, 0.3)' : 'transparent',
                  color: '#8B5E3C'
                }}
              >
                <ColorLensIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Dark Mode">
              <IconButton
                size="small"
                onClick={() => setReadingMode('dark')}
                sx={{
                  bgcolor: readingMode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                  color: readingMode === 'dark' ? '#D4AF37' : 'inherit'
                }}
              >
                <DarkModeIcon />
              </IconButton>
            </Tooltip>
          </Stack>
        </Paper>

        {/* Topic Header Card */}
        <Paper
          elevation={1}
          sx={{
            p: { xs: 3, md: 4 },
            mb: 4,
            borderRadius: 4,
            borderLeft: '6px solid #D4AF37',
            background: 'linear-gradient(135deg, rgba(15, 56, 44, 0.04) 0%, rgba(212, 175, 55, 0.06) 100%)'
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: '#D4AF37',
              fontWeight: 700,
              display: 'block',
              mb: 1,
              fontSize: '0.9rem',
              dir: 'rtl',
              textAlign: 'right'
            }}
          >
            📖 {book?.title} — 📌 {chapter?.title}
          </Typography>

          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            sx={{
              fontFamily: '"Amiri", serif',
              fontWeight: 700,
              color: '#0F382C',
              lineHeight: 1.3,
              dir: 'rtl',
              textAlign: 'right'
            }}
          >
            {topic?.title}
          </Typography>

          {topic?.description && (
            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 500, mt: 1, dir: 'rtl', textAlign: 'right' }}>
              {topic.description}
            </Typography>
          )}
        </Paper>

        {/* Rendered Reading Body Content */}
        <Paper elevation={0} sx={{ p: { xs: 2, sm: 4 }, borderRadius: 4, bgcolor: 'background.paper' }}>
          {children}
        </Paper>

        <Divider sx={{ my: 6, borderColor: 'rgba(212, 175, 55, 0.3)' }} />

        {/* Prev / Next Topic Footer Navigation */}
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" spacing={2}>
          {prevTopic ? (
            <Button
              variant="outlined"
              color="primary"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate(`/topics/${prevTopic.id}`)}
              sx={{ p: 2, borderRadius: 3, textTransform: 'none', justifyContent: 'flex-start', borderColor: '#0F382C', color: '#0F382C' }}
            >
              <Box sx={{ textAlign: 'left' }}>
                <Typography variant="caption" color="text.secondary" display="block" fontWeight={700}>
                  ← Previous Topic
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 700, dir: 'rtl', textAlign: 'right' }}>
                  {prevTopic.title}
                </Typography>
              </Box>
            </Button>
          ) : <Box />}

          {nextTopic ? (
            <Button
              variant="contained"
              color="primary"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate(`/topics/${nextTopic.id}`)}
              sx={{ p: 2, borderRadius: 3, textTransform: 'none', justifyContent: 'flex-end', bgcolor: '#0F382C', '&:hover': { bgcolor: '#0B2920' } }}
            >
              <Box sx={{ textAlign: 'right' }}>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', display: 'block', fontWeight: 700 }}>
                  Next Topic →
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 700, dir: 'rtl', textAlign: 'right' }}>
                  {nextTopic.title}
                </Typography>
              </Box>
            </Button>
          ) : <Box />}
        </Stack>
      </Container>
    </Box>
  );
};
