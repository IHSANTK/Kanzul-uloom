import React from 'react';
import { Box, Container, Typography, Paper, Grid, Card, CardContent, Divider, Button } from '@mui/material';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import TouchAppIcon from '@mui/icons-material/TouchApp';
import DevicesIcon from '@mui/icons-material/Devices';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { useNavigate } from 'react-router-dom';

export const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Paper
          elevation={2}
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: 4,
            borderTop: '6px solid #D4AF37',
            mb: 6
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 5 }}>
            <Box
              sx={{
                width: 70,
                height: 70,
                borderRadius: '50%',
                bgcolor: 'rgba(212, 175, 55, 0.2)',
                color: '#D4AF37',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2
              }}
            >
              <AutoStoriesIcon sx={{ fontSize: 40, color: '#0F382C' }} />
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#0F382C', mb: 1 }}>
              About Kanz al-Ulūm Platform
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 720, mx: 'auto', fontSize: '1.05rem' }}>
              A modern digital platform designed for reading, exploring, and learning classical Islamic Kitabs with full-text search, persistent frontend storage, and audio recitations.
            </Typography>
          </Box>

          <Grid container spacing={4} sx={{ mb: 6 }}>
            <Grid item xs={12} md={4}>
              <Card sx={{ height: '100%', p: 2, textAlign: 'center', border: '1px solid rgba(15, 56, 44, 0.1)', borderRadius: 3 }}>
                <CardContent>
                  <VerifiedUserIcon sx={{ fontSize: 44, color: '#0F382C', mb: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#0F382C', mb: 1 }}>
                    Accurate & Verified Texts
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Carefully preserved classical Kitab contents, chapter structures, and diacritics.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card sx={{ height: '100%', p: 2, textAlign: 'center', border: '1px solid rgba(15, 56, 44, 0.1)', borderRadius: 3 }}>
                <CardContent>
                  <TouchAppIcon sx={{ fontSize: 44, color: '#D4AF37', mb: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#0F382C', mb: 1 }}>
                    Premium Reader Experience
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Customizable font sizing, warm Sepia reading mode, Dark Mode, and progress tracking.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card sx={{ height: '100%', p: 2, textAlign: 'center', border: '1px solid rgba(15, 56, 44, 0.1)', borderRadius: 3 }}>
                <CardContent>
                  <DevicesIcon sx={{ fontSize: 44, color: '#1E40AF', mb: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#0F382C', mb: 1 }}>
                    Audio & Media Integration
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Integrated audio reciter players, speed control, volume sliders, and manuscript illustrations.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Divider sx={{ my: 4 }} />

          {/* Quick Admin Credentials Info Box */}
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 3,
              bgcolor: 'rgba(15, 56, 44, 0.05)',
              border: '1px solid #D4AF37',
              textAlign: 'center'
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#0F382C', mb: 1 }}>
              💡 Admin Portal & Sub-Admin Demo Testing
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Log in as Main Admin (Super Admin) or Sub-Admin to add, edit, and delete Kitabs, chapters, topics, audio recitations, and sub-admin accounts:
            </Typography>
            <Box sx={{ display: 'inline-block', bgcolor: '#FFFFFF', px: 3, py: 1.5, borderRadius: 2, border: '1px solid #CBD5E1', mb: 2.5 }}>
              <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 700, color: '#0F382C' }}>
                Main Admin: admin / admin123  |  Sub-Admin: subadmin / subadmin123
              </Typography>
            </Box>
            <Box>
              <Button
                variant="contained"
                color="primary"
                startIcon={<AdminPanelSettingsIcon />}
                onClick={() => navigate('/admin/login')}
                sx={{ bgcolor: '#0F382C', fontWeight: 700, px: 3, '&:hover': { bgcolor: '#0B2920' } }}
              >
                Go to Admin Sign In Page
              </Button>
            </Box>
          </Paper>
        </Paper>
      </Container>
    </Box>
  );
};
