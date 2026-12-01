// Servicio de autenticación simulado con localStorage.
// Para producción reemplaza el interior de cada función por llamadas a tu API.
const USERS_KEY = 'gd_users';
const SESSION_KEY = 'gd_session';
const wait = (ms = 400) => new Promise((r) => setTimeout(r, ms));

const seed = [
  { id: 1, name: 'RobTop', email: 'admin@gd.com', password: 'Admin123', role: 'admin' },
  { id: 2, name: 'Jugador', email: 'user@gd.com', password: 'User1234', role: 'user' },
];

const readUsers = () => {
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) { localStorage.setItem(USERS_KEY, JSON.stringify(seed)); return seed; }
  return JSON.parse(raw);
};

const toSession = ({ password, ...user }) => user;

export const authService = {
  getSession: () => JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'),
  async login(email, password) {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  localStorage.setItem('gd_token', data.token);
  localStorage.setItem(SESSION_KEY, JSON.stringify(data.user));
  return data.user;
},
  async register({ name, email, password }) {
    await wait();
    const users = readUsers();
    if (users.some((x) => x.email === email.toLowerCase())) throw new Error('Ese correo ya está registrado');
    const u = { id: Date.now(), name, email: email.toLowerCase(), password, role: 'user' };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, u]));
    localStorage.setItem(SESSION_KEY, JSON.stringify(toSession(u)));
    return toSession(u);
  },
  async recover(email) {
    await wait();
    // Por seguridad no se revela si el correo existe
    return { ok: true, email };
  },
  logout: () => localStorage.removeItem(SESSION_KEY),
  listUsers: () => readUsers().map(toSession),
};
