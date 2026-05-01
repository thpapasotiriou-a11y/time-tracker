import { useState, useEffect } from 'react';
import {
  Box, Card, CardContent, Avatar, Typography, TextField,
  Button, Snackbar, Alert, Divider,
} from '@mui/material';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [fullName, setFullName]   = useState('');
  const [saving, setSaving]       = useState(false);
  const [snack, setSnack]         = useState({ open: false, severity: 'success', msg: '' });

  useEffect(() => {
    if (user) setFullName(user.full_name || '');
  }, [user]);

  const handleSave = async () => {
    if (!fullName.trim()) return;
    setSaving(true);
    try {
      const { data } = await client.put('/api/profile', { full_name: fullName.trim() });
      updateUser({ full_name: data.full_name });
      setSnack({ open: true, severity: 'success', msg: 'Profile updated!' });
    } catch {
      setSnack({ open: true, severity: 'error', msg: 'Failed to update profile.' });
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  return (
    <Box sx={{ maxWidth: 480, mx: 'auto', mt: 4 }}>
      <Card>
        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Avatar src={user.avatar_url} alt={user.full_name} sx={{ width: 80, height: 80 }} />
            <Typography variant="h6">{user.full_name}</Typography>
            <Typography variant="body2" color="text.secondary">{user.email}</Typography>
          </Box>

          <Divider />

          <TextField
            label="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            inputProps={{ maxLength: 255 }}
            fullWidth
          />

          <TextField
            label="Email"
            value={user.email}
            disabled
            fullWidth
            helperText="Email is managed by Google and cannot be changed here."
          />

          <Button
            variant="contained"
            onClick={handleSave}
            disabled={saving || !fullName.trim()}
          >
            {saving ? 'Saving…' : 'Save Changes'}
          </Button>
        </CardContent>
      </Card>

      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snack.severity} variant="filled">{snack.msg}</Alert>
      </Snackbar>
    </Box>
  );
}
