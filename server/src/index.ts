import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import { connectDB } from './db.js';
import { classesRouter } from './classes.routes.js';
import { AuthRouter } from './auth.routes.js';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import dns from 'node:dns';
import mongoose from 'mongoose';

const app = express();

const PORT = process.env.PORT ?? 4000;

const allowedOrigins = ['https://eduplatformonline.netlify.app', 'http://localhost:5173'];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        return callback(null, origin);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

app.use(helmet());
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.use('/api/classes', classesRouter);
app.use('/api/auth', AuthRouter);
app.use(
  '/api/auth',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many attempts, please try again later' },
  }),
);
app.use('/api/classes', classesRouter);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ message: 'Internal Server Error' });
});

if (process.env.NODE_ENV !== 'production') {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
}

if (process.env.NODE_ENV !== 'production') {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
}

export async function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set');
  await mongoose.connect(uri);
  console.log('MongoDB connected');
}

connectDB()
  .then(() => app.listen(PORT, () => console.log(`API: http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('DB connection failed', err);
    process.exit(1);
  });
