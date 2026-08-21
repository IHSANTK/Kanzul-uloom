import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Paper,
  InputBase,
  IconButton,
  Box,
  Typography,
  Chip,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ClickAwayListener
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import HistoryIcon from '@mui/icons-material/History';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { searchApi } from '../../api/searchApi';

export const SearchBar = ({ fullWidth = true, placeholder = "ابحث عن كتاب، فصل، موضوع، أو كلمة داخل النصوص...", size = "medium" }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [openSuggestions, setOpenSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState(['العلم', 'النية', 'التوبة', 'رياض الصالحين']);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    if (query.trim().length >= 2) {
      searchApi.getSuggestions(query).then(res => {
        if (active) {
          setSuggestions(res);
          setOpenSuggestions(res.length > 0);
        }
      });
    } else {
      setSuggestions([]);
      setOpenSuggestions(false);
    }
    return () => { active = false; };
  }, [query]);

  const handleSearchSubmit = (searchTerm = query) => {
    if (!searchTerm || !searchTerm.trim()) return;
    const finalTerm = searchTerm.trim();
    
    // Save to recent searches
    setRecentSearches(prev => {
      const filtered = prev.filter(s => s !== finalTerm);
      return [finalTerm, ...filtered].slice(0, 5);
    });

    setOpenSuggestions(false);
    navigate(`/search?q=${encodeURIComponent(finalTerm)}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearchSubmit();
    }
  };

  return (
    <ClickAwayListener onClickAway={() => setOpenSuggestions(false)}>
      <Box sx={{ position: 'relative', width: fullWidth ? '100%' : 'auto' }}>
        <Paper
          elevation={4}
          sx={{
            p: '4px 12px',
            display: 'flex',
            alignItems: 'center',
            borderRadius: 3,
            border: '2px solid #D4AF37',
            bgcolor: '#FFFFFF',
            boxShadow: '0 8px 30px rgba(15, 56, 44, 0.12)',
            height: size === 'large' ? 60 : 50
          }}
        >
          <IconButton
            onClick={() => handleSearchSubmit()}
            sx={{ p: '10px', color: '#0F382C' }}
            aria-label="search"
          >
            <SearchIcon sx={{ fontSize: size === 'large' ? 30 : 24 }} />
          </IconButton>
          
          <InputBase
            sx={{
              ml: 1,
              flex: 1,
              fontFamily: '"Noto Naskh Arabic", sans-serif',
              fontSize: size === 'large' ? '1.15rem' : '1rem',
              color: '#0F382C'
            }}
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => {
              if (suggestions.length > 0) setOpenSuggestions(true);
            }}
            onKeyDown={handleKeyDown}
          />

          {query && (
            <IconButton onClick={() => setQuery('')} sx={{ p: '8px', color: '#94A3B8' }}>
              <ClearIcon />
            </IconButton>
          )}

          <Chip
            icon={<AutoAwesomeIcon sx={{ fontSize: '14px !important', color: '#0F382C' }} />}
            label="بحث شمول"
            size="small"
            sx={{
              bgcolor: 'rgba(212, 175, 55, 0.2)',
              color: '#0F382C',
              fontWeight: 700,
              fontSize: '0.75rem',
              display: { xs: 'none', sm: 'inline-flex' }
            }}
          />
        </Paper>

        {/* Recent Search Quick Tags below bar if empty query */}
        {!query && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1.5, flexWrap: 'wrap' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#64748B' }}>
              <HistoryIcon sx={{ fontSize: 16 }} />
              <Typography variant="caption" sx={{ fontWeight: 600 }}>أبرز البحوث:</Typography>
            </Box>
            {recentSearches.map(tag => (
              <Chip
                key={tag}
                label={tag}
                size="small"
                onClick={() => {
                  setQuery(tag);
                  handleSearchSubmit(tag);
                }}
                sx={{
                  bgcolor: 'rgba(15, 56, 44, 0.06)',
                  color: '#0F382C',
                  cursor: 'pointer',
                  fontWeight: 500,
                  '&:hover': {
                    bgcolor: 'rgba(212, 175, 55, 0.25)'
                  }
                }}
              />
            ))}
          </Box>
        )}

        {/* Live Auto-complete Suggestions Dropdown */}
        {openSuggestions && suggestions.length > 0 && (
          <Paper
            elevation={8}
            sx={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              mt: 1,
              zIndex: 1400,
              borderRadius: 2,
              overflow: 'hidden',
              border: '1px solid rgba(15, 56, 44, 0.15)'
            }}
          >
            <List disablePadding>
              {suggestions.map((item, idx) => (
                <ListItem key={idx} disablePadding>
                  <ListItemButton
                    onClick={() => {
                      setQuery(item);
                      handleSearchSubmit(item);
                    }}
                    sx={{ py: 1.2, px: 2 }}
                  >
                    <SearchIcon sx={{ color: '#D4AF37', ml: 1.5, fontSize: 20 }} />
                    <ListItemText
                      primary={item}
                      primaryTypographyProps={{
                        fontWeight: 600,
                        fontFamily: '"Noto Naskh Arabic", sans-serif',
                        color: '#0F382C'
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Paper>
        )}
      </Box>
    </ClickAwayListener>
  );
};
