import { Box } from '@mui/material';

// Cubo de Geometry Dash dibujado solo con MUI (sin imágenes ni CSS)
export default function CubeIcon({ size = 64, color = '#7cff00', accent = '#00e5ff', sx }) {
  const eye = { position: 'absolute', top: '22%', width: '24%', height: '24%', bgcolor: accent, border: `${Math.max(2, size / 24)}px solid #000` };
  return (
    <Box sx={{
      position: 'relative', width: size, height: size, bgcolor: color, flexShrink: 0,
      border: `${Math.max(3, size / 14)}px solid #000`, borderRadius: `${size / 14}px`,
      boxShadow: 'inset 0 -6px 0 rgba(0,0,0,.25)', ...sx,
    }}>
      <Box sx={{ ...eye, left: '18%' }} />
      <Box sx={{ ...eye, right: '18%' }} />
      <Box sx={{ position: 'absolute', left: '18%', right: '18%', bottom: '18%', height: '16%', bgcolor: accent, border: `${Math.max(2, size / 24)}px solid #000` }} />
    </Box>
  );
}
