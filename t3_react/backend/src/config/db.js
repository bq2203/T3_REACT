import 'dotenv/config';
import pg from 'pg';

// Conexión a Neon (PostgreSQL). Neon exige SSL.
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});
