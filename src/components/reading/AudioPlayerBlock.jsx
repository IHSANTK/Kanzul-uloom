import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Slider,
  Stack,
  Chip,
  Menu,
  MenuItem,
  Tooltip
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import SpeedIcon from '@mui/icons-material/Speed';
import HeadphonesIcon from '@mui/icons-material/Headphones';

export const AudioPlayerBlock = ({
  audioUrl,
  title = 'Audio Recitation',
  reciter = '',
  autoPlay = false
}) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.9);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);

  const [speedMenuAnchor, setSpeedMenuAnchor] = useState(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [audioUrl]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(err => console.error('Audio play error:', err));
    }
  };

  const handleSeek = (_, newValue) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = newValue;
    setCurrentTime(newValue);
  };

  const handleVolumeChange = (_, newValue) => {
    const audio = audioRef.current;
    if (!audio) return;
    setVolume(newValue);
    audio.volume = newValue;
    if (newValue === 0) setIsMuted(true);
    else setIsMuted(false);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMuted) {
      audio.volume = volume || 0.8;
      setIsMuted(false);
    } else {
      audio.volume = 0;
      setIsMuted(true);
    }
  };

  const handleSpeedChange = (rate) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = rate;
    setPlaybackRate(rate);
    setSpeedMenuAnchor(null);
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds === 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (!audioUrl) return null;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 3,
        bgcolor: '#0F382C',
        color: '#FFFFFF',
        border: '1px solid rgba(212, 175, 55, 0.4)',
        boxShadow: '0 8px 24px rgba(15, 56, 44, 0.15)',
        my: 2
      }}
    >
      <audio ref={audioRef} src={audioUrl} preload="metadata" />

      {/* Title & Info Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5, flexWrap: 'wrap', gap: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <GraphicEqIcon sx={{ color: '#D4AF37', animation: isPlaying ? 'pulse 1.5s infinite' : 'none' }} />
          <Box>
            <Typography variant="subtitle1" fontWeight={700} sx={{ color: '#FFFFFF', lineHeight: 1.2 }}>
              {title}
            </Typography>
            {reciter && (
              <Typography variant="caption" sx={{ color: '#D4AF37', fontWeight: 600 }}>
                Reciter: {reciter}
              </Typography>
            )}
          </Box>
        </Box>

        <Chip
          icon={<HeadphonesIcon sx={{ color: '#0F382C !important', fontSize: '16px' }} />}
          label={isPlaying ? 'Now Playing' : 'Audio Track'}
          size="small"
          sx={{ bgcolor: '#D4AF37', color: '#0F382C', fontWeight: 700 }}
        />
      </Box>

      {/* Main Controls Row */}
      <Stack direction="row" spacing={2} alignItems="center">
        {/* Play/Pause Button */}
        <IconButton
          onClick={togglePlay}
          sx={{
            width: 48,
            height: 48,
            bgcolor: '#D4AF37',
            color: '#0F382C',
            '&:hover': { bgcolor: '#F3E5AB' }
          }}
        >
          {isPlaying ? <PauseIcon fontSize="large" /> : <PlayArrowIcon fontSize="large" />}
        </IconButton>

        {/* Time & Progress Slider */}
        <Box sx={{ flexGrow: 1 }}>
          <Slider
            size="small"
            value={currentTime}
            max={duration || 100}
            onChange={handleSeek}
            sx={{
              color: '#D4AF37',
              '& .MuiSlider-thumb': {
                width: 14,
                height: 14,
                '&:hover, &.Mui-focusVisible': {
                  boxShadow: '0px 0px 0px 8px rgba(212, 175, 55, 0.2)'
                }
              },
              '& .MuiSlider-rail': {
                opacity: 0.3,
                bgcolor: '#FFFFFF'
              }
            }}
          />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: -0.5 }}>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'monospace' }}>
              {formatTime(currentTime)}
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'monospace' }}>
              {formatTime(duration)}
            </Typography>
          </Box>
        </Box>

        {/* Playback Speed Control */}
        <Tooltip title="Playback Speed">
          <IconButton
            onClick={(e) => setSpeedMenuAnchor(e.currentTarget)}
            size="small"
            sx={{ color: '#D4AF37', border: '1px solid rgba(212, 175, 55, 0.3)', borderRadius: 1.5, px: 1 }}
          >
            <SpeedIcon fontSize="small" sx={{ mr: 0.5 }} />
            <Typography variant="caption" fontWeight={700}>
              {playbackRate}x
            </Typography>
          </IconButton>
        </Tooltip>
        <Menu
          anchorEl={speedMenuAnchor}
          open={Boolean(speedMenuAnchor)}
          onClose={() => setSpeedMenuAnchor(null)}
          PaperProps={{ sx: { bgcolor: '#0F382C', color: '#FFFFFF', border: '1px solid #D4AF37' } }}
        >
          {[0.75, 1, 1.25, 1.5, 2].map((rate) => (
            <MenuItem key={rate} onClick={() => handleSpeedChange(rate)} selected={playbackRate === rate}>
              {rate}x Speed
            </MenuItem>
          ))}
        </Menu>

        {/* Volume Button */}
        <Stack direction="row" spacing={1} alignItems="center" sx={{ display: { xs: 'none', sm: 'flex' }, width: 120 }}>
          <IconButton onClick={toggleMute} size="small" sx={{ color: '#D4AF37' }}>
            {isMuted ? <VolumeOffIcon /> : <VolumeUpIcon />}
          </IconButton>
          <Slider
            size="small"
            value={isMuted ? 0 : volume}
            max={1}
            step={0.05}
            onChange={handleVolumeChange}
            sx={{ color: '#D4AF37' }}
          />
        </Stack>
      </Stack>
    </Paper>
  );
};
