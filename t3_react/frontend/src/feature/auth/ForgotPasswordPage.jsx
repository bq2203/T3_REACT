import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Stack, TextField, Typography } from '@mui/material';
import AuthLayout from './AuthLayout';
import GDButton from '../../shared/components/GDButton';
import { authService } from '../../shared/services/authService';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Escribe un correo válido');
    setError(''); setLoading(true);
    await authService.recover(email);
    setLoading(false); setSent(true);
  };

  return (
    <AuthLayout title="Recuperar contraseña" subtitle="Te enviaremos un enlace para crear una nueva.">
      {sent ? (
        <Stack spacing={2}>
          <Alert severity="success">Si el correo está registrado, recibirás un enlace para restablecer tu contraseña.</Alert>
          <GDButton component={Link} to="/login" color="secondary">Volver a iniciar sesión</GDButton>
        </Stack>
      ) : (
        <Stack component="form" onSubmit={submit} spacing={2.5} noValidate>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Correo" type="email" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth />
          <GDButton type="submit" disabled={loading}>{loading ? 'Enviando...' : 'Enviar enlace'}</GDButton>
          <Typography variant="body2"><Link to="/login" style={{ color: '#00e5ff' }}>Volver</Link></Typography>
        </Stack>
      )}
    </AuthLayout>
  );
}
