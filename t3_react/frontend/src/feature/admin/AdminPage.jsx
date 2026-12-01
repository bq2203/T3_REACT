import { Box, Chip, IconButton, MenuItem, Paper, Stack, Tab, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tabs, TextField, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import SectionTitle from '../../shared/components/SectionTitle';
import CubeIcon from '../../shared/components/CubeIcon';
import GDButton from '../../shared/components/GDButton';
import { storeService } from '../../shared/services/storeService';
import { authService } from '../../shared/services/authService';

export default function AdminPage() {
  const products = storeService.list();
  const users = authService.listUsers();

  return (
    <>
      <SectionTitle title="Administración" subtitle="Solo visible para el rol admin." color="#ff2d4b" />
      <Tabs value={0} textColor="inherit" sx={{ mb: 3 }}>
        <Tab label="Productos" />
        <Tab label="Usuarios" />
      </Tabs>

      <Stack spacing={3}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>Nuevo cubo</Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <TextField label="Nombre" />
            <TextField label="Precio" type="number" />
            <TextField label="Rareza" select defaultValue="Común" sx={{ minWidth: 160 }}>
              {['Común', 'Raro', 'Épico', 'Legendario'].map((r) => (
                <MenuItem key={r} value={r}>{r}</MenuItem>
              ))}
            </TextField>
            <TextField label="Color" type="color" defaultValue="#7cff00" sx={{ width: 90 }} />
            <GDButton size="medium">Añadir cubo</GDButton>
          </Box>
        </Paper>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell />
                <TableCell>Nombre</TableCell>
                <TableCell>Rareza</TableCell>
                <TableCell>Precio</TableCell>
                <TableCell />
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((p) => (
                <TableRow key={p.id}>
                  <TableCell><CubeIcon size={28} color={p.color} accent={p.accent} /></TableCell>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>{p.rarity}</TableCell>
                  <TableCell>${p.price.toFixed(2)}</TableCell>
                  <TableCell align="right">
                    <IconButton aria-label={`Eliminar ${p.name}`}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Tabla de usuarios visible también como vista previa estática */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nombre</TableCell>
                <TableCell>Correo</TableCell>
                <TableCell>Rol</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.id}>
                  <TableCell>{u.name}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>
                    <Chip size="small" label={u.role} color={u.role === 'admin' ? 'warning' : 'secondary'} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>
    </>
  );
}