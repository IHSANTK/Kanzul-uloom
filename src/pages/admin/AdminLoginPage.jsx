import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Alert,
  Tabs,
  Tab,
  Stack,
  CircularProgress,
  Chip
} from '@mui/material';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import EmailIcon from '@mui/icons-material/Email';
import SecurityIcon from '@mui/icons-material/Security';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import LoginIcon from '@mui/icons-material/Login';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

export const AdminLoginPage = () => {
  const navigate = useNavigate();
  const { loginAdmin, loginUser, registerUser } = useAuth();
  const { showNotification } = useNotification();

  // Active Role Tab: 0 = Admin Portal, 1 = Reader User Account
  const [activeTab, setActiveTab] = useState(0);

  // Admin Form State
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);

  // User Form State (Toggle between Sign In and Sign Up)
  const [isUserRegister, setIsUserRegister] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [showUserPassword, setShowUserPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Handle Admin Login
  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    if (!adminUsername.trim() || !adminPassword) {
      setErrorMsg('Please enter both admin username/email and password.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    try {
      const res = await loginAdmin(adminUsername, adminPassword);
      showNotification(`Signed in successfully as ${res.user.name}`, 'success');
      navigate('/admin/dashboard');
    } catch (err) {
      setErrorMsg(err.message || 'Invalid Admin credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Handle User Login or User Registration
  const handleUserSubmit = async (e) => {
    e.preventDefault();
    if (isUserRegister && !userName.trim()) {
      setErrorMsg('Please enter your full name for registration.');
      return;
    }
    if (!userEmail.trim() || !userPassword) {
      setErrorMsg('Please enter email address and password.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    try {
      if (isUserRegister) {
        const res = await registerUser({
          name: userName,
          email: userEmail,
          password: userPassword
        });
        showNotification(`Account registered! Welcome, ${res.user.name}`, 'success');
        navigate('/books');
      } else {
        const res = await loginUser(userEmail, userPassword);
        showNotification(`Welcome back, ${res.user.name}!`, 'success');
        if (res.user.role === 'superadmin' || res.user.role === 'subadmin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/books');
        }
      }
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed. Check your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0F382C 0%, #08241C 100%)',
        py: 6,
        px: 2
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={12}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            border: '2px solid #D4AF37',
            bgcolor: '#FFFFFF',
            textAlign: 'left'
          }}
        >
          {/* Brand Logo */}
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              bgcolor: 'rgba(212, 175, 55, 0.2)',
              color: '#0F382C',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 2
            }}
          >
            <AutoStoriesIcon sx={{ fontSize: 36, color: '#0F382C' }} />
          </Box>

          <Typography
            variant="h4"
            sx={{ fontFamily: '"Outfit", sans-serif', fontWeight: 800, color: '#0F382C', mb: 0.5, textAlign: 'center' }}
          >
            KANZ AL-ULŪM
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3, fontWeight: 500, textAlign: 'center' }}>
            Sign In or Register your account
          </Typography>

          {/* Role Selection Tabs */}
          <Paper elevation={0} sx={{ bgcolor: '#F8FAFC', borderRadius: 3, p: 0.5, mb: 4, border: '1px solid #E2E8F0' }}>
            <Tabs
              value={activeTab}
              onChange={(e, val) => { setActiveTab(val); setErrorMsg(''); }}
              variant="fullWidth"
              textColor="primary"
              indicatorColor="primary"
            >
              <Tab
                icon={<SecurityIcon />}
                iconPosition="start"
                label="Admin Sign In"
                sx={{ fontWeight: 800, fontSize: '0.95rem' }}
              />
              <Tab
                icon={<PersonIcon />}
                iconPosition="start"
                label="User Account"
                sx={{ fontWeight: 800, fontSize: '0.95rem' }}
              />
            </Tabs>
          </Paper>

          {errorMsg && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2, textAlign: 'left' }}>
              {errorMsg}
            </Alert>
          )}

          {/* TAB 0: ADMIN / SUB-ADMIN LOGIN FORM */}
          {activeTab === 0 && (
            <Box component="form" onSubmit={handleAdminSubmit}>
              <TextField
                fullWidth
                label="Admin / Sub-Admin Username or Email"
                variant="outlined"
                placeholder="Enter username or email"
                value={adminUsername}
                onChange={(e) => setAdminUsername(e.target.value)}
                sx={{ mb: 2.5 }}
                inputProps={{
                  dir: 'ltr',
                  lang: 'en',
                  style: { textAlign: 'left', direction: 'ltr', fontFamily: '"Outfit", "Inter", sans-serif' }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SecurityIcon sx={{ color: '#0F382C' }} />
                    </InputAdornment>
                  )
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SecurityIcon sx={{ color: '#0F382C' }} />
                      </InputAdornment>
                    )
                  }
                }}
              />

              <TextField
                fullWidth
                label="Password"
                type={showAdminPassword ? 'text' : 'password'}
                variant="outlined"
                placeholder="Enter password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                sx={{ mb: 3 }}
                inputProps={{
                  dir: 'ltr',
                  lang: 'en',
                  style: { textAlign: 'left', direction: 'ltr', fontFamily: '"Outfit", "Inter", sans-serif' }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon sx={{ color: '#0F382C' }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowAdminPassword(!showAdminPassword)}
                        aria-label="toggle password visibility"
                        sx={{ color: '#0F382C', p: 1 }}
                      >
                        {showAdminPassword ? <VisibilityOff sx={{ color: '#0F382C', fontSize: 24 }} /> : <Visibility sx={{ color: '#0F382C', fontSize: 24 }} />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon sx={{ color: '#0F382C' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowAdminPassword(!showAdminPassword)}
                          aria-label="toggle password visibility"
                          sx={{ color: '#0F382C', p: 1 }}
                        >
                          {showAdminPassword ? <VisibilityOff sx={{ color: '#0F382C', fontSize: 24 }} /> : <Visibility sx={{ color: '#0F382C', fontSize: 24 }} />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                startIcon={<LoginIcon />}
                sx={{
                  py: 1.5,
                  fontSize: '1.05rem',
                  fontWeight: 800,
                  borderRadius: 2.5,
                  bgcolor: '#0F382C',
                  '&:hover': { bgcolor: '#0B2920' }
                }}
              >
                {loading ? <CircularProgress size={26} color="inherit" /> : 'Sign In to Admin Portal'}
              </Button>
            </Box>
          )}

          {/* TAB 1: USER LOGIN / REGISTRATION FORM */}
          {activeTab === 1 && (
            <Box component="form" onSubmit={handleUserSubmit}>
              <Stack direction="row" justifyContent="center" spacing={1} sx={{ mb: 3 }}>
                <Chip
                  label="Sign In"
                  onClick={() => { setIsUserRegister(false); setErrorMsg(''); }}
                  color={!isUserRegister ? 'primary' : 'default'}
                  variant={!isUserRegister ? 'filled' : 'outlined'}
                  sx={{ fontWeight: 700, px: 1, cursor: 'pointer' }}
                />
                <Chip
                  label="Register New User"
                  onClick={() => { setIsUserRegister(true); setErrorMsg(''); }}
                  color={isUserRegister ? 'primary' : 'default'}
                  variant={isUserRegister ? 'filled' : 'outlined'}
                  sx={{ fontWeight: 700, px: 1, cursor: 'pointer' }}
                />
              </Stack>

              {isUserRegister && (
                <TextField
                  fullWidth
                  label="Full Name"
                  variant="outlined"
                  placeholder="e.g. John Smith"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  sx={{ mb: 2.5 }}
                  inputProps={{
                    dir: 'ltr',
                    lang: 'en',
                    style: { textAlign: 'left', direction: 'ltr', fontFamily: '"Outfit", "Inter", sans-serif' }
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon sx={{ color: '#0F382C' }} />
                      </InputAdornment>
                    )
                  }}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon sx={{ color: '#0F382C' }} />
                        </InputAdornment>
                      )
                    }
                  }}
                />
              )}

              <TextField
                fullWidth
                label="Email Address or Username"
                type="text"
                variant="outlined"
                placeholder="user@example.com"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                sx={{ mb: 2.5 }}
                inputProps={{
                  dir: 'ltr',
                  lang: 'en',
                  style: { textAlign: 'left', direction: 'ltr', fontFamily: '"Outfit", "Inter", sans-serif' }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon sx={{ color: '#0F382C' }} />
                    </InputAdornment>
                  )
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon sx={{ color: '#0F382C' }} />
                      </InputAdornment>
                    )
                  }
                }}
              />

              <TextField
                fullWidth
                label="Password"
                type={showUserPassword ? 'text' : 'password'}
                variant="outlined"
                placeholder="Enter password"
                value={userPassword}
                onChange={(e) => setUserPassword(e.target.value)}
                sx={{ mb: 3 }}
                inputProps={{
                  dir: 'ltr',
                  lang: 'en',
                  style: { textAlign: 'left', direction: 'ltr', fontFamily: '"Outfit", "Inter", sans-serif' }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon sx={{ color: '#0F382C' }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowUserPassword(!showUserPassword)}
                        aria-label="toggle password visibility"
                        sx={{ color: '#0F382C', p: 1 }}
                      >
                        {showUserPassword ? <VisibilityOff sx={{ color: '#0F382C', fontSize: 24 }} /> : <Visibility sx={{ color: '#0F382C', fontSize: 24 }} />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon sx={{ color: '#0F382C' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowUserPassword(!showUserPassword)}
                          aria-label="toggle password visibility"
                          sx={{ color: '#0F382C', p: 1 }}
                        >
                          {showUserPassword ? <VisibilityOff sx={{ color: '#0F382C', fontSize: 24 }} /> : <Visibility sx={{ color: '#0F382C', fontSize: 24 }} />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                startIcon={isUserRegister ? <PersonAddIcon /> : <LoginIcon />}
                sx={{
                  py: 1.5,
                  fontSize: '1.05rem',
                  fontWeight: 800,
                  borderRadius: 2.5,
                  bgcolor: '#D4AF37',
                  color: '#0F382C',
                  '&:hover': { bgcolor: '#C5A059' }
                }}
              >
                {loading ? <CircularProgress size={26} color="inherit" /> : isUserRegister ? 'Register & Access Catalog' : 'Sign In as User'}
              </Button>
            </Box>
          )}

          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Button
              variant="text"
              size="small"
              onClick={() => navigate('/')}
              sx={{ color: '#64748B', fontWeight: 700 }}
            >
              ← Return to Public Library Catalog
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};
