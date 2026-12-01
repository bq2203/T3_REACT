import { createTheme } from '@mui/material/styles';

// Paleta tomada del menú y los fondos de Geometry Dash
export const gd = {
  blue: '#1f3bff', navy: '#0b1233', panel: '#16206b', panelDark: '#0d1445',
  cyan: '#00e5ff', green: '#7cff00', yellow: '#ffe600', orange: '#ff8a00',
  pink: '#ff3df2', red: '#ff2d4b', black: '#000',
};

// Contorno negro grueso típico del texto del juego
export const outline = '2px 2px 0 #000, -2px 2px 0 #000, 2px -2px 0 #000, -2px -2px 0 #000';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: gd.green, contrastText: '#fff' },
    secondary: { main: gd.cyan, contrastText: '#fff' },
    warning: { main: gd.yellow, contrastText: '#000' },
    error: { main: gd.red },
    background: { default: gd.navy, paper: gd.panel },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Lilita One", "Trebuchet MS", sans-serif',
    h1: { fontSize: 'clamp(2.6rem, 8vw, 5rem)', textShadow: outline, lineHeight: 1.05 },
    h2: { fontSize: 'clamp(2rem, 5vw, 3rem)', textShadow: outline },
    h3: { fontSize: '2rem', textShadow: outline },
    h4: { fontSize: '1.7rem', textShadow: outline },
    h5: { textShadow: outline },
    h6: { textShadow: outline },
    button: { textTransform: 'none', fontSize: '1.15rem', textShadow: outline },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          minHeight: '100vh',
          backgroundColor: gd.navy,
          backgroundAttachment: 'fixed',
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.05) 2px, transparent 2px),
            linear-gradient(90deg, rgba(255,255,255,.05) 2px, transparent 2px),
            linear-gradient(180deg, #2a46ff 0%, #131a8a 55%, #0b1233 100%)`,
          backgroundSize: '60px 60px, 60px 60px, 100% 100%',
        },
      },
    },
    MuiButton: {
      defaultProps: { variant: 'contained', disableElevation: true },
      styleOverrides: {
        root: {
          border: '3px solid #000', borderRadius: 8, boxShadow: '0 5px 0 #000',
          transition: 'transform .08s, box-shadow .08s',
          '&:hover': { transform: 'translateY(2px)', boxShadow: '0 3px 0 #000' },
          '&:active': { transform: 'translateY(5px)', boxShadow: '0 0 0 #000' },
        },
        containedPrimary: { background: `linear-gradient(#b6ff3c, ${gd.green} 50%, #3fbf00)` },
        containedSecondary: { background: `linear-gradient(#7ff3ff, ${gd.cyan} 50%, #0090c8)` },
        containedWarning: { background: `linear-gradient(#fff48a, ${gd.yellow} 50%, #ffa400)`, textShadow: 'none', color: '#000' },
      },
    },
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: 'none', border: '4px solid #000', boxShadow: '0 6px 0 rgba(0,0,0,.6)' } },
    },
    MuiCard: { styleOverrides: { root: { backgroundColor: gd.panel } } },
    MuiAppBar: {
      styleOverrides: { root: { backgroundColor: gd.panelDark, borderWidth: '0 0 4px 0', borderRadius: 0 } },
    },
    MuiDrawer: { styleOverrides: { paper: { backgroundColor: gd.panelDark, borderRadius: 0 } } },
    MuiChip: { styleOverrides: { root: { border: '2px solid #000', fontWeight: 700 } } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { backgroundColor: gd.panelDark, '& fieldset': { border: '3px solid #000' } },
      },
    },
    MuiTab: { styleOverrides: { root: { textShadow: outline, fontSize: '1.1rem' } } },
  },
});

export default theme;
