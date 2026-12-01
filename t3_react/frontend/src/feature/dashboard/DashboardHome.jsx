import { Grid, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import SectionTitle from '../../shared/components/SectionTitle';
import GDButton from '../../shared/components/GDButton';
import { useAuth } from '../../shared/hooks/useAuth';
import { useCart } from '../../shared/hooks/useCart';
import { gamemodes, levels, portals } from '../info/data/gameData';
import { gd } from '../../theme/gdTheme';

export default function DashboardHome() {
  const { isAdmin } = useAuth();
  const { items } = useCart();
  const stats = [
    { label: 'Modos de juego', value: gamemodes.length, color: gd.green, to: '/dashboard/guia' },
    { label: 'Tipos de portal', value: portals.length, color: gd.cyan, to: '/dashboard/guia' },
    { label: 'Niveles', value: levels.length, color: gd.yellow, to: '/dashboard/niveles' },
  ];
  return (
    <>
      <SectionTitle title="Resumen" subtitle={isAdmin ? 'Tienes acceso al panel de administración.' : 'Explora el juego y colecciona cubos.'} />
      <Grid container spacing={3}>
        {stats.map((s) => (
          <Grid key={s.label} size={{ xs: 6, md: 3 }}>
            <Paper sx={{ p: 3, textAlign: 'center', bgcolor: s.color, color: '#000' }}>
              <Typography variant="h2" sx={{ textShadow: 'none' }}>{s.value}</Typography>
              <Typography sx={{ mb: 1.5 }}>{s.label}</Typography>
              <GDButton component={Link} to={s.to} size="small" color="secondary">Ver</GDButton>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
