# 3S Medikal — Yeni Website Spec

Kaynak: 3smedikal.com (mevcut WordPress sitesinin yenilenmesi)
Stack: React (Vite) frontend `client/` + Node.js/Express backend `server/`
Dil: Türkçe (tüm UI metinleri Türkçe)

## Şirket Bilgileri
- **3S Medikal Ticaret Limited Şirketi** — 2002'de "stok, servis ve satış" prensipleriyle kuruldu.
- Dental sektörde global liderlerin Türkiye distribütörü; diş laboratuvarları ve kliniklere hizmet.
- İzmir Çamdibi'nde 4 katlı 1500 m² merkez bina + İstanbul Şişli şubesi.
- 25.000'den fazla ürün.

### İletişim
- Merkez: Tuna Mah. 5500/2 Sokak No:2-6A Bornova / İzmir — (+90) 232 368 54 10
- İstanbul: Merkez Mah. Bağlar Cad. No:14 Kağıthane Ofispark D Blok BB No:4 K:1 Kağıthane / İstanbul — (+90) 212 296 98 68
- E-posta: info@3smedikal.com
- Çalışma: Pzt–Cum 9:00–18:00, Cmt 10:00–14:00
- Sosyal: facebook.com/3smedikaldisdeposu, instagram.com/3s_medikal

## Sayfalar
1. **Ana Sayfa** — hero slider (Zubler, Programat serisi, Redon), hızlı erişim kartları (Ürünler, Teknik Destek, Eğitim, Blog, Temsilciler), öne çıkan ürünler (Fırınlar), marka logoları, ürün kategorileri, blog önizleme, eğitim/etkinlik bölümü
2. **Hakkımızda** — şirket hikayesi (yukarıdaki metin)
3. **Ürünlerimiz** — kategori filtreli ürün listesi (API'den)
4. **Markalarımız** — marka grid'i
5. **Blog** — yazı listesi (API'den)
6. **Eğitimlerimiz** — Ivoclar, Miyo, Redon eğitimleri + eğitim talep formu
7. **İletişim** — iki ofis bilgisi, harita (Google Maps embed), iletişim formu
8. **Teknik Servis** — destek talep formu
9. **Bayilik Başvurusu** — başvuru formu

## Ürün Kategorileri
- Laboratuvar: Fırınlar, Lab. Cihazları, Lab. Frezleri, Lab. Sarf Malzemeleri, CAD/CAM Kazıyıcılar
- Klinik: Klinik Cihazlar, Klinik Sarf Malzemeleri

### Örnek Ürünler (seed data)
- Programat P310/G2 200-240V/50-60Hz (Fırınlar, Ivoclar)
- Programat P510/G2 200-240V/50-60Hz (Fırınlar, Ivoclar)
- Programat P710/G2 200-240V/50-60Hz (Fırınlar, Ivoclar)

## Markalar
Ivoclar Vivadent, Renfert GmbH, Acurata, S&S Scheftner GmbH, Eisenbacher, Besmile Medical Technology, Zubler USA, HBD Hanbang 3D Tech Co., Klasse 4 Dental, Kavo Dental Excellence, HPdent GmbH, Dreve ProDiMed GmbH

## Blog Yazıları (seed)
- Diş Hekimliğinde Hassasiyetin Anahtarı: Acurata
- MİYO Diş Estetiğinde Detayların Gücü
- Hangi Ürün Sizin İçin Doğru?
- Hangi Redon Cihazı Size Uygun?

## API Sözleşmesi (server, port 3001, prefix /api)
- `GET /api/products?category=<slug>` → `[{id, name, slug, category, brand, image, inStock, description}]`
- `GET /api/categories` → `[{slug, name, group}]` (group: "laboratuvar" | "klinik")
- `GET /api/brands` → `[{id, name, logo}]`
- `GET /api/posts` → `[{id, title, slug, excerpt, date, image}]`
- `POST /api/contact` → `{name, email, phone?, subject, message}` (validation zorunlu)
- `POST /api/dealership` → bayilik başvurusu `{company, name, email, phone, city, message}`
- Veri: JSON dosyaları (server/data/), DB gerekmez.

## Güvenlik Gereksinimleri
- helmet, cors (sadece frontend origin), express-rate-limit (form endpoint'lerinde sıkı)
- Tüm girdilerde validation + sanitization (express-validator)
- Hata mesajlarında iç detay sızdırma yok; JSON body limit
- Frontend: XSS'e karşı dangerouslySetInnerHTML kullanma; form honeypot alanı
