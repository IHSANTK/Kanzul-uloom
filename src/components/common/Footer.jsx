import React from 'react';
import { Box, Container, Grid, Typography, Link, Stack, Divider } from '@mui/material';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Link as RouterLink } from 'react-router-dom';

export const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#08241C',
        color: '#E2E8F0',
        pt: 6,
        pb: 4,
        mt: 'auto',
        borderTop: '3px solid #D4AF37'
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          {/* Brand Info */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  bgcolor: 'rgba(212, 175, 55, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <AutoStoriesIcon sx={{ color: '#D4AF37', fontSize: 24 }} />
              </Box>
              <Typography
                variant="h5"
                sx={{ fontFamily: '"Outfit", sans-serif', color: '#FFFFFF', fontWeight: 800 }}
              >
                Kanz al-Ulūm
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#94A3B8', leading: 1.8, mb: 2 }}>
              A modern digital library platform facilitating easy access to classical educational Kitabs, full-text reading, audio recitations, and structured topics.
            </Typography>
            <Typography variant="caption" sx={{ color: '#D4AF37', display: 'block', fontWeight: 600 }}>
              "Whoever travels a path seeking knowledge, Allah facilitates a path for them to Paradise."
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} md={3}>
            <Typography
              variant="subtitle1"
              sx={{ color: '#D4AF37', fontFamily: '"Outfit", sans-serif', mb: 2, fontWeight: 700 }}
            >
              Quick Navigation
            </Typography>
            <Stack spacing={1.2}>
              <Link component={RouterLink} to="/" color="inherit" underline="hover">
                Home Page
              </Link>
              <Link component={RouterLink} to="/books" color="inherit" underline="hover">
                All Kitabs Catalog
              </Link>
              <Link component={RouterLink} to="/search" color="inherit" underline="hover">
                Global Full-Text Search
              </Link>
              <Link component={RouterLink} to="/about" color="inherit" underline="hover">
                About Platform
              </Link>
            </Stack>
          </Grid>

          {/* Categories */}
          <Grid item xs={6} md={3}>
            <Typography
              variant="subtitle1"
              sx={{ color: '#D4AF37', fontFamily: '"Outfit", sans-serif', mb: 2, fontWeight: 700 }}
            >
              Kitab Categories
            </Typography>
            <Stack spacing={1.2}>
              <Link component={RouterLink} to="/books?category=الحديث الشريف" color="inherit" underline="hover">
                Hadith Sciences (الحديث الشريف)
              </Link>
              <Link component={RouterLink} to="/books?category=تفسير القرآن" color="inherit" underline="hover">
                Tafsir Studies (تفسير القرآن)
              </Link>
              <Link component={RouterLink} to="/books?category=العقيدة والفقه" color="inherit" underline="hover">
                Creed & Fiqh (العقيدة والفقه)
              </Link>
              <Link component={RouterLink} to="/books?category=السيرة والتاريخ" color="inherit" underline="hover">
                Seerah & History (السيرة والتاريخ)
              </Link>
            </Stack>
          </Grid>

          {/* Admin access */}
          <Grid item xs={12} md={2}>
            <Typography
              variant="subtitle1"
              sx={{ color: '#D4AF37', fontFamily: '"Outfit", sans-serif', mb: 2, fontWeight: 700 }}
            >
              Administration
            </Typography>
            <Stack spacing={1.2}>
              <Link component={RouterLink} to="/admin/login" color="inherit" underline="hover">
                Admin Sign In
              </Link>
              <Link component={RouterLink} to="/admin/dashboard" color="inherit" underline="hover">
                Dashboard Overview
              </Link>
              <Link component={RouterLink} to="/admin/subadmins" color="inherit" underline="hover">
                Sub-Admins Management
              </Link>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.1)' }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2
          }}
        >
          <Typography variant="body2" sx={{ color: '#94A3B8' }}>
            All Rights Reserved © {new Date().getFullYear()} — Kanz al-Ulūm Digital Platform
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#94A3B8' }}>
            <Typography variant="caption" sx={{ fontSize: '0.88rem' }}>
              Designed & Developed by <strong>Ihsan</strong> (
              <Link
                href="mailto:ihsantk786313@gmail.com"
                sx={{ color: '#D4AF37', fontWeight: 700, textDecoration: 'underline', '&:hover': { color: '#FFFFFF' } }}
              >
                ihsantk786313@gmail.com
              </Link>
              )
            </Typography>
            <FavoriteIcon sx={{ color: '#D4AF37', fontSize: 16, ml: 0.5 }} />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
