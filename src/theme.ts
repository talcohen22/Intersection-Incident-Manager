import { createTheme } from '@mui/material/styles';
import type { Severity } from './types';

export const SEVERITY_COLOR: Record<Severity, { main: string; bg: string }> = {
  critical: { main: '#d32f2f', bg: '#fdecea' },
  high: { main: '#ed6c02', bg: '#fff1e0' },
  medium: { main: '#b28704', bg: '#fff8db' },
  low: { main: '#1976d2', bg: '#e8f1fb' },
};

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1f3a5f' },
    secondary: { main: '#00796b' },
    background: { default: '#f3f5f8', paper: '#ffffff' },
    text: { primary: '#1c2733', secondary: '#5b6b7b' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 700, letterSpacing: -0.5 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 600,
          color: '#5b6b7b',
          backgroundColor: '#f8f9fb',
          whiteSpace: 'nowrap',
        },
      },
    },
  },
});
