// Ana sayfa hero vitrini — öne çıkan 3 ürün (tek merkezi kaynak)
//
// Ürün bilgileri server/data/products.json ile birebir aynıdır ve slug ile
// eşleştirilir. Sayfa açılışında API yanıtı beklenmeden aşağıdaki yedek
// kopya kullanılır; API yanıtı geldiğinde alanlar sunucu verisiyle güncellenir.
// Görsel kaynakları: 3smedikal.com (mevcut canlı site, WordPress medya
// kütüphanesinde ilgili ürünlere bağlı resmi ürün görselleri).

const FEATURED_FALLBACK = [
  {
    id: 1,
    name: 'Programat P310/G2 200-240V/50-60Hz',
    slug: 'programat-p310-g2',
    category: 'firinlar',
    brand: 'Ivoclar Vivadent',
    image: 'https://3smedikal.com/wp-content/uploads/2025/07/Ivoclar-PROGRAMAT-P310-G2.png',
    inStock: true,
    description:
      'Kompakt ve güvenilir seramik fırını. Kanıtlanmış Programat pişirme teknolojisi, QTK2 muffle ısıtma sistemi ve kullanıcı dostu arayüzü ile laboratuvarlar için ideal giriş modeli.',
  },
  {
    id: 2,
    name: 'Programat P510/G2 200-240V/50-60Hz',
    slug: 'programat-p510-g2',
    category: 'firinlar',
    brand: 'Ivoclar Vivadent',
    image: 'https://3smedikal.com/wp-content/uploads/2025/07/p510-01-700x700.jpg',
    inStock: true,
    description:
      'Geniş renkli dokunmatik ekran, IRT kızılötesi teknolojisi ve otomatik program seçimi ile üst düzey pişirme sonuçları sunan orta segment seramik fırını.',
  },
  {
    id: 3,
    name: 'Programat P710/G2 200-240V/50-60Hz',
    slug: 'programat-p710-g2',
    category: 'firinlar',
    brand: 'Ivoclar Vivadent',
    image: 'https://3smedikal.com/wp-content/uploads/2025/07/Programat_P710_G2_1.jpg',
    inStock: true,
    description:
      'Programat serisinin amiral gemisi. Kızılötesi görüntüleme (IRT), dijital renk asistanı (DSA) ve maksimum pişirme hassasiyeti ile en zorlu estetik çalışmalar için.',
  },
];

export const FEATURED_SLUGS = FEATURED_FALLBACK.map((p) => p.slug);

// Kategori slug → Türkçe etiket (kategori API'siyle uyumlu)
const HERO_CATEGORY_LABELS = {
  firinlar: 'Fırınlar',
};

export function getHeroCategoryLabel(product) {
  return HERO_CATEGORY_LABELS[product.category] || product.category;
}

// Ürünün gerçek rotasına giden CTA (ürün detay sayfası olmadığı için
// kategori filtreli ürün listesine yönlendirir).
export function getHeroProductCta(product) {
  return {
    to: `/urunlerimiz?kategori=${encodeURIComponent(product.category)}`,
    label: 'Ürünü İncele',
  };
}

// API'den gelen ürün listesiyle yedek veriyi birleştirir.
export function resolveFeaturedProducts(apiProducts) {
  return FEATURED_FALLBACK.map((fallback) => {
    const match = Array.isArray(apiProducts)
      ? apiProducts.find((p) => p && p.slug === fallback.slug)
      : null;
    return match ? { ...fallback, ...match } : fallback;
  });
}
