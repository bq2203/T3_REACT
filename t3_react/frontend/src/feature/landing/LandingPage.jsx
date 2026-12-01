import { Box, Container, Grid, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import PublicNavbar from '../../shared/components/PublicNavbar';
import Footer from '../../shared/components/Footer';
import CubeIcon from '../../shared/components/CubeIcon';
import GDButton from '../../shared/components/GDButton';
import { gd } from '../../theme/gdTheme';
import { gamemodes, gdProducts, levels } from '../info/data/gameData';

// El suelo de pinchos y el cubo saltando son el "momento memorable" de la landing
function Spikes() {
  return (
    <Box sx={{ display: 'flex', overflow: 'hidden', height: 40 }}>
      {Array.from({ length: 40 }).map((_, i) => (
        <Box key={i} sx={{ flexShrink: 0, width: 0, height: 0, borderLeft: '20px solid transparent', borderRight: '20px solid transparent', borderBottom: '40px solid #000' }} />
      ))}
    </Box>
  );
}

const features = [
  { title: 'Guía del juego', text: 'Creación, modos de juego, portales, orbes y más.', color: gd.green },
  { title: 'Niveles y monedas', text: 'Dificultad, estrellas y monedas de cada nivel.', color: gd.yellow },
  { title: 'Tienda de cubos', text: 'Cubos coleccionables para tu vitrina.', color: gd.pink },
];

export default function LandingPage() {
  return (
    <>
      <PublicNavbar />
      <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 10 }, pb: 8, textAlign: 'center' }}>
        <Box sx={{
          display: 'inline-block',
          '@keyframes jump': { '0%,100%': { transform: 'translateY(0) rotate(0)' }, '50%': { transform: 'translateY(-70px) rotate(180deg)' } },
          animation: 'jump 1.6s ease-in-out infinite',
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}>
          <CubeIcon size={96} />
        </Box>
        <Typography variant="h1" sx={{ mt: 4 }}>Todo sobre Geometry Dash</Typography>
        <Typography variant="h6" component="p" sx={{ maxWidth: 640, mx: 'auto', mt: 2, textShadow: 'none', color: 'text.secondary' }}>
          Aprende cómo nació el juego, conoce cada modo, portal y nivel, y colecciona cubos únicos.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', mt: 4 }}>
          <GDButton component={Link} to="/register">Jugar ahora</GDButton>
          <GDButton component={Link} to="/login" color="secondary">Ya tengo cuenta</GDButton>
        </Box>
      </Container>
      <Spikes />

      <Box sx={{ bgcolor: gd.panelDark, py: 8 }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {features.map((f) => (
              <Grid key={f.title} size={{ xs: 12, md: 4 }}>
                <Paper sx={{ p: 3, height: '100%', borderColor: '#000' }}>
                  <CubeIcon size={40} color={f.color} sx={{ mb: 2 }} />
                  <Typography variant="h5">{f.title}</Typography>
                  <Typography color="text.secondary">{f.text}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h3" sx={{ mb: 3 }}>Ocho modos, un solo botón</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
          {gamemodes.map((m) => (
            <Box key={m.name} sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: gd.panel, border: '3px solid #000', borderRadius: 2, px: 1.5, py: 1 }}>
              <CubeIcon size={26} color={m.color} />
              <Typography>{m.name}</Typography>
            </Box>
          ))}
        </Box>
      </Container>

      <Container maxWidth="lg" sx={{ pb: 8 }}>
        <Typography variant="h3" sx={{ mb: 3 }}>Cubos de la tienda</Typography>
        <Grid container spacing={3}>
          {gdProducts.slice(0, 4).map((p) => (
            <Grid key={p.id} size={{ xs: 6, md: 3 }}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <CubeIcon size={72} color={p.color} accent={p.accent} sx={{ mx: 'auto', mb: 1.5 }} />
                <Typography>{p.name}</Typography>
                <Typography color="warning.main">${p.price.toFixed(2)}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
        <Typography color="text.secondary" sx={{ mt: 3 }}>
          Además: {levels.length} niveles principales con su dificultad, estrellas y monedas secretas.
        </Typography>
      </Container>
      <Footer />
    </>
  );
}
