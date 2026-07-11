import rateLimit from 'express-rate-limit';

// Genel limit: 15 dakikada 300 istek / IP
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Çok fazla istek gönderildi. Lütfen daha sonra tekrar deneyin.',
  },
});

// Form (POST) endpoint'leri için sıkı limit: dakikada 5 istek / IP
export const formLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Çok fazla form gönderimi yapıldı. Lütfen bir dakika sonra tekrar deneyin.',
  },
});
