import React, { useState } from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Chip,
  Tooltip,
  Divider,
  Menu,
  MenuItem
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import SearchIcon from '@mui/icons-material/Search';
import HomeIcon from '@mui/icons-material/Home';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import InfoIcon from '@mui/icons-material/Info';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import DashboardIcon from '@mui/icons-material/Dashboard';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import { useAuth } from '../../context/AuthContext';
import { useReadingSettings } from '../../context/ReadingSettingsContext';

export const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const { readingMode, setReadingMode } = useReadingSettings();
  const navigate = useNavigate();
  const location = useLocation();

  const [anchorEl, setAnchorEl] = useState(null);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const toggleThemeMode = () => {
    setReadingMode(readingMode === 'dark' ? 'light' : 'dark');
  };

  const navItems = [
    { label: 'Home', path: '/', icon: <HomeIcon /> },
    { label: 'All Kitabs', path: '/books', icon: <MenuBookIcon /> },
    { label: 'Global Search', path: '/search', icon: <SearchIcon /> },
    { label: 'About Platform', path: '/about', icon: <InfoIcon /> },
  ];

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'left', width: 280, pt: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 2 }}>
        <AutoStoriesIcon sx={{ color: '#0F382C', fontSize: 32 }} />
        <Typography variant="h5" sx={{ fontWeight: 800, color: '#0F382C' }}>
          Kanz al-Ulūm
        </Typography>
      </Box>
      <Divider sx={{ mb: 2 }} />
      <List>
        {navItems.map((item) => (
          <ListItem key={item.path} disablePadding>
            <ListItemButton
              component={RouterLink}
              to={item.path}
              selected={location.pathname === item.path}
              sx={{
                textAlign: 'left',
                '&.Mui-selected': {
                  bgcolor: 'rgba(15, 56, 44, 0.08)',
                  borderLeft: '4px solid #0F382C'
                }
              }}
            >
              <ListItemIcon sx={{ color: '#0F382C', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontWeight: 700, color: '#0F382C' }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider sx={{ my: 2 }} />
      <Box sx={{ px: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {isAdmin ? (
          <Button
            variant="contained"
            color="primary"
            startIcon={<DashboardIcon />}
            onClick={() => navigate('/admin/dashboard')}
            fullWidth
            sx={{ bgcolor: '#0F382C', fontWeight: 800 }}
          >
            Admin Dashboard
          </Button>
        ) : (
          <Button
            variant="contained"
            color="primary"
            startIcon={<AdminPanelSettingsIcon />}
            onClick={() => navigate('/admin/login')}
            fullWidth
            sx={{ bgcolor: '#0F382C', fontWeight: 800 }}
          >
            Sign In / Register
          </Button>
        )}
      </Box>
    </Box>
  );

  return (
    <AppBar
      position="sticky"
      elevation={1}
      sx={{
        bgcolor: '#FFFFFF',
        color: '#0F382C',
        borderBottom: '1px solid rgba(15, 56, 44, 0.12)',
        boxShadow: '0 4px 20px rgba(15, 56, 44, 0.05)'
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', height: 74 }}>
          {/* Logo & Title */}
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              textDecoration: 'none',
              color: 'inherit'
            }}
          >
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                bgcolor: 'rgba(15, 56, 44, 0.08)',
                border: '2px solid #D4AF37',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <AutoStoriesIcon sx={{ color: '#0F382C', fontSize: 26 }} />
            </Box>
            <Box>
              <Typography
                variant="h5"
                component="div"
                sx={{
                  fontWeight: 800,
                  color: '#0F382C',
                  lineHeight: 1.1,
                  letterSpacing: 0.5,
                  fontFamily: '"Outfit", sans-serif'
                }}
              >
                Kanz al-Ulūm
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: '#D4AF37',
                  letterSpacing: 1,
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  display: 'block'
                }}
              >
                DIGITAL KNOWLEDGE PLATFORM
              </Typography>
            </Box>
          </Box>

          {/* Desktop Nav Links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Button
                  key={item.path}
                  component={RouterLink}
                  to={item.path}
                  startIcon={item.icon}
                  sx={{
                    color: isActive ? '#0F382C' : '#475569',
                    fontWeight: isActive ? 800 : 600,
                    fontSize: '0.95rem',
                    px: 2,
                    py: 1,
                    position: 'relative',
                    '&:hover': {
                      color: '#0F382C',
                      bgcolor: 'rgba(15, 56, 44, 0.04)'
                    },
                    '&::after': isActive ? {
                      content: '""',
                      position: 'absolute',
                      bottom: 4,
                      left: 16,
                      right: 16,
                      height: 3,
                      bgcolor: '#D4AF37',
                      borderRadius: 1.5
                    } : {}
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Box>

          {/* Controls & Account Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Tooltip title={readingMode === 'dark' ? 'Light Mode' : 'Dark Mode'}>
              <IconButton onClick={toggleThemeMode} sx={{ color: '#0F382C' }}>
                {readingMode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
            </Tooltip>

            {isAdmin ? (
              <Chip
                icon={<DashboardIcon sx={{ color: '#0F382C !important' }} />}
                label="Admin Portal"
                onClick={() => navigate('/admin/dashboard')}
                sx={{
                  bgcolor: 'rgba(15, 56, 44, 0.08)',
                  color: '#0F382C',
                  borderColor: '#0F382C',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: { xs: 'none', sm: 'inline-flex' }
                }}
                variant="outlined"
              />
            ) : user && user.name !== 'Guest Reader' ? (
              <Chip
                icon={<PersonIcon sx={{ color: '#0F382C !important' }} />}
                label={`User: ${user.name}`}
                onClick={(e) => setAnchorEl(e.currentTarget)}
                sx={{
                  bgcolor: 'rgba(15, 56, 44, 0.08)',
                  color: '#0F382C',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              />
            ) : (
              <Button
                variant="contained"
                startIcon={<AdminPanelSettingsIcon />}
                onClick={() => navigate('/admin/login')}
                sx={{
                  bgcolor: '#0F382C',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  px: 2.5,
                  borderRadius: 2,
                  display: { xs: 'none', sm: 'inline-flex' },
                  '&:hover': {
                    bgcolor: '#0B2920'
                  }
                }}
              >
                Sign In / Register
              </Button>
            )}

            {/* User Dropdown Menu */}
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              PaperProps={{ sx: { borderRadius: 2.5, mt: 1 } }}
            >
              <MenuItem onClick={() => { logout(); setAnchorEl(null); }}>
                <ListItemIcon><LogoutIcon fontSize="small" sx={{ color: '#D97706' }} /></ListItemIcon>
                <Typography fontWeight={700}>Sign Out</Typography>
              </MenuItem>
            </Menu>

            {/* Mobile Menu Icon */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ display: { md: 'none' }, color: '#0F382C' }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile Drawer Navigation */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
      >
        {drawer}
      </Drawer>
    </AppBar>
  );
};
