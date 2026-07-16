import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { generalLimiter } from './middleware/rateLimiters.js';
import apiRouter from './routes/api.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

const app = express();

// trust proxy: rate limiter IP tespiti için kritik.
// - Lokal gelistirme: kapali (0) → req.ip = soket adresi, X-Forwarded-For
//   sahteciligi ile rate limit atlatilamaz.
// - PROD (nginx/Cloudflare gibi TEK reverse proxy arkasinda): TRUST_PROXY=1
//   yapin; aksi halde tum istekler proxy IP'sinden geliyor gorunur ve
//   rate limit tum kullanicilari birden kilitler.
// Asla 'true' (sinirsiz) yapmayin — XFF spoofing'e kapi acar.
app.set('trust proxy', Number.parseInt(process.env.TRUST_PROXY ?? '0', 10) || 0);
app.disable('x-powered-by');

// --- Güvenlik middleware'leri ---
// helmet varsayilanlari: HSTS, X-Content-Type-Options, X-Frame-Options,
// Referrer-Policy: no-referrer, CSP (default-src 'self') vb.
// NOT: HSTS basligi ancak HTTPS uzerinden sunuldugunda etkilidir —
// prod'da TLS terminasyonu (nginx/Cloudflare) sart.
app.use(helmet());

// Permissions-Policy: helmet bu basligi eklemez; API'nin tarayici
// ozelliklerine ihtiyaci yok, hepsini kapat.
app.use((req, res, next) => {
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  next();
});

// CORS: izinli origin(ler) ortam degiskeninden okunur (virgulle ayrilmis
// liste desteklenir). Prod'a gecis tek env degiskeni: CORS_ORIGIN=https://3smedikal.com
const ALLOWED_ORIGINS = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: ALLOWED_ORIGINS,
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
