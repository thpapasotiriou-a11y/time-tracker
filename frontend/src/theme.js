import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#818CF8',
      light: '#A5B4FC',
      dark: '#6366F1',
      contrastText: '#fff',
    },
    secondary: {
      main: '#38BDF8',
      light: '#7DD3FC',
      dark: '#0EA5E9',
      contrastText: '#fff',
    },
    background: {
      default: '#0D0B2A',
      paper: '#1A1740',
    },
    text: {
      primary: '#F1F5F9',
      secondary: '#94A3B8',
      disabled: '#475569',
    },
    divider: 'rgba(255,255,255,0.08)',
    error: { main: '#F87171' },
    success: { main: '#34D399' },
    warning: { main: '#FBBF24' },
  },
  typography: {
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
    h4: { fontWeight: 800, letterSpacing: '-0.02em' },
    h5: { fontWeight: 700, letterSpacing: '-0.01em' },
    h6: { fontWeight: 600 },
    button: { fontWeight: 600, textTransform: 'none', letterSpacing: '0.01em' },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        'html, body': {
          margin: 0,
          padding: 0,
        },
        body: {
          background: 'linear-gradient(135deg, #0D0B2A 0%, #1A1740 55%, #130F36 100%)',
          backgroundAttachment: 'fixed',
          minHeight: '100vh',
        },
        '#root': {
          width: '100%',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          background: 'rgba(13, 11, 42, 0.75)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(129, 140, 248, 0.15)',
          boxShadow: '0 4px 30px rgba(0,0,0,0.3)',
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 16,
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
        outlined: {
          borderColor: 'rgba(255,255,255,0.1)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: 'none',
          fontWeight: 600,
          padding: '8px 22px',
        },
        contained: {
          background: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)',
          boxShadow: '0 4px 15px rgba(124, 58, 237, 0.35)',
          '&:hover': {
            background: 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)',
            boxShadow: '0 6px 20px rgba(124, 58, 237, 0.5)',
          },
          '&.Mui-disabled': {
            background: 'rgba(124, 58, 237, 0.3)',
          },
        },
        outlined: {
          borderColor: 'rgba(129, 140, 248, 0.4)',
          '&:hover': {
            borderColor: '#818CF8',
            background: 'rgba(129, 140, 248, 0.08)',
          },
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          background: 'rgba(255,255,255,0.03)',
          borderRadius: 10,
          border: '1px solid rgba(255,255,255,0.08)',
          gap: 2,
          padding: 2,
        },
        grouped: {
          border: 'none !important',
          borderRadius: '8px !important',
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          color: '#64748B',
          '&.Mui-selected': {
            background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.5) 0%, rgba(79, 70, 229, 0.5) 100%)',
            color: '#A5B4FC',
            boxShadow: '0 2px 8px rgba(124, 58, 237, 0.3)',
          },
          '&.Mui-selected:hover': {
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.5) 0%, rgba(99, 102, 241, 0.5) 100%)',
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          '& fieldset': {
            borderColor: 'rgba(255,255,255,0.12)',
            transition: 'border-color 0.2s',
          },
          '&:hover fieldset': {
            borderColor: 'rgba(129, 140, 248, 0.5) !important',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#818CF8 !important',
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { color: '#64748B' },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          background: 'rgba(129, 140, 248, 0.08)',
          color: '#A5B4FC',
          fontWeight: 700,
          borderBottom: '1px solid rgba(129, 140, 248, 0.2)',
          letterSpacing: '0.03em',
          textTransform: 'uppercase',
          fontSize: '0.7rem',
        },
        body: {
          borderBottom: '1px solid rgba(255,255,255,0.04)',
          color: '#E2E8F0',
        },
        footer: {
          borderTop: '2px solid rgba(129, 140, 248, 0.2)',
          fontWeight: 700,
          color: '#A5B4FC',
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': {
            background: 'rgba(129, 140, 248, 0.05) !important',
          },
          '&:last-child td': {
            borderBottom: 'none',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 8,
        },
        filled: {
          background: 'rgba(129, 140, 248, 0.18)',
          color: '#A5B4FC',
          '&:hover': {
            background: 'rgba(129, 140, 248, 0.28)',
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          background: 'linear-gradient(160deg, #1A1740 0%, #15133A 100%)',
          border: '1px solid rgba(129, 140, 248, 0.15)',
          borderRadius: 16,
          boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          color: '#F1F5F9',
          fontWeight: 700,
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          paddingBottom: 12,
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: 'rgba(255,255,255,0.08)' },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          '&:hover': {
            background: 'rgba(129, 140, 248, 0.1)',
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          background: '#1E1B4B',
          border: '1px solid rgba(255,255,255,0.1)',
          color: '#E2E8F0',
          fontSize: '0.75rem',
        },
      },
    },
    MuiCircularProgress: {
      styleOverrides: {
        root: { color: '#818CF8' },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
        filledSuccess: {
          background: 'linear-gradient(135deg, #059669, #10B981)',
        },
        filledError: {
          background: 'linear-gradient(135deg, #DC2626, #EF4444)',
        },
      },
    },
    MuiSnackbar: {
      styleOverrides: {
        root: { borderRadius: 10 },
      },
    },
  },
});

export default theme;
