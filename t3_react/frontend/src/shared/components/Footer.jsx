import { Box, Typography } from '@mui/material';
import { gd } from '../../theme/gdTheme';

export default function Footer() {
  return (
    <Box component="footer" sx={{ py: 3, textAlign: 'center', bgcolor: gd.panelDark, borderTop: '4px solid #000' }}>
      <Typography color="text.secondary">
        Proyecto de fans. Geometry Dash es marca de RobTop Games. No es un sitio oficial.
      </Typography>
    </Box>
  );
}
