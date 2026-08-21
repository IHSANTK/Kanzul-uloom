import React from 'react';
import { useLocation, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Collapse,
  Chip
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import TopicIcon from '@mui/icons-material/Topic';
import PermMediaIcon from '@mui/icons-material/PermMedia';
import DraftsIcon from '@mui/icons-material/Drafts';
import SettingsIcon from '@mui/icons-material/Settings';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import ListAltIcon from '@mui/icons-material/ListAlt';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export const AdminSidebar = ({ mobileOpen, onDrawerToggle, drawerWidth = 270 }) => {
  const location = useLocation();
  const { isSuperAdmin } = useAuth();
  const { t } = useLanguage();

  const [openBooks, setOpenBooks] = React.useState(true);
  const [openChapters, setOpenChapters] = React.useState(true);
  const [openTopics, setOpenTopics] = React.useState(true);

  const drawerContent = (
    <Box sx={{ height: '100%', bgcolor: '#0F382C', color: '#FFFFFF', py: 2, display: 'flex', flexDirection: 'column' }}>
      {/* Brand Branding */}
      <Box sx={{ px: 3, mb: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <AutoStoriesIcon sx={{ color: '#D4AF37', fontSize: 32 }} />
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#D4AF37', lineHeight: 1.2 }}>
            Kanz al-Ulūm
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem', fontWeight: 600 }}>
            ADMIN PORTAL
          </Typography>
        </Box>
      </Box>

      {/* Role Badge Indicator */}
      <Box sx={{ px: 3, mb: 2 }}>
        <Chip
          icon={<SupervisorAccountIcon sx={{ color: '#D4AF37 !important', fontSize: '16px' }} />}
          label={isSuperAdmin ? 'Main Admin (Super Admin)' : 'Sub-Admin'}
          size="small"
          sx={{
            bgcolor: 'rgba(212, 175, 55, 0.15)',
            color: '#FFFFFF',
            borderColor: '#D4AF37',
            border: '1px solid #D4AF37',
            fontWeight: 700,
            fontSize: '0.75rem',
            width: '100%',
            justifyContent: 'flex-start',
            px: 1
          }}
        />
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)', mb: 2 }} />

      <Box sx={{ flexGrow: 1, overflowY: 'auto', px: 1.5 }}>
        <List component="nav" disablePadding>
          {/* Dashboard */}
          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              component={RouterLink}
              to="/admin/dashboard"
              selected={location.pathname === '/admin/dashboard'}
              sx={{
                borderRadius: 2,
                '&.Mui-selected': { bgcolor: 'rgba(212, 175, 55, 0.25)', borderLeft: '4px solid #D4AF37' }
              }}
            >
              <ListItemIcon sx={{ color: '#D4AF37', minWidth: 38 }}>
                <DashboardIcon />
              </ListItemIcon>
              <ListItemText primary="Dashboard Overview" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
            </ListItemButton>
          </ListItem>

          {/* Exclusive Super-Admin Option: Sub-Admins Management */}
          {isSuperAdmin && (
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={RouterLink}
                to="/admin/subadmins"
                selected={location.pathname === '/admin/subadmins'}
                sx={{
                  borderRadius: 2,
                  bgcolor: location.pathname === '/admin/subadmins' ? 'rgba(212, 175, 55, 0.25)' : 'rgba(212, 175, 55, 0.08)',
                  borderLeft: location.pathname === '/admin/subadmins' ? '4px solid #D4AF37' : 'none',
                  '&:hover': { bgcolor: 'rgba(212, 175, 55, 0.18)' }
                }}
              >
                <ListItemIcon sx={{ color: '#D4AF37', minWidth: 38 }}>
                  <SupervisorAccountIcon />
                </ListItemIcon>
                <ListItemText primary={t('subAdminsTitle')} primaryTypographyProps={{ fontWeight: 700, fontSize: '0.95rem', color: '#D4AF37' }} />
              </ListItemButton>
            </ListItem>
          )}

          {/* Kitabs (Books) Menu */}
          <ListItemButton onClick={() => setOpenBooks(!openBooks)} sx={{ borderRadius: 2 }}>
            <ListItemIcon sx={{ color: '#D4AF37', minWidth: 38 }}>
              <MenuBookIcon />
            </ListItemIcon>
            <ListItemText primary="Kitabs Management" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
            {openBooks ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openBooks} timeout="auto" unmountOnExit>
            <List component="div" disablePadding sx={{ pl: 3 }}>
              <ListItemButton component={RouterLink} to="/admin/books" selected={location.pathname === '/admin/books'} sx={{ borderRadius: 1.5, py: 0.8 }}>
                <ListItemIcon sx={{ color: '#FFFFFF', minWidth: 30 }}><ListAltIcon fontSize="small" /></ListItemIcon>
                <ListItemText primary="All Kitabs" primaryTypographyProps={{ fontSize: '0.88rem' }} />
              </ListItemButton>
              <ListItemButton component={RouterLink} to="/admin/books/new" selected={location.pathname === '/admin/books/new'} sx={{ borderRadius: 1.5, py: 0.8 }}>
                <ListItemIcon sx={{ color: '#FFFFFF', minWidth: 30 }}><AddCircleIcon fontSize="small" /></ListItemIcon>
                <ListItemText primary="Add New Kitab" primaryTypographyProps={{ fontSize: '0.88rem' }} />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Chapters Menu */}
          <ListItemButton onClick={() => setOpenChapters(!openChapters)} sx={{ borderRadius: 2 }}>
            <ListItemIcon sx={{ color: '#D4AF37', minWidth: 38 }}>
              <ListAltIcon />
            </ListItemIcon>
            <ListItemText primary="Chapters Management" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
            {openChapters ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openChapters} timeout="auto" unmountOnExit>
            <List component="div" disablePadding sx={{ pl: 3 }}>
              <ListItemButton component={RouterLink} to="/admin/chapters" selected={location.pathname === '/admin/chapters'} sx={{ borderRadius: 1.5, py: 0.8 }}>
                <ListItemIcon sx={{ color: '#FFFFFF', minWidth: 30 }}><ListAltIcon fontSize="small" /></ListItemIcon>
                <ListItemText primary="All Chapters" primaryTypographyProps={{ fontSize: '0.88rem' }} />
              </ListItemButton>
              <ListItemButton component={RouterLink} to="/admin/chapters/new" selected={location.pathname === '/admin/chapters/new'} sx={{ borderRadius: 1.5, py: 0.8 }}>
                <ListItemIcon sx={{ color: '#FFFFFF', minWidth: 30 }}><AddCircleIcon fontSize="small" /></ListItemIcon>
                <ListItemText primary="Add New Chapter" primaryTypographyProps={{ fontSize: '0.88rem' }} />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Topics Menu */}
          <ListItemButton onClick={() => setOpenTopics(!openTopics)} sx={{ borderRadius: 2 }}>
            <ListItemIcon sx={{ color: '#D4AF37', minWidth: 38 }}>
              <TopicIcon />
            </ListItemIcon>
            <ListItemText primary="Topics & Content" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
            {openTopics ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openTopics} timeout="auto" unmountOnExit>
            <List component="div" disablePadding sx={{ pl: 3 }}>
              <ListItemButton component={RouterLink} to="/admin/topics" selected={location.pathname === '/admin/topics'} sx={{ borderRadius: 1.5, py: 0.8 }}>
                <ListItemIcon sx={{ color: '#FFFFFF', minWidth: 30 }}><ListAltIcon fontSize="small" /></ListItemIcon>
                <ListItemText primary="All Topics" primaryTypographyProps={{ fontSize: '0.88rem' }} />
              </ListItemButton>
              <ListItemButton component={RouterLink} to="/admin/topics/new" selected={location.pathname === '/admin/topics/new'} sx={{ borderRadius: 1.5, py: 0.8 }}>
                <ListItemIcon sx={{ color: '#FFFFFF', minWidth: 30 }}><AddCircleIcon fontSize="small" /></ListItemIcon>
                <ListItemText primary="Create Topic Block" primaryTypographyProps={{ fontSize: '0.88rem' }} />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Media & Audio */}
          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton component={RouterLink} to="/admin/media" selected={location.pathname === '/admin/media'} sx={{ borderRadius: 2 }}>
              <ListItemIcon sx={{ color: '#D4AF37', minWidth: 38 }}><PermMediaIcon /></ListItemIcon>
              <ListItemText primary="Media & Audio Tracks" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
            </ListItemButton>
          </ListItem>

          {/* Drafts */}
          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton component={RouterLink} to="/admin/topics?filter=draft" selected={location.pathname.includes('filter=draft')} sx={{ borderRadius: 2 }}>
              <ListItemIcon sx={{ color: '#D4AF37', minWidth: 38 }}><DraftsIcon /></ListItemIcon>
              <ListItemText primary="Unpublished Drafts" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
            </ListItemButton>
          </ListItem>

          {/* Settings */}
          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton component={RouterLink} to="/admin/settings" selected={location.pathname === '/admin/settings'} sx={{ borderRadius: 2 }}>
              <ListItemIcon sx={{ color: '#D4AF37', minWidth: 38 }}><SettingsIcon /></ListItemIcon>
              <ListItemText primary="Platform Settings" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>

      {/* Footer link to public website */}
      <Box sx={{ px: 2, pt: 2, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
        <ListItemButton component={RouterLink} to="/" sx={{ borderRadius: 2, bgcolor: 'rgba(255,255,255,0.08)' }}>
          <ListItemText primary="🌐 View Public Site" primaryTypographyProps={{ textAlign: 'center', fontWeight: 700, fontSize: '0.9rem' }} />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box component="nav" sx={{ width: { lg: drawerWidth }, flexShrink: { lg: 0 } }}>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth }
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Permanent Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', lg: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: '1px solid rgba(15, 56, 44, 0.1)' }
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};
