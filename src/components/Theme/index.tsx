'use client';

import { ThemeProvider, createTheme } from '@mui/material/styles';

// Mirrors the CSS custom properties in src/app/globals.css so MUI
// components (Card, Button, Chip, Tooltip...) match the rest of the
// site instead of falling back to MUI's default light theme.
const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#27323E',
      paper: '#3a4750',
    },
    primary: {
      main: '#435585',
    },
    secondary: {
      main: '#818FB4',
    },
    text: {
      primary: '#F7F7F7',
      secondary: '#818FB4',
    },
    divider: '#4a5865',
  },
  typography: {
    fontFamily: 'var(--font-poppins), sans-serif',
  },
});

export default function MuiThemeProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
