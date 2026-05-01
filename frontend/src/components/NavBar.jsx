import { Outlet, NavLink } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Button, Avatar, Box, Tooltip, IconButton,
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { label: 'Add Log',   to: '/add' },
  { label: 'My Logs',   to: '/logs' },
  { label: 'Analytics', to: '/analytics' },
  { label: 'Profile',   to: '/profile' },
];

export default function NavBar() {
  const { user } = useAuth();

  const handleLogout = () => {
    window.location.href = '/auth/logout';
  };

  return (
    <>
      <AppBar position="sticky">
        <Toolbar sx={{ gap: 1, px: { xs: 2, sm: 3 } }}>
          {/* Brand */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 3, flexShrink: 0 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: '9px',
                background: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(124,58,237,0.4)',
              }}
            >
              <AccessTimeIcon sx={{ fontSize: 18, color: '#fff' }} />
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                background: 'linear-gradient(135deg, #A5B4FC 0%, #818CF8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                letterSpacing: '-0.02em',
              }}
            >
              TimeTracker
            </Typography>
          </Box>

          {/* Nav links */}
          <Box sx={{ display: 'flex', gap: 0.5, flexGrow: 1 }}>
            {navItems.map(({ label, to }) => (
              <Button
                key={to}
                component={NavLink}
                to={to}
                sx={{
                  color: '#64748B',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  px: 1.5,
                  py: 0.75,
                  borderRadius: '8px',
                  transition: 'all 0.2s',
                  '&.active': {
                    color: '#A5B4FC',
                    background: 'rgba(129, 140, 248, 0.12)',
                  },
                  '&:hover': {
                    color: '#94A3B8',
                    background: 'rgba(255,255,255,0.05)',
                  },
                }}
              >
                {label}
              </Button>
            ))}
          </Box>

          {/* User section */}
          {user && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Tooltip title={user.full_name || user.email}>
                <Avatar
                  src={user.avatar_url}
                  alt={user.full_name}
                  sx={{
                    width: 32,
                    height: 32,
                    border: '2px solid rgba(129, 140, 248, 0.4)',
                    boxShadow: '0 0 0 1px rgba(129, 140, 248, 0.2)',
                  }}
                />
              </Tooltip>
              <Tooltip title="Logout">
                <IconButton
                  onClick={handleLogout}
                  size="small"
                  sx={{
                    color: '#64748B',
                    '&:hover': { color: '#F87171', background: 'rgba(248,113,113,0.1)' },
                  }}
                >
                  <LogoutIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3 },
          maxWidth: 1200,
          width: '100%',
          mx: 'auto',
          boxSizing: 'border-box',
        }}
      >
        <Outlet />
      </Box>
    </>
  );
}
