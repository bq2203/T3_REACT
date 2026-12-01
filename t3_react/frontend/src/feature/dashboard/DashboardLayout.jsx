import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { AppBar, Box, Chip, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import StorefrontIcon from '@mui/icons-material/Storefront';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LogoutIcon from '@mui/icons-material/Logout';
import CubeIcon from '../../shared/components/CubeIcon';
import GDButton from '../../shared/components/GDButton';
import { useAuth } from '../../shared/hooks/useAuth';
import { gd } from '../../theme/gdTheme';

const W = 240;
const links = [
  { to: '/dashboard', label: 'Resumen', icon: <HomeIcon />, end: true },
  { to: '/dashboard/guia', label: 'Guía del juego', icon: <MenuBookIcon /> },
  { to: '/dashboard/niveles', label: 'Niveles y monedas', icon: <EmojiEventsIcon /> },
  { to: '/dashboard/tienda', label: 'Tienda de cubos', icon: <StorefrontIcon /> },
  { to: '/dashboard/admin', label: 'Administración', icon: <AdminPanelSettingsIcon />, admin: true },
];

export default function DashboardLayout() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const menu = (
    <Box sx={{ width: W, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <CubeIcon size={36} /><Typography variant="h5">GD Hub</Typography>
      </Box>
      <List sx={{ flexGrow: 1 }}>
        {links.filter((l) => !l.admin || isAdmin).map((l) => (
          <ListItemButton key={l.to} component={NavLink} to={l.to} end={l.end} onClick={() => setOpen(false)}
            sx={{ mx: 1, borderRadius: 2, '&.active': { bgcolor: gd.blue, border: '3px solid #000' } }}>
            <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{l.icon}</ListItemIcon>
            <ListItemText primary={l.label} />
          </ListItemButton>
        ))}
      </List>
      <Box sx={{ p: 2 }}>
        <GDButton fullWidth color="error" size="medium" startIcon={<LogoutIcon />} onClick={() => { logout(); navigate('/'); }}>Salir</GDButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Drawer variant="permanent" sx={{ display: { xs: 'none', md: 'block' }, width: W, '& .MuiDrawer-paper': { width: W, borderRight: '4px solid #000' } }}>{menu}</Drawer>
      <Drawer open={open} onClose={() => setOpen(false)} sx={{ display: { md: 'none' } }}>{menu}</Drawer>
      <Box sx={{ flexGrow: 1, minWidth: 0, ml: { md: `${W}px` } }}>
        <AppBar position="sticky" color="default">
          <Toolbar>
            <IconButton aria-label="Abrir menú" onClick={() => setOpen(true)} sx={{ display: { md: 'none' }, mr: 1 }}><MenuIcon /></IconButton>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>Hola, {user.name}</Typography>
            <Chip label={isAdmin ? 'Admin' : 'Usuario'} color={isAdmin ? 'warning' : 'secondary'} />
          </Toolbar>
        </AppBar>
        <Box sx={{ p: { xs: 2, md: 4 } }}><Outlet /></Box>
      </Box>
    </Box>
  );
}
