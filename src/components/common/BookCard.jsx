import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
  Stack,
  Divider
} from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import TopicIcon from '@mui/icons-material/Topic';
import PersonIcon from '@mui/icons-material/Person';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import AudiotrackIcon from '@mui/icons-material/Audiotrack';

export const BookCard = ({ book }) => {
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(15, 56, 44, 0.1)',
        borderRadius: 3,
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: '0 12px 30px rgba(15, 56, 44, 0.15)',
          borderColor: '#D4AF37'
        }
      }}
    >
      {/* Category Chip Badge */}
      <Box sx={{ position: 'absolute', top: 12, right: 12, zIndex: 2, display: 'flex', gap: 1 }}>
        {book.audioUrl && (
          <Chip
            icon={<AudiotrackIcon sx={{ color: '#0F382C !important', fontSize: '14px' }} />}
            label="Audio"
            size="small"
            sx={{
              bgcolor: '#D4AF37',
              color: '#0F382C',
              fontWeight: 800,
              fontSize: '0.75rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
            }}
          />
        )}
        <Chip
          label={book.category || 'General'}
          size="small"
          sx={{
            bgcolor: '#0F382C',
            color: '#FFFFFF',
            fontWeight: 700,
            fontSize: '0.78rem',
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
            border: '1px solid #D4AF37'
          }}
        />
      </Box>

      {/* Book Cover Image */}
      <Box sx={{ position: 'relative', overflow: 'hidden', pt: '60%' }}>
        <CardMedia
          component="img"
          image={book.coverImage || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'}
          alt={book.title}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
            '&:hover': {
              transform: 'scale(1.05)'
            }
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '50%',
            background: 'linear-gradient(to top, rgba(15, 56, 44, 0.85) 0%, transparent 100%)'
          }}
        />
      </Box>

      {/* Card Content */}
      <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
        <Typography
          variant="h5"
          component="h2"
          gutterBottom
          sx={{
            fontFamily: '"Amiri", serif',
            fontWeight: 700,
            color: '#0F382C',
            lineHeight: 1.35,
            minHeight: '2.7em',
            direction: 'rtl',
            textAlign: 'right'
          }}
        >
          {book.title}
        </Typography>

        <Stack direction="row" spacing={0.8} alignItems="center" justify-content="flex-end" sx={{ color: '#D4AF37', mb: 1.5, direction: 'rtl' }}>
          <PersonIcon sx={{ fontSize: 18 }} />
          <Typography variant="body2" sx={{ fontWeight: 600, color: '#4B5563' }}>
            {book.author}
          </Typography>
        </Stack>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            lineHeight: 1.6,
            mb: 2,
            direction: 'rtl',
            textAlign: 'right'
          }}
        >
          {book.description}
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        {/* Stats Badges */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack direction="row" spacing={1.5}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#0F382C' }}>
              <MenuBookIcon sx={{ fontSize: 16, color: '#D4AF37' }} />
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                {book.chaptersCount || 0} Chapters
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#0F382C' }}>
              <TopicIcon sx={{ fontSize: 16, color: '#D4AF37' }} />
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                {book.topicsCount || 0} Topics
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button
          variant="contained"
          color="primary"
          fullWidth
          startIcon={<AutoStoriesIcon />}
          onClick={() => navigate(`/books/${book.id}`)}
          sx={{
            borderRadius: 2,
            py: 1,
            fontWeight: 700,
            fontSize: '0.95rem',
            bgcolor: '#0F382C',
            '&:hover': { bgcolor: '#0B2920' }
          }}
        >
          Read & Explore Kitab
        </Button>
      </CardActions>
    </Card>
  );
};
