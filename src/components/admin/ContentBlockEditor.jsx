import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  IconButton,
  TextField,
  Stack,
  Chip,
  Tooltip
} from '@mui/material';
import ArticleIcon from '@mui/icons-material/Article';
import ImageIcon from '@mui/icons-material/Image';
import AudioFileIcon from '@mui/icons-material/AudioFile';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import DeleteIcon from '@mui/icons-material/Delete';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import TitleIcon from '@mui/icons-material/Title';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import { AudioPlayerBlock } from '../reading/AudioPlayerBlock';
import { mediaApi } from '../../api/mediaApi';
import { useNotification } from '../../context/NotificationContext';

export const ContentBlockEditor = ({ blocks = [], onChange }) => {
  const { showNotification } = useNotification();

  const handleAddBlock = (type) => {
    const newBlock = {
      id: `blk-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      type,
      ...(type === 'text' ? { content: '<p>اكتب نص الموضوع هنا...</p>', alignment: 'rtl' } : {}),
      ...(type === 'image' ? { url: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1200&q=80', caption: 'صورة توضيحية للموضوع', altText: 'صورة توضيحية' } : {}),
      ...(type === 'audio' ? { url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=arabic-oriental-relaxing-113576.mp3', title: 'تسجيل صَوتي تعليمي', duration: '03:30' } : {})
    };

    onChange([...blocks, newBlock]);
  };

  const handleUpdateBlock = (index, updatedFields) => {
    const newBlocks = [...blocks];
    newBlocks[index] = { ...newBlocks[index], ...updatedFields };
    onChange(newBlocks);
  };

  const handleRemoveBlock = (index) => {
    const newBlocks = blocks.filter((_, i) => i !== index);
    onChange(newBlocks);
  };

  const handleMoveBlock = (index, direction) => {
    if ((direction === -1 && index === 0) || (direction === 1 && index === blocks.length - 1)) return;
    const newBlocks = [...blocks];
    const targetIndex = index + direction;
    const temp = newBlocks[index];
    newBlocks[index] = newBlocks[targetIndex];
    newBlocks[targetIndex] = temp;
    onChange(newBlocks);
  };

  const handleFileUpload = async (index, file, type) => {
    try {
      showNotification('Uploading file...', 'info');
      const uploaded = await mediaApi.uploadFile(file, type);
      if (type === 'image') {
        handleUpdateBlock(index, { url: uploaded.url });
      } else if (type === 'audio') {
        handleUpdateBlock(index, { url: uploaded.url, title: file.name });
      }
      showNotification('Media file uploaded successfully!', 'success');
    } catch (err) {
      showNotification('Upload failed', 'error');
    }
  };

  // Helper for insertion toolbar in Rich Text
  const insertTextMarkup = (index, tag) => {
    const block = blocks[index];
    let newContent = block.content || '';
    if (tag === 'bold') newContent += ' <strong>نص عريض</strong> ';
    if (tag === 'italic') newContent += ' <em>نص مائل</em> ';
    if (tag === 'h3') newContent += ' <h3>عنوان فرعي جديد</h3> ';
    if (tag === 'ul') newContent += ' <ul><li>عنصر قائمة أول</li><li>عنصر قائمة ثانٍ</li></ul> ';
    if (tag === 'quote') newContent += ' <blockquote>نص اقتباس مبارك...</blockquote> ';

    handleUpdateBlock(index, { content: newContent });
  };

  return (
    <Box>
      <Typography variant="h6" color="#0F382C" fontWeight={800} sx={{ mb: 2 }}>
        🧩 Topic Content Blocks Builder
      </Typography>

      {blocks.length === 0 ? (
        <Paper
          elevation={0}
          sx={{
            p: 4,
            textAlign: 'center',
            borderRadius: 3,
            border: '2px dashed rgba(15, 56, 44, 0.2)',
            bgcolor: 'rgba(15, 56, 44, 0.02)',
            mb: 3
          }}
        >
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            No content blocks added yet. Use the action buttons below to add text blocks, images, or audio recitations.
          </Typography>
        </Paper>
      ) : (
        <Stack spacing={3} sx={{ mb: 4 }}>
          {blocks.map((block, idx) => (
            <Paper
              key={block.id || idx}
              elevation={2}
              sx={{
                p: 3,
                borderRadius: 3,
                border: '1px solid rgba(15, 56, 44, 0.15)',
                borderLeft: `6px solid ${
                  block.type === 'text' ? '#0F382C' : block.type === 'image' ? '#D4AF37' : '#1E40AF'
                }`,
                position: 'relative'
              }}
            >
              {/* Block Header & Action Controls */}
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Chip
                    icon={
                      block.type === 'text' ? <ArticleIcon fontSize="small" /> :
                      block.type === 'image' ? <ImageIcon fontSize="small" /> : <AudioFileIcon fontSize="small" />
                    }
                    label={`Block ${idx + 1}: ${
                      block.type === 'text' ? 'Arabic Text Block' :
                      block.type === 'image' ? 'Image Illustration' : 'Audio Recitation'
                    }`}
                    sx={{
                      bgcolor:
                        block.type === 'text' ? 'rgba(15, 56, 44, 0.1)' :
                        block.type === 'image' ? 'rgba(212, 175, 55, 0.2)' : 'rgba(30, 64, 175, 0.1)',
                      color:
                        block.type === 'text' ? '#0F382C' :
                        block.type === 'image' ? '#0F382C' : '#1E40AF',
                      fontWeight: 700
                    }}
                  />
                </Stack>

                <Stack direction="row" spacing={0.5}>
                  <Tooltip title="Move Block Up">
                    <span>
                      <IconButton size="small" onClick={() => handleMoveBlock(idx, -1)} disabled={idx === 0}>
                        <ArrowUpwardIcon fontSize="small" />
                      </IconButton>
                    </span>
                  </Tooltip>

                  <Tooltip title="Move Block Down">
                    <span>
                      <IconButton size="small" onClick={() => handleMoveBlock(idx, 1)} disabled={idx === blocks.length - 1}>
                        <ArrowDownwardIcon fontSize="small" />
                      </IconButton>
                    </span>
                  </Tooltip>

                  <Tooltip title="Delete Block">
                    <IconButton size="small" onClick={() => handleRemoveBlock(idx)} sx={{ color: '#DC2626' }}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Box>

              {/* Block Content Editor depending on type */}
              {block.type === 'text' && (
                <Box>
                  <Paper variant="outlined" sx={{ p: 1, mb: 1, display: 'flex', gap: 0.5, bgcolor: '#FAF8F5' }}>
                    <Tooltip title="Bold Markup">
                      <IconButton size="small" onClick={() => insertTextMarkup(idx, 'bold')}>
                        <FormatBoldIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Italic Markup">
                      <IconButton size="small" onClick={() => insertTextMarkup(idx, 'italic')}>
                        <FormatItalicIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Heading H3">
                      <IconButton size="small" onClick={() => insertTextMarkup(idx, 'h3')}>
                        <TitleIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Bulleted List">
                      <IconButton size="small" onClick={() => insertTextMarkup(idx, 'ul')}>
                        <FormatListBulletedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Quote Block">
                      <IconButton size="small" onClick={() => insertTextMarkup(idx, 'quote')}>
                        <FormatQuoteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Paper>

                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    value={block.content || ''}
                    onChange={(e) => handleUpdateBlock(idx, { content: e.target.value })}
                    placeholder="Enter Arabic text or HTML content here..."
                    helperText="Enter text or raw HTML tags. Text will be rendered with Arabic RTL alignment."
                    inputProps={{ dir: 'rtl' }}
                  />
                </Box>
              )}

              {block.type === 'image' && (
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3, alignItems: 'center' }}>
                  <Box sx={{ width: 180, height: 120, borderRadius: 2, overflow: 'hidden', border: '1px solid #CBD5E1', flexShrink: 0 }}>
                    <img src={block.url} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </Box>

                  <Box sx={{ flexGrow: 1, width: '100%' }}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Image URL"
                      value={block.url || ''}
                      onChange={(e) => handleUpdateBlock(idx, { url: e.target.value })}
                      sx={{ mb: 1.5 }}
                    />
                    <TextField
                      fullWidth
                      size="small"
                      label="Image Caption (وصف الصورة بالعربية)"
                      value={block.caption || ''}
                      onChange={(e) => handleUpdateBlock(idx, { caption: e.target.value })}
                      inputProps={{ dir: 'rtl' }}
                      sx={{ mb: 1.5 }}
                    />

                    <Button
                      variant="outlined"
                      component="label"
                      size="small"
                      startIcon={<CloudUploadIcon />}
                    >
                      Upload Local Image File
                      <input
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files[0]) handleFileUpload(idx, e.target.files[0], 'image');
                        }}
                      />
                    </Button>
                  </Box>
                </Box>
              )}

              {block.type === 'audio' && (
                <Box>
                  <TextField
                    fullWidth
                    size="small"
                    label="Audio Track Title"
                    value={block.title || ''}
                    onChange={(e) => handleUpdateBlock(idx, { title: e.target.value })}
                    sx={{ mb: 1.5 }}
                  />
                  <TextField
                    fullWidth
                    size="small"
                    label="Audio File Direct URL (MP3/WAV)"
                    value={block.url || ''}
                    onChange={(e) => handleUpdateBlock(idx, { url: e.target.value })}
                    sx={{ mb: 1.5 }}
                  />

                  <Box sx={{ mb: 2 }}>
                    <AudioPlayerBlock audioUrl={block.url} title={block.title} />
                  </Box>

                  <Button
                    variant="outlined"
                    component="label"
                    size="small"
                    startIcon={<CloudUploadIcon />}
                  >
                    Upload Local Audio File
                    <input
                      type="file"
                      hidden
                      accept="audio/*"
                      onChange={(e) => {
                        if (e.target.files[0]) handleFileUpload(idx, e.target.files[0], 'audio');
                      }}
                    />
                  </Button>
                </Box>
              )}
            </Paper>
          ))}
        </Stack>
      )}

      {/* Add Content Toolbar */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: 3,
          bgcolor: 'rgba(15, 56, 44, 0.05)',
          border: '1px solid rgba(15, 56, 44, 0.15)',
          textAlign: 'center'
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: 700, color: '#0F382C', mb: 1.5 }}>
          Add New Block to Topic Sequence:
        </Typography>

        <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" gap={1}>
          <Button
            variant="contained"
            color="primary"
            startIcon={<ArticleIcon />}
            onClick={() => handleAddBlock('text')}
            sx={{ bgcolor: '#0F382C', fontWeight: 700 }}
          >
            + Add Text Block
          </Button>

          <Button
            variant="contained"
            color="secondary"
            startIcon={<ImageIcon />}
            onClick={() => handleAddBlock('image')}
            sx={{ bgcolor: '#D4AF37', color: '#0F382C', fontWeight: 700, '&:hover': { bgcolor: '#C5A059' } }}
          >
            + Add Image Block
          </Button>

          <Button
            variant="contained"
            sx={{ bgcolor: '#1E40AF', color: '#FFFFFF', fontWeight: 700, '&:hover': { bgcolor: '#1E3A8A' } }}
            startIcon={<AudioFileIcon />}
            onClick={() => handleAddBlock('audio')}
          >
            + Add Audio Block
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};
