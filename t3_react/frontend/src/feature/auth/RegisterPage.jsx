import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Alert, Stack, TextField, Typography } from '@mui/material';
import AuthLayout from './AuthLayout';
import GDButton from '../../shared/components/GDButton';
import { useAuth } from '../../shared/hooks/useAuth';

const validate = (f) => {
  const e = {};
  if (f.name.trim().length < 3) e.name = 'Mínimo 3 caracteres';
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Correo no válido';
  if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(f.password)) e.password = 'Mínimo 8 caracteres, con letras y números';
  if (f.password !== f.confirm) e.confirm = 'Las contraseñas no coinciden';
  return e;
};

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length) return;
    setLoading(true); setError('');
    try { await register({ name: form.name.trim(), email: form.email, password: form.password }); navigate('/dashboard', { replace: true }); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  const field = (name, label, type = 'text') => (
    <TextField label={label} name={name} type={type} value={form[name]} onChange={change}
      error={!!errors[name]} helperText={errors[name]} fullWidth />
  );

  return (
    <AuthLayout title="Crear cuenta" subtitle="Tu cuenta nueva tendrá el rol de usuario.">
      <Stack component="form" onSubmit={submit} spacing={2.5} noValidate>
        {error && <Alert severity="error">{error}</Alert>}
        {field('name', 'Nombre de jugador')}
        {field('email', 'Correo', 'email')}
        {field('password', 'Contraseña', 'password')}
        {field('confirm', 'Repite la contraseña', 'password')}
        <GDButton type="submit" disabled={loading}>{loading ? 'Creando...' : 'Crear cuenta'}</GDButton>
        <Typography variant="body2">
          ¿Ya tienes cuenta? <Link to="/login" style={{ color: '#7cff00' }}>Inicia sesión</Link>
        </Typography>
      </Stack>
    </AuthLayout>
  );
}
