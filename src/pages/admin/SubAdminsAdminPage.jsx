import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Alert,
  Tooltip,
  CircularProgress,
  Avatar,
  Card,
  CardContent,
  Stack,
  Divider,
  InputAdornment
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import LockIcon from '@mui/icons-material/Lock';
import SecurityIcon from '@mui/icons-material/Security';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { subAdminsApi } from '../../api/subAdminsApi';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { useLanguage } from '../../context/LanguageContext';

export const SubAdminsAdminPage = () => {
  const { isSuperAdmin } = useAuth();
  const { showNotification } = useNotification();
  const { t } = useLanguage();

  const [subAdmins, setSubAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal States
  const [openModal, setOpenModal] = useState(false);
  const [editingSubAdmin, setEditingSubAdmin] = useState(null);
  const [viewingSubAdmin, setViewingSubAdmin] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [showSubAdminPassword, setShowSubAdminPassword] = useState(false);
  const [showFormPassword, setShowFormPassword] = useState(false);

  // Form Fields
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: ''
  });
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchSubAdmins = async () => {
    try {
      setLoading(true);
      const data = await subAdminsApi.getAll();
      setSubAdmins(data);
    } catch (err) {
      showNotification('Failed to load sub-admins list', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isSuperAdmin) {
      fetchSubAdmins();
    }
  }, [isSuperAdmin]);

  if (!isSuperAdmin) {
    return (
      <Box sx={{ py: 6, textAlign: 'center' }}>
        <Alert severity="error" sx={{ maxWidth: 500, mx: 'auto', borderRadius: 2 }}>
          <Typography variant="h6" fontWeight={700}>
            Access Restricted
          </Typography>
          Only the Main Admin (Super Admin) can manage sub-admin accounts.
        </Alert>
      </Box>
    );
  }

  const handleOpenAddModal = () => {
    setEditingSubAdmin(null);
    setFormData({ name: '', username: '', email: '', password: '' });
    setShowFormPassword(false);
    setFormError('');
    setOpenModal(true);
  };

  const handleOpenEditModal = (subAdmin) => {
    setEditingSubAdmin(subAdmin);
    setFormData({
      name: subAdmin.name || '',
      username: subAdmin.username || '',
      email: subAdmin.email || '',
      password: subAdmin.password || ''
    });
    setShowFormPassword(false);
    setFormError('');
    setOpenModal(true);
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.username.trim() || !formData.email.trim() || !formData.password.trim()) {
      setFormError('Please fill out all required fields.');
      return;
    }

    try {
      setSubmitting(true);
      setFormError('');
      if (editingSubAdmin) {
        await subAdminsApi.update(editingSubAdmin.id, formData);
        showNotification('Sub-Admin updated successfully!', 'success');
      } else {
        await subAdminsApi.create(formData);
        showNotification('New Sub-Admin added successfully!', 'success');
      }
      setOpenModal(false);
      fetchSubAdmins();
    } catch (err) {
      setFormError(err.message || 'Failed to save sub-admin.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteSubAdmin = async (id) => {
    try {
      await subAdminsApi.delete(id);
      showNotification('Sub-Admin deleted successfully.', 'info');
      setDeleteConfirmId(null);
      fetchSubAdmins();
    } catch (err) {
      showNotification('Failed to delete sub-admin.', 'error');
    }
  };

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} color="primary.main" sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <SupervisorAccountIcon fontSize="large" sx={{ color: '#D4AF37' }} />
            {t('subAdminsTitle')}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
            {t('subAdminsSub')}
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<PersonAddIcon />}
          onClick={handleOpenAddModal}
          sx={{ py: 1.2, px: 3, borderRadius: 2, fontWeight: 700, bgcolor: '#0F382C', '&:hover': { bgcolor: '#0B2920' } }}
        >
          {t('addSubAdmin')}
        </Button>
      </Box>

      {/* Overview Metric Card */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ borderRadius: 3, borderLeft: '6px solid #D4AF37', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  Active Sub-Admins
                </Typography>
                <Typography variant="h3" fontWeight={800} color="#0F382C" sx={{ my: 0.5 }}>
                  {subAdmins.length}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Can add, edit, and delete Kitabs & media
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(212, 175, 55, 0.15)', color: '#D4AF37', width: 56, height: 56 }}>
                <SecurityIcon fontSize="large" />
              </Avatar>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Sub-Admins Table */}
      <Paper sx={{ borderRadius: 3, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 4px 14px rgba(0,0,0,0.04)' }}>
        {loading ? (
          <Box sx={{ p: 6, textAlign: 'center' }}>
            <CircularProgress color="primary" />
          </Box>
        ) : subAdmins.length === 0 ? (
          <Box sx={{ p: 6, textAlign: 'center' }}>
            <SupervisorAccountIcon sx={{ fontSize: 60, color: 'text.secondary', opacity: 0.4, mb: 1 }} />
            <Typography variant="h6" color="text.secondary">
              No Sub-Admins Found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Create your first sub-admin account to delegate Kitab management.
            </Typography>
            <Button variant="outlined" startIcon={<AddIcon />} onClick={handleOpenAddModal}>
              {t('addSubAdmin')}
            </Button>
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: '#F1F5F9' }}>
                <TableRow>
                  <TableCell fontWeight={700}>Sub-Admin Profile</TableCell>
                  <TableCell fontWeight={700}>Username</TableCell>
                  <TableCell fontWeight={700}>Email</TableCell>
                  <TableCell fontWeight={700}>Permissions Role</TableCell>
                  <TableCell fontWeight={700}>Created Date</TableCell>
                  <TableCell align="right" fontWeight={700}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {subAdmins.map((subAdmin) => (
                  <TableRow key={subAdmin.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ bgcolor: '#0F382C', color: '#D4AF37', fontWeight: 700 }}>
                          {subAdmin.name?.charAt(0) || 'S'}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" fontWeight={700}>
                            {subAdmin.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            ID: {subAdmin.id}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontFamily: 'monospace', fontWeight: 600 }}>
                      @{subAdmin.username}
                    </TableCell>
                    <TableCell>{subAdmin.email}</TableCell>
                    <TableCell>
                      <Chip
                        icon={<LockIcon sx={{ fontSize: '14px !important' }} />}
                        label="Sub-Admin (Kitabs CRUD)"
                        size="small"
                        sx={{ bgcolor: 'rgba(15, 56, 44, 0.1)', color: '#0F382C', fontWeight: 700 }}
                      />
                    </TableCell>
                    <TableCell>
                      {new Date(subAdmin.createdAt || Date.now()).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="View Sub-Admin Details & Password">
                        <IconButton color="primary" onClick={() => { setViewingSubAdmin(subAdmin); setShowSubAdminPassword(false); }} size="small" sx={{ color: '#0F382C' }}>
                          <VisibilityIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Edit Sub-Admin">
                        <IconButton color="primary" onClick={() => handleOpenEditModal(subAdmin)} size="small">
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete Sub-Admin">
                        <IconButton color="error" onClick={() => setDeleteConfirmId(subAdmin.id)} size="small">
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* View Sub-Admin Details Modal */}
      <Dialog open={!!viewingSubAdmin} onClose={() => setViewingSubAdmin(null)} maxWidth="xs" fullWidth paperProps={{ sx: { borderRadius: 3.5 } }}>
        {viewingSubAdmin && (
          <>
            <DialogTitle sx={{ bgcolor: '#0F382C', color: '#FFFFFF', py: 2 }}>
              <Typography variant="h6" fontWeight={800}>
                Sub-Admin Details & Credentials
              </Typography>
            </DialogTitle>
            <DialogContent sx={{ pt: 3 }}>
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Avatar sx={{ width: 64, height: 64, bgcolor: '#0F382C', color: '#D4AF37', fontWeight: 800, fontSize: '1.5rem', mx: 'auto', mb: 1.5 }}>
                  {viewingSubAdmin.name?.charAt(0) || 'S'}
                </Avatar>
                <Typography variant="h6" fontWeight={800} color="#0F382C">
                  {viewingSubAdmin.name}
                </Typography>
                <Chip label="Sub-Admin Account" color="primary" size="small" sx={{ fontWeight: 800, mt: 0.5 }} />
              </Box>

              <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2.5, bgcolor: '#F8FAFC', mb: 2 }}>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight={700}>
                      USERNAME
                    </Typography>
                    <Typography variant="body2" fontWeight={700} color="#0F382C">
                      @{viewingSubAdmin.username}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight={700}>
                      EMAIL ADDRESS
                    </Typography>
                    <Typography variant="body2" fontWeight={700} color="#0F382C">
                      {viewingSubAdmin.email}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight={700}>
                      PASSWORD
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 0.5 }}>
                      <TextField
                        size="small"
                        fullWidth
                        type={showSubAdminPassword ? 'text' : 'password'}
                        value={viewingSubAdmin.password}
                        readOnly
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton size="small" onClick={() => setShowSubAdminPassword(!showSubAdminPassword)} sx={{ color: '#0F382C' }}>
                                {showSubAdminPassword ? <VisibilityOffIcon fontSize="small" sx={{ color: '#0F382C' }} /> : <VisibilityIcon fontSize="small" sx={{ color: '#0F382C' }} />}
                              </IconButton>
                            </InputAdornment>
                          )
                        }}
                        slotProps={{
                          input: {
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton size="small" onClick={() => setShowSubAdminPassword(!showSubAdminPassword)} sx={{ color: '#0F382C' }}>
                                  {showSubAdminPassword ? <VisibilityOffIcon fontSize="small" sx={{ color: '#0F382C' }} /> : <VisibilityIcon fontSize="small" sx={{ color: '#0F382C' }} />}
                                </IconButton>
                              </InputAdornment>
                            )
                          }
                        }}
                      />
                    </Stack>
                  </Box>

                  <Divider sx={{ my: 1 }} />

                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight={700} display="block" sx={{ mb: 1 }}>
                      PERMISSIONS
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
                    </Stack>
                  </Box>
                </Stack>
              </Paper>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2.5 }}>
              <Button onClick={() => setViewingSubAdmin(null)} variant="contained" sx={{ bgcolor: '#0F382C', fontWeight: 700 }}>
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Add / Edit Dialog */}
      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth="sm" fullWidth paperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ bgcolor: '#0F382C', color: '#FFFFFF', py: 2 }}>
          <Typography variant="h6" fontWeight={700}>
            {editingSubAdmin ? t('editSubAdmin') : t('addSubAdmin')}
          </Typography>
        </DialogTitle>
        <form onSubmit={handleSubmitForm}>
          <DialogContent sx={{ pt: 3 }}>
            {formError && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {formError}
              </Alert>
            )}
            <Grid container spacing={2.5}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Full Name"
                  placeholder="e.g. Dr. Ahmed Hassan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Username"
                  placeholder="e.g. ahmed_admin"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  required
                  disabled={!!editingSubAdmin}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="email"
                  label="Email Address"
                  placeholder="e.g. ahmed@kanz.org"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  type={showFormPassword ? 'text' : 'password'}
                  label="Password"
                  placeholder="Enter login password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  helperText="Sub-Admin will use this password along with their username to log in."
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton size="small" onClick={() => setShowFormPassword(!showFormPassword)} sx={{ color: '#0F382C' }}>
                          {showFormPassword ? <VisibilityOffIcon fontSize="small" sx={{ color: '#0F382C' }} /> : <VisibilityIcon fontSize="small" sx={{ color: '#0F382C' }} />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton size="small" onClick={() => setShowFormPassword(!showFormPassword)} sx={{ color: '#0F382C' }}>
                            {showFormPassword ? <VisibilityOffIcon fontSize="small" sx={{ color: '#0F382C' }} /> : <VisibilityIcon fontSize="small" sx={{ color: '#0F382C' }} />}
                          </IconButton>
                        </InputAdornment>
                      )
                    }
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={() => setOpenModal(false)} color="inherit">
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={submitting}
              sx={{ bgcolor: '#0F382C', px: 3, '&:hover': { bgcolor: '#0B2920' } }}
            >
              {submitting ? 'Saving...' : editingSubAdmin ? 'Update Sub-Admin' : 'Create Sub-Admin'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteConfirmId} onClose={() => setDeleteConfirmId(null)}>
        <DialogTitle sx={{ fontWeight: 700 }}>Confirm Sub-Admin Deletion</DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Are you sure you want to delete this sub-admin account? They will lose access to login and manage Kitabs immediately.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setDeleteConfirmId(null)} color="inherit">
            Cancel
          </Button>
          <Button color="error" variant="contained" onClick={() => handleDeleteSubAdmin(deleteConfirmId)}>
            Delete Account
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
