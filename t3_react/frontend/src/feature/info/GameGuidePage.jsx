import { useState } from 'react';
import { Box, Grid, Paper, Tab, Tabs, Typography } from '@mui/material';
import SectionTitle from '../../shared/components/SectionTitle';
import CubeIcon from '../../shared/components/CubeIcon';
import { creation, extras, gamemodes, portals } from './data/gameData';

const tabs = [
  { label: 'Creación', data: creation },
  { label: 'Modos y naves', data: gamemodes },
  { label: 'Portales', data: portals },
  { label: 'Orbes, pads y monedas', data: extras },
];

export default function GameGuidePage() {
  const [tab, setTab] = useState(0);
  return (
    <>
      <SectionTitle title="Guía del juego" subtitle="Todo lo que necesitas saber para entender Geometry Dash." color="#00e5ff" />
      <Box sx={{ mb: 3 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" scrollButtons="auto" textColor="inherit">
          {tabs.map((t) => <Tab key={t.label} label={t.label} />)}
        </Tabs>
      </Box>
      <Grid container spacing={3}>
        {tabs[tab].data.map((item) => (
          <Grid key={item.name || item.title} size={{ xs: 12, sm: 6, lg: 4 }}>
            <Paper sx={{ p: 3, height: '100%', display: 'flex', gap: 2 }}>
              {item.color && <CubeIcon size={44} color={item.color} />}
              <Box>
                <Typography variant="h6">{item.name || item.title}</Typography>
                <Typography color="text.secondary">{item.desc || item.text}</Typography>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
