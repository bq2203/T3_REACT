import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import swaggerUi from 'swagger-ui-express';
import { openapi } from './docs/openapi.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || '*' }));
app.use(express.json());

app.get('/', (_req, res) => res.json({ status: 'ok', service: 'gd-backend' }));
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapi));

export default app;
