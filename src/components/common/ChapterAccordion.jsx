import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Chip,
  Stack,
  Divider
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TopicIcon from '@mui/icons-material/Topic';
import ArticleIcon from '@mui/icons-material/Article';
import ImageIcon from '@mui/icons-material/Image';
import AudioFileIcon from '@mui/icons-material/AudioFile';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export const ChapterAccordion = ({ chapter, topics = [], defaultExpanded = false }) => {
  const navigate = useNavigate();

  return (
    <Accordion
      defaultExpanded={defaultExpanded}
      sx={{
        mb: 2,
        borderRadius: '12px !important',
        border: '1px solid rgba(15, 56, 44, 0.12)',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(15, 56, 44, 0.03)',
        '&:before': { display: 'none' },
        '&.Mui-expanded': {
          borderColor: '#D4AF37'
        }
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon sx={{ color: '#0F382C' }} />}
        sx={{
          bgcolor: 'rgba(15, 56, 44, 0.03)',
          px: 3,
          py: 1,
          '&.Mui-expanded': {
            bgcolor: 'rgba(15, 56, 44, 0.07)'
          }
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%', pr: 1 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              bgcolor: '#0F382C',
              color: '#D4AF37',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '0.95rem'
            }}
          >
            {chapter.order || 1}
          </Box>
          
          <Box sx={{ flexGrow: 1 }}>
            <Typography
              variant="h6"
              sx={{
                fontFamily: '"Amiri", serif',
                fontWeight: 700,
                color: '#0F382C',
                lineHeight: 1.3,
                dir: 'rtl',
                textAlign: 'right'
              }}
            >
              {chapter.title}
            </Typography>
            {chapter.description && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.3, dir: 'rtl', textAlign: 'right' }}>
                {chapter.description}
              </Typography>
            )}
          </Box>

          <Chip
            icon={<TopicIcon sx={{ fontSize: '14px !important', color: '#0F382C' }} />}
            label={`${topics.length} Topics`}
            size="small"
            sx={{
              bgcolor: '#FFFFFF',
              borderColor: 'rgba(15, 56, 44, 0.2)',
              fontWeight: 700,
              color: '#0F382C',
              display: { xs: 'none', sm: 'inline-flex' }
            }}
            variant="outlined"
          />
        </Box>
      </AccordionSummary>

      <AccordionDetails sx={{ p: 0 }}>
        {topics.length === 0 ? (
          <Box sx={{ p: 3, textAlign: 'center', color: '#94A3B8' }}>
            <Typography variant="body2">No published topics in this chapter yet.</Typography>
          </Box>
        ) : (
          <List disablePadding>
            {topics.map((topic, idx) => {
              // Count block types in topic
              const textCount = topic.blocks?.filter(b => b.type === 'text').length || 0;
              const imageCount = topic.blocks?.filter(b => b.type === 'image').length || 0;
              const audioCount = topic.blocks?.filter(b => b.type === 'audio').length || 0;

              return (
                <React.Fragment key={topic.id}>
                  {idx > 0 && <Divider component="li" />}
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() => navigate(`/topics/${topic.id}`)}
                      sx={{
                        py: 2,
                        px: 3,
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          bgcolor: 'rgba(212, 175, 55, 0.08)',
                          transform: 'translateX(4px)'
                        }
                      }}
                    >
                      <ListItemIcon sx={{ color: '#D4AF37', minWidth: 36 }}>
                        <TopicIcon />
                      </ListItemIcon>

                      <ListItemText
                        primary={topic.title}
                        secondary={topic.description}
                        primaryTypographyProps={{
                          fontWeight: 700,
                          color: '#0F382C',
                          fontFamily: '"Amiri", serif',
                          fontSize: '1.05rem',
                          dir: 'rtl',
                          textAlign: 'right'
                        }}
                        secondaryTypographyProps={{
                          fontSize: '0.85rem',
                          dir: 'rtl',
                          textAlign: 'right'
                        }}
                      />

                      {/* Content block type pills */}
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ ml: 2 }}>
                        {textCount > 0 && (
                          <Chip
                            icon={<ArticleIcon sx={{ fontSize: 14 }} />}
                            label={textCount}
                            size="small"
                            sx={{ height: 22, fontSize: '0.72rem', bgcolor: 'rgba(15, 56, 44, 0.08)' }}
                          />
                        )}
                        {imageCount > 0 && (
                          <Chip
                            icon={<ImageIcon sx={{ fontSize: 14 }} />}
                            label={imageCount}
                            size="small"
                            sx={{ height: 22, fontSize: '0.72rem', bgcolor: 'rgba(212, 175, 55, 0.15)', color: '#0F382C' }}
                          />
                        )}
                        {audioCount > 0 && (
                          <Chip
                            icon={<AudioFileIcon sx={{ fontSize: 14 }} />}
                            label={audioCount}
                            size="small"
                            sx={{ height: 22, fontSize: '0.72rem', bgcolor: 'rgba(30, 64, 175, 0.1)', color: '#1E40AF' }}
                          />
                        )}
                        <ArrowForwardIcon sx={{ color: '#0F382C' }} />
                      </Stack>
                    </ListItemButton>
                  </ListItem>
                </React.Fragment>
              );
            })}
          </List>
        )}
      </AccordionDetails>
    </Accordion>
  );
};
