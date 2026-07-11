# 3S Medikal — Yeni Website

React (Vite) frontend + Node.js/Express backend. İçerik mevcut 3smedikal.com sitesinden alındı.

## Çalıştırma

İki ayrı terminalde:

```bash
# Backend (port 3001)
cd server
npm install
npm start

# Frontend (port 5173)
cd client
npm install
npm run dev
```

Tarayıcıda: http://localhost:5173

## Yapı

- `client/` — React sitesi: Ana Sayfa, Hakkımızda, Ürünlerimiz, Markalarımız, Blog, Eğitimlerimiz, İletişim, Teknik Servis, Bayilik Başvurusu
- `server/` — Express API: ürünler, kategoriler, markalar, blog + form endpoint'leri
- `server/data/` — JSON veri (16 ürün, 12 marka, 4 blog yazısı). Ürün eklemek için `products.json` düzenlenir.
- `server/data/submissions/` — form gönderimleri buraya kaydedilir
- `SPEC.md` — site spesifikasyonu ve API sözleşmesi

## Güvenlik

helmet (CSP, nosniff, frame-options), CORS (sadece frontend origin), rate limiting (formlarda 5/dk), express-validator ile input validation + sanitization, 10kb body limiti, honeypot spam koruması, hata mesajlarında iç detay sızdırma yok.

## Yapılacaklar (prodüksiyon öncesi)

- Form gönderimlerini e-postaya bağlama (şu an dosyaya kaydediliyor)
- Ürün görsellerinin `client/public/images/products/` altına eklenmesi
- Domain + HTTPS + hosting kurulumu (ör. frontend: statik build, backend: Node hosting)
- CORS origin'ini prodüksiyon domain'ine güncelleme
