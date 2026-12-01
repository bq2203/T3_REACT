import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import CubeIcon from './CubeIcon';
import GDButton from './GDButton';
import { useAuth } from '../hooks/useAuth';

export default function PublicNavbar() {
  const { isAuth } = useAuth();
  return (
    <AppBar position="sticky" color="default">
      <Toolbar sx={{ gap: 2 }}>
        <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'inherit', textDecoration: 'none', flexGrow: 1 }}>
          <CubeIcon size={36} />
          <Typography variant="h5" component="span">GD Hub</Typography>
        </Box>
        {isAuth ? (
          <GDButton component={Link} to="/dashboard" size="medium">Ir al dashboard</GDButton>
        ) : (
          <>
            <GDButton component={Link} to="/login" color="secondary" size="medium">Entrar</GDButton>
            <GDButton component={Link} to="/register" size="medium" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>Crear cuenta</GDButton>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
