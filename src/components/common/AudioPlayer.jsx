import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Typography,
  IconButton,
  Slider,
  Stack,
  Paper,
  Chip
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import AudioFileIcon from '@mui/icons-material/AudioFile';

export const AudioPlayer = ({ url, title = 'تسجيل صوتي تعليمي', duration: providedDuration }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);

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
  }, [url]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => console.log('Audio playback error:', err));
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e, newValue) => {
    if (audioRef.current) {
      audioRef.current.currentTime = newValue;
      setCurrentTime(newValue);
    }
  };

  const handleVolumeChange = (e, newValue) => {
    setVolume(newValue);
    if (audioRef.current) {
      audioRef.current.volume = newValue;
      setIsMuted(newValue === 0);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds === 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <Paper
      elevation={2}
      sx={{
        p: 2.5,
        my: 3,
        borderRadius: 3,
        border: '1px solid rgba(212, 175, 55, 0.4)',
        background: 'linear-gradient(135deg, rgba(15, 56, 44, 0.05) 0%, rgba(212, 175, 55, 0.08) 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <audio ref={audioRef} src={url} preload="metadata" />

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              bgcolor: '#0F382C',
              color: '#D4AF37',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <AudioFileIcon fontSize="small" />
          </Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              fontFamily: '"Noto Naskh Arabic", sans-serif',
              color: '#0F382C',
              fontSize: '1.05rem'
            }}
          >
            {title}
          </Typography>
        </Stack>

        <Chip
          icon={<GraphicEqIcon sx={{ fontSize: '16px !important', color: isPlaying ? '#15803D' : '#94A3B8' }} />}
          label={isPlaying ? 'جاري التشغيل...' : (providedDuration || formatTime(duration))}
          size="small"
          sx={{
            bgcolor: isPlaying ? 'rgba(21, 128, 61, 0.15)' : 'rgba(0,0,0,0.05)',
            color: isPlaying ? '#15803D' : '#64748B',
            fontWeight: 700
          }}
        />
      </Box>

      {/* Main Controls & Progress Bar */}
      <Stack direction="row" spacing={2} alignItems="center">
        <IconButton
          onClick={togglePlay}
          sx={{
            bgcolor: '#0F382C',
            color: '#D4AF37',
            width: 48,
            height: 48,
            boxShadow: '0 4px 12px rgba(15, 56, 44, 0.3)',
            '&:hover': {
              bgcolor: '#195242'
            }
          }}
        >
          {isPlaying ? <PauseIcon sx={{ fontSize: 28 }} /> : <PlayArrowIcon sx={{ fontSize: 32 }} />}
        </IconButton>

        <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F382C', minWidth: 42 }}>
          {formatTime(currentTime)}
        </Typography>

        <Slider
          value={currentTime}
          max={duration || 100}
          onChange={handleSeek}
          sx={{
            color: '#0F382C',
            height: 6,
            '& .MuiSlider-thumb': {
              width: 14,
              height: 14,
              backgroundColor: '#D4AF37',
              border: '2px solid #0F382C',
              '&:hover, &.Mui-focusVisible': {
                boxShadow: '0px 0px 0px 8px rgba(212, 175, 55, 0.16)',
              },
            },
            '& .MuiSlider-track': {
              backgroundColor: '#0F382C',
            },
            '& .MuiSlider-rail': {
              backgroundColor: 'rgba(15, 56, 44, 0.2)',
            },
          }}
        />

        <Typography variant="caption" sx={{ fontWeight: 700, color: '#64748B', minWidth: 42 }}>
          {formatTime(duration)}
        </Typography>

        {/* Volume Control */}
        <Stack direction="row" spacing={1} alignItems="center" sx={{ display: { xs: 'none', sm: 'flex' }, width: 120 }}>
          <IconButton size="small" onClick={toggleMute} sx={{ color: '#0F382C' }}>
            {isMuted ? <VolumeOffIcon fontSize="small" /> : <VolumeUpIcon fontSize="small" />}
          </IconButton>
          <Slider
            value={isMuted ? 0 : volume}
            min={0}
            max={1}
            step={0.05}
            onChange={handleVolumeChange}
            size="small"
            sx={{ color: '#0F382C' }}
          />
        </Stack>
      </Stack>
    </Paper>
  );
};
