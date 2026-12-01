import { Box, Chip, Grid, Paper, Typography } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import SectionTitle from '../../shared/components/SectionTitle';
import CubeIcon from '../../shared/components/CubeIcon';
import { levels } from './data/gameData';

export default function LevelsPage() {
  return (
    <>
      <SectionTitle title="Niveles y monedas" subtitle="Niveles principales con su dificultad, estrellas y monedas secretas." color="#ffe600" />
      <Grid container spacing={3}>
        {levels.map((l) => (
          <Grid key={l.id} size={{ xs: 12, sm: 6, lg: 4 }}>
            <Paper sx={{ p: 3, height: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <CubeIcon size={48} color={l.color} />
                <Box>
                  <Typography variant="h6">{l.id}. {l.name}</Typography>
                  <Typography color="text.secondary">Dificultad: {l.difficulty}</Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Chip icon={<StarIcon />} label={`${l.stars} estrellas`} color="warning" />
                <Chip icon={<MonetizationOnIcon />} label={`${l.coins} monedas`} color="secondary" />
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
