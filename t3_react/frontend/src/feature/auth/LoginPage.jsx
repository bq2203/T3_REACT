import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Alert, Stack, TextField, Typography } from '@mui/material';
import AuthLayout from './AuthLayout';
import GDButton from '../../shared/components/GDButton';
import { useAuth } from '../../shared/hooks/useAuth';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from || '/dashboard';
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Escribe un correo válido');
    if (!form.password) return setError('Escribe tu contraseña');
    setError(''); setLoading(true);
    try { await login(form.email, form.password); navigate(from, { replace: true }); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <AuthLayout title="Iniciar sesión" subtitle="Entra para ver el dashboard y la tienda de cubos.">
      <Stack component="form" onSubmit={submit} spacing={2.5} noValidate>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField label="Correo" name="email" type="email" value={form.email} onChange={change} autoComplete="email" fullWidth />
        <TextField label="Contraseña" name="password" type="password" value={form.password} onChange={change} autoComplete="current-password" fullWidth />
        <GDButton type="submit" disabled={loading}>{loading ? 'Entrando...' : 'Entrar'}</GDButton>
        <Typography variant="body2">
          <Link to="/forgot-password" style={{ color: '#00e5ff' }}>¿Olvidaste tu contraseña?</Link>
        </Typography>
        <Typography variant="body2">
          ¿No tienes cuenta? <Link to="/register" style={{ color: '#7cff00' }}>Regístrate</Link>
        </Typography>
        <Alert severity="info" sx={{ fontSize: 13 }}>
          Demo: admin@gd.com / Admin123 &nbsp;|&nbsp; user@gd.com / User1234
        </Alert>
      </Stack>
    </AuthLayout>
  );
}
