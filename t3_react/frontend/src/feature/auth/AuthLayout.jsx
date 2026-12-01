import { Box, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import CubeIcon from '../../shared/components/CubeIcon';

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 2 }}>
      <Paper sx={{ p: { xs: 3, sm: 5 }, width: '100%', maxWidth: 460 }}>
        <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3, color: 'inherit', textDecoration: 'none' }}>
          <CubeIcon size={40} />
          <Typography variant="h5" component="span">GD Hub</Typography>
        </Box>
        <Typography variant="h4" component="h1">{title}</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>{subtitle}</Typography>
        {children}
      </Paper>
    </Box>
  );
}
