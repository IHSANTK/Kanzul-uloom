import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Button,
  Avatar,
  Menu,
  MenuItem,
  Chip,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Divider,
  Stack
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import HomeIcon from '@mui/icons-material/Home';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import SecurityIcon from '@mui/icons-material/Security';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import PersonIcon from '@mui/icons-material/Person';
import InfoIcon from '@mui/icons-material/Info';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

export const AdminHeader = ({ onDrawerToggle }) => {
  const { user, isSuperAdmin, isSubAdmin, switchRole, logout } = useAuth();
  const { showNotification } = useNotification();
  const navigate = useNavigate();

  const [roleMenuAnchor, setRoleMenuAnchor] = useState(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    showNotification('Logged out successfully', 'info');
    navigate('/');
  };

  const handleRoleSwitch = async (targetRole) => {
    setRoleMenuAnchor(null);
    await switchRole(targetRole);
    showNotification(`Switched active role to: ${targetRole.toUpperCase()}`, 'success');
    if (targetRole === 'user') {
      navigate('/');
    } else {
      navigate('/admin/dashboard');
    }
  };

  return (
    <AppBar
      position="sticky"
      elevation={1}
      sx={{
        bgcolor: '#FFFFFF',
        color: '#0F382C',
        borderBottom: '1px solid rgba(15, 56, 44, 0.1)'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={onDrawerToggle}
            sx={{ display: { lg: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AutoStoriesIcon sx={{ color: '#D4AF37', fontSize: 28 }} />
            <Typography variant="h6" sx={{ fontFamily: '"Outfit", sans-serif', fontWeight: 700, color: '#0F382C' }}>
              Kanz al-Ulūm Admin Portal
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          {/* Quick Role Switcher Button */}
          <Tooltip title="Quick switch account role for testing">
            <Chip
              icon={<SwapHorizIcon sx={{ color: '#0F382C !important' }} />}
              label={`Role: ${isSuperAdmin ? 'Main Admin' : isSubAdmin ? 'Sub-Admin' : 'User'}`}
              onClick={(e) => setRoleMenuAnchor(e.currentTarget)}
              sx={{
                bgcolor: 'rgba(15, 56, 44, 0.08)',
                color: '#0F382C',
                fontWeight: 700,
                cursor: 'pointer',
                border: '1px solid rgba(15, 56, 44, 0.2)',
                '&:hover': { bgcolor: 'rgba(15, 56, 44, 0.16)' }
              }}
            />
          </Tooltip>

          {/* Role Menu Dropdown */}
          <Menu
            anchorEl={roleMenuAnchor}
            open={Boolean(roleMenuAnchor)}
            onClose={() => setRoleMenuAnchor(null)}
            PaperProps={{ sx: { borderRadius: 2, mt: 1, minWidth: 200 } }}
          >
            <MenuItem onClick={() => handleRoleSwitch('superadmin')} selected={isSuperAdmin}>
              <SecurityIcon sx={{ mr: 1.5, color: '#D4AF37', fontSize: 20 }} />
              Main Admin (Super Admin)
            </MenuItem>
            <MenuItem onClick={() => handleRoleSwitch('subadmin')} selected={isSubAdmin}>
              <SupervisorAccountIcon sx={{ mr: 1.5, color: '#0F382C', fontSize: 20 }} />
              Sub-Admin Account
            </MenuItem>
            <MenuItem onClick={() => handleRoleSwitch('user')}>
              <PersonIcon sx={{ mr: 1.5, color: '#64748B', fontSize: 20 }} />
              Public Reader Mode
            </MenuItem>
          </Menu>

          {/* Public Site Button */}
          <Button
            variant="outlined"
            size="small"
            startIcon={<HomeIcon />}
            onClick={() => navigate('/')}
            sx={{ borderColor: '#0F382C', color: '#0F382C', fontWeight: 600, display: { xs: 'none', sm: 'inline-flex' } }}
          >
            Public Site
          </Button>

          {/* Current Admin User Badge (Click to open profile info) */}
          <Tooltip title="Click to view Account Profile Details">
            <Chip
              avatar={<Avatar sx={{ bgcolor: '#0F382C', color: '#D4AF37', fontWeight: 700 }}>{user?.name?.charAt(0) || 'A'}</Avatar>}
              label={user?.name || 'Admin'}
              onClick={() => setProfileModalOpen(true)}
              sx={{ fontWeight: 700, bgcolor: 'rgba(15, 56, 44, 0.08)', cursor: 'pointer' }}
            />
          </Tooltip>

          {/* Logout Button */}
          <Button
            variant="contained"
            color="error"
            size="small"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            sx={{ fontWeight: 700 }}
          >
            Sign Out
          </Button>
        </Box>
      </Toolbar>

      {/* Admin / Sub-Admin Information Popup Dialog */}
      <Dialog open={profileModalOpen} onClose={() => setProfileModalOpen(false)} maxWidth="xs" fullWidth paperProps={{ sx: { borderRadius: 3.5 } }}>
        <DialogTitle sx={{ bgcolor: '#0F382C', color: '#FFFFFF', py: 2 }}>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <InfoIcon sx={{ color: '#D4AF37' }} />
            <Typography variant="h6" fontWeight={800}>
              Account Profile Information
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Avatar sx={{ width: 64, height: 64, bgcolor: '#0F382C', color: '#D4AF37', fontWeight: 800, fontSize: '1.5rem', mx: 'auto', mb: 1.5 }}>
              {user?.name?.charAt(0) || 'A'}
            </Avatar>
            <Typography variant="h6" fontWeight={800} color="#0F382C">
              {user?.name || 'Admin Account'}
            </Typography>
            <Chip
              label={isSuperAdmin ? 'Main Admin (Super Admin)' : isSubAdmin ? 'Sub-Admin Account' : 'Public User'}
              color={isSuperAdmin ? 'secondary' : 'primary'}
              size="small"
              sx={{ fontWeight: 800, mt: 0.5 }}
            />
          </Box>

          <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2.5, bgcolor: '#F8FAFC', mb: 3 }}>
            <Stack spacing={1.5}>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={700}>
                  USERNAME
                </Typography>
                <Typography variant="body2" fontWeight={700} color="#0F382C">
                  @{user?.username || 'admin'}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={700}>
                  EMAIL ADDRESS
                </Typography>
                <Typography variant="body2" fontWeight={700} color="#0F382C">
                  {user?.email || 'admin@kanz.org'}
                </Typography>
              </Box>

              <Divider sx={{ my: 1 }} />

              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={700} display="block" sx={{ mb: 1 }}>
                  PERMISSIONS & PRIVILEGES
                </Typography>
                <Stack spacing={0.8}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <CheckCircleIcon sx={{ fontSize: 16, color: '#15803D' }} />
                    <Typography variant="caption" fontWeight={600}>Add, Edit, Delete Kitabs & Covers</Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <CheckCircleIcon sx={{ fontSize: 16, color: '#15803D' }} />
                    <Typography variant="caption" fontWeight={600}>Add Chapters & Multi-block Topics</Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <CheckCircleIcon sx={{ fontSize: 16, color: '#15803D' }} />
                    <Typography variant="caption" fontWeight={600}>Attach Audio Recitations (MP3)</Typography>
                  </Stack>
                  {isSuperAdmin && (
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <CheckCircleIcon sx={{ fontSize: 16, color: '#D4AF37' }} />
                      <Typography variant="caption" fontWeight={700} color="#0F382C">Create & Manage Sub-Admin Accounts</Typography>
                    </Stack>
                  )}
                </Stack>
              </Box>
            </Stack>
          </Paper>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setProfileModalOpen(false)} variant="contained" sx={{ bgcolor: '#0F382C', fontWeight: 700, px: 3 }}>
            Close Profile
          </Button>
        </DialogActions>
      </Dialog>
    </AppBar>
  );
};
