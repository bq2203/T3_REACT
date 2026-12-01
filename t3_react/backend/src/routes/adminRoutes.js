import { Router } from 'express';
import { pool } from '../config/db.js';
import { verifyToken, requireRole } from '../middlewares/auth.js';

const router = Router();

// Ejemplo de ruta solo para admin: lista de usuarios
router.get('/users', verifyToken, requireRole('admin'), async (_req, res) => {
  const { rows } = await pool.query(
    `SELECT u.id, u.name, u.email, r.name AS role
     FROM users u JOIN roles r ON r.id = u.role_id ORDER BY u.id`
  );
  res.json(rows);
});

export default router;
