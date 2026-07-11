// Bilinmeyen rotalar için 404
export function notFoundHandler(req, res) {
  res.status(404).json({ success: false, message: 'Kaynak bulunamadı.' });
}

// Merkezi hata yakalayıcı — iç detay / stack trace sızdırmaz
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  // Sunucu tarafında logla (istemciye asla gönderme)
  console.error(`[HATA] ${req.method} ${req.originalUrl}:`, err.message);

  // body-parser hataları (bozuk JSON, limit aşımı vb.)
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ success: false, message: 'İstek gövdesi çok büyük.' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Geçersiz JSON gövdesi.' });
  }

  const status = err.status && err.status >= 400 && err.status < 600 ? err.status : 500;
  res.status(status).json({
    success: false,
    message: status >= 500 ? 'Sunucu hatası oluştu. Lütfen daha sonra tekrar deneyin.' : 'İstek işlenemedi.',
  });
}
