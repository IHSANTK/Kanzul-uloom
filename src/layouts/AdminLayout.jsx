import React, { useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { Box, Container, CircularProgress } from '@mui/material';
import { AdminHeader } from '../components/admin/AdminHeader';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { useAuth } from '../context/AuthContext';

export const AdminLayout = ({ children }) => {
  const { isAdmin, loading } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerWidth = 270;

  if (loading) {
    return (
      <Box sx={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

  // Authentication Protection Check
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F8FAFC' }}>
      {/* Permanent / Temporary Drawer Navigation */}
      <AdminSidebar
        drawerWidth={drawerWidth}
        mobileOpen={mobileOpen}
        onDrawerToggle={() => setMobileOpen(!mobileOpen)}
      />

      {/* Main Content Area directly adjacent to Sidebar (0 gap) */}
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          width: { lg: `calc(100% - ${drawerWidth}px)` }
        }}
      >
        <AdminHeader onDrawerToggle={() => setMobileOpen(!mobileOpen)} />
        <Container maxWidth="xl" sx={{ mt: 4, mb: 6, flexGrow: 1, px: { xs: 2, sm: 3, md: 4 } }}>
          {children || <Outlet />}
        </Container>
      </Box>
    </Box>
  );
};
