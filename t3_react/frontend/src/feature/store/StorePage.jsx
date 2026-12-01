import { useState } from 'react';
import { Badge, Box, Chip, Divider, Drawer, Grid, IconButton, List, ListItem, ListItemText, Paper, Snackbar, Typography } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DeleteIcon from '@mui/icons-material/Delete';
import SectionTitle from '../../shared/components/SectionTitle';
import CubeIcon from '../../shared/components/CubeIcon';
import GDButton from '../../shared/components/GDButton';
import { useCart } from '../../shared/hooks/useCart';
import { storeService } from '../../shared/services/storeService';
import { rarityColor } from '../info/data/gameData';

export default function StorePage() {
  const { items, remove, clear, total } = useCart();
  const [products] = useState(() => storeService.list());
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState('');

  const buy = () => { clear(); setOpen(false); setMsg('Compra simulada completada'); };

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <SectionTitle title="Tienda de cubos" subtitle="Cubos coleccionables. Cada cubo es único: solo puedes llevar uno de cada." color="#ff3df2" />
      </Box>
      <Grid container spacing={3}>
        {products.map((p) => (
          <Grid key={p.id} size={{ xs: 12, sm: 6, lg: 4 }}>
            <Paper sx={{ p: 3, textAlign: 'center' }}>
              <CubeIcon size={96} color={p.color} accent={p.accent} sx={{ mx: 'auto', mb: 2 }} />
              <Typography variant="h6">{p.name}</Typography>
              <Chip label={p.rarity} color={rarityColor[p.rarity] || 'default'} size="small" sx={{ my: 1 }} />
              <Typography variant="h5" color="warning.main" sx={{ mb: 2 }}>${p.price.toFixed(2)}</Typography>
              <GDButton fullWidth size="medium">
                Añadir
              </GDButton>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: { xs: 300, sm: 360 }, p: 2 }}>
          <Typography variant="h5" sx={{ mb: 1 }}>Tu carrito</Typography>
          {items.length === 0 && <Typography color="text.secondary">Vacío. Añade un cubo desde la tienda.</Typography>}
          <List>
            {items.map((i) => (
              <ListItem key={i.id} secondaryAction={<IconButton aria-label={`Quitar ${i.name}`} onClick={() => remove(i.id)}><DeleteIcon /></IconButton>}>
                <CubeIcon size={32} color={i.color} accent={i.accent} sx={{ mr: 2 }} />
                <ListItemText primary={i.name} secondary={`$${i.price.toFixed(2)}`} />
              </ListItem>
            ))}
          </List>
          <Divider sx={{ my: 2 }} />
          <Typography variant="h6" sx={{ mb: 2 }}>Total: ${total.toFixed(2)}</Typography>
          <GDButton fullWidth disabled={!items.length} onClick={buy}>Comprar</GDButton>
        </Box>
      </Drawer>
      <Snackbar open={!!msg} autoHideDuration={2500} onClose={() => setMsg('')} message={msg} />
    </>
  );
}