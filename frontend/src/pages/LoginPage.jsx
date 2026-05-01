import { Box, Typography, Button } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import GoogleIcon from '@mui/icons-material/Google';

export default function LoginPage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0D0B2A 0%, #1A1740 55%, #130F36 100%)',
        position: 'relative',
        overflow: 'hidden',
        px: 2,
      }}
    >
      {/* Decorative blobs */}
      <Box sx={{
        position: 'absolute', width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)',
        top: -200, right: -100, pointerEvents: 'none',
      }} />
      <Box sx={{
        position: 'absolute', width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(79,70,229,0.14) 0%, transparent 70%)',
        bottom: -150, left: -100, pointerEvents: 'none',
      }} />

      {/* Card */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: 420,
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '24px',
          p: { xs: 4, sm: 5 },
          textAlign: 'center',
          boxShadow: '0 25px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        {/* Logo */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: '18px',
              background: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(124,58,237,0.45)',
            }}
          >
            <AccessTimeIcon sx={{ fontSize: 34, color: '#fff' }} />
          </Box>
        </Box>

        {/* Heading */}
        <Typography
          variant="h4"
          sx={{
            mb: 1,
            background: 'linear-gradient(135deg, #F1F5F9 0%, #A5B4FC 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          TimeTracker
        </Typography>
        <Typography variant="body1" sx={{ color: '#64748B', mb: 4 }}>
          Log your time. Visualise your day.
        </Typography>

        {/* Divider line */}
        <Box sx={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(129,140,248,0.3), transparent)',
          mb: 4,
        }} />

        {/* Sign in button */}
        <Button
          variant="contained"
          size="large"
          fullWidth
          startIcon={<GoogleIcon />}
          onClick={() => { window.location.href = '/auth/google'; }}
          sx={{
            fontSize: 15,
            py: 1.5,
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)',
            boxShadow: '0 4px 20px rgba(124,58,237,0.4)',
            '&:hover': {
              background: 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)',
              boxShadow: '0 6px 24px rgba(124,58,237,0.55)',
              transform: 'translateY(-1px)',
            },
            transition: 'all 0.2s ease',
          }}
        >
          Continue with Google
        </Button>

        <Typography variant="caption" sx={{ display: 'block', mt: 3, color: '#334155' }}>
          Secure sign-in via Google OAuth
        </Typography>
      </Box>
    </Box>
  );
}
