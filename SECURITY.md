# 3S Medikal — Güvenlik Dokümanı

Son güncelleme: 14 Temmuz 2026 (güvenlik denetimi sonrası)

## 1. Mevcut Korumalar

### Backend (server/, Express — port 3001)
- **helmet**: HSTS, X-Content-Type-Options, X-Frame-Options (SAMEORIGIN), Referrer-Policy, CSP (`default-src 'self'`) başlıkları. `x-powered-by` kapalı.
- **Permissions-Policy**: camera, microphone, geolocation, payment tarayıcı özellikleri kapalı.
- **CORS**: Yalnızca izinli origin'lere `Access-Control-Allow-Origin` döner. Origin listesi `CORS_ORIGIN` ortam değişkeninden okunur (virgülle ayrılmış liste); tanımsızsa yalnızca `http://localhost:5173` (lokal dev). Metotlar GET/POST ile sınırlı.
- **Rate limit** (express-rate-limit):
  - Genel: 15 dakikada 300 istek / IP (tüm `/api`).
  - Form POST'ları: dakikada 5 istek / IP (`/api/contact`, `/api/dealership`) — 6. istek 429 döner.
- **trust proxy**: Varsayılan 0 (kapalı) — lokalde X-Forwarded-For sahteciliğiyle rate limit atlatılamaz. Prod'da tek reverse proxy için `TRUST_PROXY=1` ayarlanmalı (aşağıya bakınız). Asla `true` (sınırsız) yapılmamalı.
- **Girdi doğrulama** (express-validator): Tüm form alanlarında tip, uzunluk (ad 2-100, konu 2-150, mesaj 10-2000, e-posta ≤254, şehir 2-60), format (e-posta, telefon `^\+?[0-9\s()-]{7,20}$` — ReDoS riski yok, lineer) kontrolleri ve `.escape()` ile HTML kaçışlama. `?category=` parametresi `^[a-z0-9-]*$` + maks 60 karakter ile kısıtlı; geçersizse 400.
- **JSON gövde limiti**: 10 KB — büyük gövde 413 döner. Bozuk JSON 400 döner, stack trace sızmaz.
- **Merkezi hata yönetimi**: İstemciye asla stack trace / iç detay dönülmez; hatalar yalnızca sunucu logunda. Bilinmeyen rota → 404 JSON.
- **Dosya kaydı güvenliği** (`src/utils/dataStore.js`):
  - Dosya adı yalnızca sunucu tarafında üretilir (tip + timestamp + rastgele ek) — kullanıcı girdisi dosya adına **girmez**, path traversal mümkün değil. Tip ayrıca `contact`/`dealership` beyaz listesiyle kısıtlı.
  - Kaydedilen alanlar sabit beyaz listeden kopyalanır — fazladan/`__proto__` gibi alanlar diske yazılmaz, prototype pollution etkisiz.
  - Disk doldurma saldırısına karşı üst sınır: klasörde 5000 kayıt varsa yeni gönderim 503 ile reddedilir.
- **Honeypot** (`website` alanı): Bot doldurursa 200 dönülür ama hiçbir şey kaydedilmez (bot, tespit edildiğini anlamaz).
- **Zarif kapanış**: SIGINT/SIGTERM'de bağlantılar kapatılır.

### Frontend (client/, Vite + React)
- React'in varsayılan kaçışlaması kullanılır; kodda hiçbir yerde `dangerouslySetInnerHTML`, `innerHTML` veya `eval` yok.
- `?kategori=` URL parametresi yalnızca `encodeURIComponent` ile API sorgusuna ve düz metin olarak ekrana gider — XSS vektörü değil.
- `target="_blank"` bağlantılarının tümünde `rel="noopener noreferrer"` var (Header ve Footer sosyal medya linkleri).
- Google Maps iframe'i: `referrerPolicy="no-referrer"` + `sandbox` kısıtları ile gömülü.
- Dış görseller (3smedikal.com hotlink'leri dahil) `SmartImage` bileşeni üzerinden `referrerPolicy="no-referrer"` ile yüklenir; yüklenemezse güvenli placeholder gösterilir.
- İstemci kodunda hiçbir gizli anahtar/secret yok (denetlendi).

## 2. Tehdit Modeli

| Tehdit | Karşılık |
|---|---|
| Form spam / bot | Honeypot + form rate limit (5/dk/IP) |
| Disk doldurma (çok sayıda gönderim) | 10 KB gövde limiti + 5000 kayıt üst sınırı + rate limit |
| Path traversal (dosya adı enjeksiyonu) | Dosya adı tamamen sunucu üretimi; tip beyaz listesi |
| Prototype pollution (JSON gövde) | Alan beyaz listesi ile kopyalama; JSON.parse proto atamaz |
| Stored XSS (gönderimler ileride bir panelde gösterilirse) | Sunucuda `.escape()` ile HTML kaçışlama |
| Yansıtılmış XSS (URL parametresi) | React kaçışlaması + `encodeURIComponent` + sunucu regex doğrulaması |
| CORS üzerinden veri sızıntısı | Origin beyaz listesi |
| Rate limit atlatma (XFF sahteciliği) | `trust proxy` varsayılan kapalı; prod'da yalnızca 1 |
| Bilgi sızıntısı (hata mesajları) | Merkezi hata yakalayıcı, jenerik mesajlar |
| Clickjacking | X-Frame-Options: SAMEORIGIN |
| Referrer sızıntısı (dış görseller/iframe) | `referrerPolicy="no-referrer"` |

## 3. Prod'a Çıkmadan Önce ZORUNLU Adımlar

1. **`TRUST_PROXY=1`** ortam değişkeni: Site nginx/Cloudflare gibi **tek** bir reverse proxy arkasında çalışacaksa şart. Ayarlanmazsa tüm istekler proxy IP'sinden geliyor görünür ve rate limit tüm kullanıcıları birden kilitler. Birden fazla proxy katmanı varsa katman sayısı kadar ayarlayın; asla `true` yapmayın.
2. **`CORS_ORIGIN=https://3smedikal.com`** ortam değişkeni: Ayarlanmazsa yalnızca `http://localhost:5173`'e izin verilir ve prod frontend'i API'ye erişemez. Gerekirse virgülle birden fazla origin: `https://3smedikal.com,https://www.3smedikal.com`.
3. **HTTPS + HSTS**: TLS terminasyonu reverse proxy'de yapılmalı (Let's Encrypt vb.). helmet'in gönderdiği `Strict-Transport-Security` başlığı ancak HTTPS üzerinden etkilidir. HTTP → HTTPS yönlendirmesi proxy'de zorunlu kılınmalı.
4. **KVKK — kişisel veri**: `server/data/submissions/` klasörü form gönderimlerinden gelen **kişisel veri** (ad, e-posta, telefon, firma, şehir) içerir:
   - Klasöre erişim işletim sistemi düzeyinde kısıtlanmalı (yalnızca uygulama kullanıcısı, örn. `chmod 700`).
   - Bir **saklama süresi** belirlenmeli (örn. talep karşılandıktan sonra en fazla 2 yıl) ve süresi dolan kayıtlar düzenli silinmeli/anonimleştirilmeli.
   - Bu klasör asla web sunucusu tarafından statik olarak servis edilmemeli ve yedeklere şifresiz kopyalanmamalı.
   - Aydınlatma metni ve açık rıza akışı sitede yayınlanmalı.
5. **Secrets yalnızca ortam değişkenlerinde**: `.env` dosyaları git'e girmez (`.gitignore` kapsıyor). İleride SMTP/e-posta bildirimi eklenirse kimlik bilgileri koda değil env'e yazılmalı.
6. **`npm audit`** prod dağıtımından önce her iki pakette tekrar çalıştırılmalı; sunucu bağımlılıkları `server/package-lock.json` ile sabitlendi.

## 4. Bilinen / Kalan Riskler

- **esbuild ≤0.24.2 (moderate, yalnızca geliştirme)**: Vite 5'in kullandığı esbuild sürümünde dev sunucusuna herhangi bir web sitesinin istek gönderebilmesi açığı (GHSA-67mh-4wv8-2f99). **Yalnızca `npm run dev` çalışırken ve geliştirici makinesinde** geçerlidir; üretim build'ini etkilemez. Kalıcı çözüm Vite 8'e geçiş (breaking change) — planlı bir yükseltmede yapılmalı. Bu arada dev sunucusunu güvenilmeyen ağlarda açık bırakmayın.
- **Gönderimler için bildirim yok**: Form kayıtları yalnızca diske yazılır; ekip düzenli kontrol etmeli veya e-posta bildirimi eklenmeli.
- **5000 kayıt sınırına ulaşılırsa** yeni formlar 503 alır — kayıtlar düzenli arşivlenmeli.
- **CSP**: helmet'in varsayılan CSP'si API için yeterli; frontend statik dosyaları prod'da hangi sunucudan servis edilecekse orada da (nginx vb.) uygun bir CSP başlığı tanımlanmalı (dış görsel kaynağı `https://3smedikal.com` ve Google Maps iframe'i için `frame-src https://www.google.com` izinleriyle).

## 5. Güvenlik Bildirimi

Bir güvenlik açığı bulursanız lütfen kamuya açıklamadan önce info@3smedikal.com adresine bildirin.
