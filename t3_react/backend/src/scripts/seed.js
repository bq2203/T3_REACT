// Crea las tablas y los usuarios fijos en Neon. Ejecutar una vez: npm run seed
import bcrypt from 'bcryptjs';
import { pool } from '../config/db.js';

const fixedUsers = [
  { name: 'Administrador', email: 'admin@gd.com', password: 'Admin123', role: 'admin' },
  { name: 'Lector', email: 'user@gd.com', password: 'User1234', role: 'user' },
];

async function run() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS roles (
      id SERIAL PRIMARY KEY,
      name VARCHAR(20) UNIQUE NOT NULL
    );
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(80) NOT NULL,
      email VARCHAR(120) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role_id INTEGER NOT NULL REFERENCES roles(id),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  for (const r of ['admin', 'user']) {
    await pool.query('INSERT INTO roles (name) VALUES ($1) ON CONFLICT (name) DO NOTHING', [r]);
  }

  for (const u of fixedUsers) {
    const hash = await bcrypt.hash(u.password, 10);
    await pool.query(
      `INSERT INTO users (name, email, password_hash, role_id)
       VALUES ($1, $2, $3, (SELECT id FROM roles WHERE name = $4))
       ON CONFLICT (email) DO NOTHING`,
      [u.name, u.email, hash, u.role]
    );
  }
  console.log('Tablas y usuarios fijos listos');
  await pool.end();
}

run().catch((e) => { console.error(e); process.exit(1); });
