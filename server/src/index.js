import app from './app.js';

const PORT = process.env.PORT || 3001;

const server = app.listen(PORT, () => {
  console.log(`3S Medikal API ${PORT} portunda çalışıyor`);
});

// Zarif kapanış
const shutdown = (signal) => {
  console.log(`${signal} alındı, sunucu kapatılıyor...`);
  server.close(() => process.exit(0));
  // 5 sn içinde kapanmazsa zorla çık
  setTimeout(() => process.exit(1), 5000).unref();
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
