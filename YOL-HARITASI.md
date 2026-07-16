# 3S Medikal Website — Canlıya Alma Yol Haritası

Bu doküman, elimizdeki React + Express projesini gerçek hayatta, 3smedikal.com adresinde güvenli ve sürdürülebilir şekilde çalıştırmak için gereken adımları sırasıyla anlatır. Her adımda ne yapılacağı ve nasıl yapılacağı açıklanmıştır.

---

## 1. Hosting Kararı (ilk yapılacak iş)

**Ne:** Sitenin nerede çalışacağına karar vermek. İki pratik yol var:

**Seçenek A — Yönetilen servisler (önerilen, en kolay):** Frontend'i Vercel'e (ücretsiz), backend'i Railway veya Render'a (aylık ~5$) bağlarsınız. GitHub repo'nuza push ettiğinizde otomatik yayınlanır. Sunucu yönetimi, SSL, güncelleme derdi yoktur.

**Seçenek B — Tek VPS (daha fazla kontrol):** Hetzner veya DigitalOcean'dan aylık ~5€'ya bir Ubuntu sunucu alınır. Nginx + PM2 ile ikisi de aynı makinede çalışır. Kurulum bilgisi gerektirir ama her şey sizin elinizdedir.

**Nasıl (Seçenek A):** vercel.com'da GitHub ile giriş → "Import Project" → 3S repo'sunu seçin → Root directory: `client` → Deploy. Railway'de aynı şekilde repo'yu bağlayıp root directory `server` seçin. Railway size `xxx.up.railway.app` gibi bir backend adresi verir.

**Nasıl (Seçenek B):** Sunucuda `nginx`, `nodejs`, `pm2` kurulur. `client` build alınıp (`npm run build`) çıkan `dist/` klasörü nginx'in servis ettiği dizine konur; `server` PM2 ile çalıştırılır (`pm2 start src/index.js --name 3s-api`); nginx `/api` isteklerini 3001 portuna yönlendirir (reverse proxy).

---

## 2. Alan Adı ve DNS

**Ne:** 3smedikal.com şu an eski WordPress sitesine bakıyor. Yeni site hazır olunca DNS kaydı yeni hostinge çevrilecek.

**Nasıl:** Alan adının yönetim paneline girin (hangi firmadan alındıysa — kayıt bilgisini whois'ten görebilirsiniz). Seçenek A'da Vercel size "şu CNAME/A kaydını ekleyin" der; paneldeki A kaydını Vercel IP'sine çevirirsiniz. API için `api.3smedikal.com` alt alan adı açıp Railway'e yönlendirmek en temizidir. **Önemli:** DNS değişikliğini site tamamen test edildikten sonra yapın; eski site o ana kadar yayında kalır. Geçiş öncesi TTL değerini 300 saniyeye düşürürseniz geri dönüş hızlı olur.

---

## 3. HTTPS (SSL Sertifikası)

**Ne:** Site kilitli (https) çalışmalı; tarayıcı güveni, SEO ve form güvenliği için şart.

**Nasıl:** Seçenek A'da otomatik — Vercel ve Railway sertifikayı kendileri kurar, yapacak bir şey yok. Seçenek B'de sunucuda `certbot` kurulur: `sudo certbot --nginx -d 3smedikal.com -d www.3smedikal.com` tek komutla ücretsiz Let's Encrypt sertifikası kurar ve otomatik yeniler.

---

## 4. Backend'i Prodüksiyona Hazırlama

**Ne:** Kod şu an geliştirme ayarlarıyla çalışıyor; canlı ortam ayarları gerekli.

**Yapılacaklar ve nasılı:**

**4a. Ortam değişkenleri:** Port, izin verilen origin ve SMTP bilgileri koda gömülü olmamalı. `server`'a `dotenv` ekleyip (`npm i dotenv`) `.env` dosyasından okutun: `PORT`, `CORS_ORIGIN=https://3smedikal.com`, `SMTP_HOST` vb. `.env` dosyası git'e girmez (zaten .gitignore'da olmalı); değerler hosting panelinde tanımlanır.

**4b. CORS güncellemesi:** `server/src/app.js` içindeki `http://localhost:5173` origin'i `process.env.CORS_ORIGIN` olarak değiştirin. Aksi halde canlı sitede formlar çalışmaz.

**4c. Proxy arkasında rate limit:** Vercel/Railway/nginx arkasında gerçek ziyaretçi IP'sini görmek için Express'e `app.set('trust proxy', 1)` eklenmeli; yoksa rate limit tüm ziyaretçileri tek IP sanır.

**4d. Form gönderimlerini e-postaya bağlama:** Şu an formlar dosyaya kaydediliyor. `nodemailer` ekleyip (`npm i nodemailer`) contact/dealership endpoint'lerinde info@3smedikal.com'a mail attırın. SMTP bilgisi olarak mevcut kurumsal mail sağlayıcınızın (ör. Yandex/Google Workspace/hosting maili) SMTP ayarları kullanılır. Alternatif: Resend veya Brevo gibi servislerin ücretsiz katmanı (günde 100-300 mail) daha az sorun çıkarır. Dosyaya kaydetme yedek olarak kalabilir.

**4e. Loglama:** Hataları görebilmek için basit bir logger (`pino` veya `morgan`) ekleyin. Seçenek A'da loglar zaten panelde görünür.

---

## 5. Ürün İçeriği ve Görseller

**Ne:** Sitede şu an 16 örnek ürün var ve görseller eski siteden hotlink. Gerçek katalog ve kendi görselleriniz gerekli.

**Nasıl:** (1) Hero'daki 3 Programat görselini indirip `client/public/images/products/` altına koyun ve `server/data/products.json`'daki URL'leri `/images/products/dosya.png` yapın. (2) Katalogdaki tüm ürünler için marka sitelerinden temiz (tercihen şeffaf PNG) görseller toplayın. (3) Ürün sayısı büyüyecekse (yüzlerce+), JSON dosyası yerine bir veritabanına geçin — en pratik yol SQLite (`better-sqlite3`, sunucu gerektirmez) veya ücretsiz PostgreSQL (Railway/Supabase). (4) Ürünleri sizin ekleyip düzenleyebilmeniz için ileride basit bir yönetim paneli veya Strapi gibi ücretsiz bir CMS eklenebilir — bunu ayrı bir faz olarak planlayın, site onsuz da yayına girebilir.

---

## 6. SEO ve Eski Siteden Geçiş

**Ne:** Google'da mevcut sıralamayı kaybetmemek ve yeni sitenin indekslenmesini sağlamak.

**Nasıl:** (1) Her sayfaya doğru `<title>` ve `description` ekleyin — React'te `react-helmet-async` paketi ile sayfa bazlı yapılır. (2) `sitemap.xml` ve `robots.txt` oluşturup `client/public/` içine koyun. (3) Eski WordPress URL'lerinden yenilerine 301 yönlendirme kurun (ör. `/hakkimizda/` → `/hakkimizda`, `/product-category/...` → `/urunlerimiz?kategori=...`) — Vercel'de `vercel.json` redirects bölümüyle yapılır. (4) Google Search Console'a siteyi ekleyip sitemap'i gönderin. (5) Not: Site bir SPA olduğu için Google indeksler ama kusursuz SEO isteniyorsa ileride Next.js'e geçiş (sunucu tarafı render) düşünülebilir; ilk yayın için şart değil.

---

## 7. KVKK ve Yasal Zorunluluklar

**Ne:** İletişim ve bayilik formları kişisel veri topluyor; Türkiye'de KVKK kapsamındasınız.

**Nasıl:** (1) Bir KVKK aydınlatma metni ve gizlilik politikası sayfası ekleyin (avukatınızdan veya hazır şablonlardan uyarlanır). (2) Formlara "Kişisel verilerimin işlenmesini kabul ediyorum" onay kutusu ekleyin ve backend'de bu alan doğrulansın. (3) Çerez kullanımı eklenirse (ör. Google Analytics) çerez bildirimi gösterin — Plausible gibi çerezsiz analitik kullanırsanız banner gerekmez. (4) Sitenin alt bilgisine şirket unvanı, adres ve iletişim bilgilerini koyun (zaten mevcut).

---

## 8. Analitik ve İzleme

**Ne:** Kaç kişi geliyor, site ayakta mı, hata var mı — bunları görmek.

**Nasıl:** (1) Ziyaretçi analitiği: Google Analytics 4 (ücretsiz, çerez bildirimi gerekir) veya Plausible/Umami (çerezsiz). Tek script etiketi `index.html`'e eklenir. (2) Çalışma takibi: UptimeRobot (ücretsiz) hem siteyi hem `api.3smedikal.com/api/health` adresini 5 dakikada bir kontrol edip site düşerse mail atar. (3) Hata takibi: Sentry'nin ücretsiz katmanı frontend ve backend hatalarını raporlar (isteğe bağlı, ikinci faz).

---

## 9. CI/CD — Otomatik Yayınlama

**Ne:** Kod değişikliğinin elle uğraşmadan canlıya gitmesi.

**Nasıl:** Seçenek A'da kendiliğinden var: `git push` → Vercel/Railway otomatik build alıp yayınlar. Ayrıca GitHub'da `main` branch'ini koruyup değişiklikleri önce ayrı branch'te test etmek iyi pratiktir. Seçenek B'de basit bir GitHub Actions workflow'u (push'ta sunucuya SSH ile bağlanıp `git pull && npm run build && pm2 restart`) kurulur.

---

## 10. Yayın Öncesi Test ve Güvenlik Kontrolü

**Ne:** DNS'i çevirmeden önce son kontrol listesi.

**Nasıl:** (1) Tüm sayfaları masaüstü + mobilde gezin; formları gerçekten gönderin ve mailin ulaştığını doğrulayın. (2) Chrome'da Lighthouse raporu çalıştırın (DevTools → Lighthouse); performans ve erişilebilirlik 90+ hedefleyin. (3) Güvenlik: `npm audit` çıktısı temiz olsun; rate limit'in canlıda çalıştığını (arka arkaya 6 form denemesi → 429) test edin; https://securityheaders.com'da domaininizi tarayın. (4) Eski WordPress sitesinin tam yedeğini alın (geri dönüş ihtimaline karşı). (5) Her şey tamamsa DNS'i çevirin; ilk 24 saat formları ve Search Console'u izleyin.

---

## 11. Yayın Sonrası Bakım

**Ne:** Sitenin sağlıklı kalması.

**Nasıl:** Ayda bir `npm audit` ve paket güncellemesi; form kayıtlarının/veritabanının haftalık yedeği (Seçenek A'da Railway otomatik yedek sunar); içerik güncellemeleri için ürün JSON/DB'sini düzenleyip push etmek yeterli. Sertifika ve sunucu güncellemeleri Seçenek A'da otomatiktir.

---

## Önerilen Sıra ve Kabaca Süre

| Adım | Süre | Bağımlılık |
|---|---|---|
| 1. Hosting seçimi + kurulum | 1 gün | Repo GitHub'da olmalı |
| 4. Backend prod ayarları (env, CORS, mail) | 1-2 gün | — |
| 5. Görseller + gerçek ürün içeriği | 1-2 hafta (içeriğe bağlı) | — |
| 6. SEO + yönlendirmeler | 1-2 gün | Sayfalar netleşmiş olmalı |
| 7. KVKK metinleri + form onayı | 1-2 gün | — |
| 8. Analitik + uptime izleme | Yarım gün | Hosting hazır |
| 10. Test + güvenlik kontrolü | 1-2 gün | Hepsi bitmiş olmalı |
| 2-3. DNS geçişi + SSL | Birkaç saat | Test tamam |

Toplamda içerik hazırlığı hariç yaklaşık 1 hafta, içerikle birlikte 2-4 hafta gerçekçi bir hedeftir.

**Kaba maliyet:** Seçenek A ile aylık ~5-10$ (Vercel ücretsiz + Railway ~5$) + alan adı yıllık ücreti. Seçenek B ile aylık ~5-8€ VPS.
