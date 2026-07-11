import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { generalLimiter } from './middleware/rateLimiters.js';
import apiRouter from './routes/api.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

const app = express();

// Proxy arkasında doğru IP tespiti gerekirse: app.set('trust proxy', 1);
app.disable('x-powered-by');

// --- Güvenlik middleware'leri ---
app.use(helmet());

app.use(
  cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  })
);

// JSON body limiti — büyük payload saldırılarına karşı
app.use(express.json({ limit: '10kb' }));

// Genel rate limit (tüm /api istekleri)
app.use('/api', generalLimiter);

// --- Rotalar ---
app.use('/api', apiRouter);

// --- Hata yönetimi ---
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
