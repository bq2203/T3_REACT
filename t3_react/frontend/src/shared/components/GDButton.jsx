import { Button } from '@mui/material';

// Reemplaza a Button1.jsx: botón estilo Geometry Dash (colores: primary | secondary | warning | error)
export default function GDButton({ color = 'primary', size = 'large', ...props }) {
  return <Button color={color} size={size} {...props} />;
}
