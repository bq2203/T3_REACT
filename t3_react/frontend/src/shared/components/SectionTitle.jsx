import { Box, Typography } from '@mui/material';
import CubeIcon from './CubeIcon';

export default function SectionTitle({ title, subtitle, color }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
      <CubeIcon size={44} color={color} />
      <Box>
        <Typography variant="h3" component="h1">{title}</Typography>
        {subtitle && <Typography color="text.secondary" sx={{ maxWidth: 640 }}>{subtitle}</Typography>}
      </Box>
    </Box>
  );
}
