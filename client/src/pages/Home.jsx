// Ana Sayfa
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApi } from '../lib/api.js';
import SmartImage from '../components/SmartImage.jsx';
import { Loading, ErrorBox } from '../components/LoadingError.jsx';
import HeroShowcase from '../components/hero/HeroShowcase.jsx';

const QUICK_LINKS = [
  {
    to: '/urunlerimiz',
    title: 'Ürünler',
    text: "25.000'den fazla ürünle laboratuvar ve klinik ihtiyaçlarınız için tek adres.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M21 8 12 3 3 8l9 5 9-5Z" />
        <path d="M3 8v8l9 5 9-5V8" />
        <path d="M12 13v8" />
      </svg>
    ),
  },
  {
    to: '/teknik-servis',
    title: 'Teknik Destek',
    text: 'Uzman servis ekibimiz cihazlarınız için kurulum, bakım ve onarım hizmeti sunar.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4L15 12l-3-3 2.7-2.7Z" />
      </svg>
    ),
  },
  {
    to: '/egitimlerimiz',
    title: 'Eğitim',
    text: 'Ivoclar, Miyo ve Redon ürünleri için uygulamalı eğitim programları.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="m12 4 10 5-10 5L2 9l10-5Z" />
        <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
      </svg>
    ),
  },
  {
    to: '/blog',
    title: 'Blog',
    text: 'Sektörden haberler, ürün rehberleri ve uzman görüşleri.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 4h16v16H4z" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
  {
    to: '/bayilik-basvurusu',
    title: 'Temsilciler',
    text: 'Türkiye genelindeki bayi ağımıza katılın, birlikte büyüyelim.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
        <path d="M16 4a3.5 3.5 0 0 1 0 7" />
        <path d="M17.5 13.5a6.5 6.5 0 0 1 4 6" />
      </svg>
    ),
  },
];

function FeaturedProducts() {
  const { data: products, loading, error } = useApi('/api/products');

  const featured = useMemo(() => {
    if (!Array.isArray(products)) return [];
    const ovens = products.filter(
      (p) =>
        (p.category && String(p.category).toLowerCase().includes('firin')) ||
        (p.name && p.name.toLowerCase().includes('programat'))
    );
    return (ovens.length > 0 ? ovens : products).slice(0, 3);
  }, [products]);

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2>Öne Çıkan Ürünler</h2>
          <p>Programat fırın serisi ve daha fazlası, stoklarımızdan hemen teslim.</p>
        </div>
        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorBox message="Ürünler şu anda yüklenemiyor." />
        ) : (
          <div className="product-grid">
            {featured.map((p) => (
              <article className="product-card" key={p.id}>
                <div className="product-card-media">
                  <SmartImage src={p.image} alt={p.name} ratio="4 / 3" />
                  {p.inStock ? (
                    <span className="badge badge-stock">Stokta</span>
                  ) : (
                    <span className="badge badge-nostock">Sorunuz</span>
                  )}
                </div>
                <div className="product-card-body">
                  <p className="product-brand">{p.brand}</p>
                  <h3>{p.name}</h3>
                  <p className="product-desc">{p.description}</p>
                </div>
              </article>
            ))}
          </div>
        )}
        <div className="section-cta">
          <Link to="/urunlerimiz" className="btn btn-primary">
            Tüm Ürünleri Gör
          </Link>
        </div>
      </div>
    </section>
  );
}

function BrandStrip() {
  const { data: brands, loading, error } = useApi('/api/brands');
  if (loading || error || !Array.isArray(brands)) return null;

  return (
    <section className="section section-muted">
      <div className="container">
        <div className="section-head">
          <h2>Distribütörü Olduğumuz Markalar</h2>
          <p>Dental sektörün global liderleriyle çalışıyoruz.</p>
        </div>
        <div className="brand-strip">
          {brands.slice(0, 12).map((b) => (
            <div className="brand-strip-item" key={b.id} title={b.name}>
              <SmartImage src={b.logo} alt={b.name} ratio="3 / 2" />
            </div>
          ))}
        </div>
        <div className="section-cta">
          <Link to="/markalarimiz" className="btn btn-ghost">
            Tüm Markalar →
          </Link>
        </div>
      </div>
    </section>
  );
}

function CategoryShowcase() {
  const { data: categories, loading, error } = useApi('/api/categories');
  if (loading || error || !Array.isArray(categories)) return null;

  const groups = [
    { key: 'laboratuvar', title: 'Laboratuvar' },
    { key: 'klinik', title: 'Klinik' },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2>Ürün Kategorileri</h2>
          <p>Laboratuvar ve klinik ihtiyaçlarınıza göre kategorilere göz atın.</p>
        </div>
        <div className="category-groups">
          {groups.map((g) => (
            <div className="category-group" key={g.key}>
              <h3>{g.title}</h3>
              <div className="category-grid">
                {categories
                  .filter((c) => c.group === g.key)
                  .map((c) => (
                    <Link
                      key={c.slug}
                      to={`/urunlerimiz?kategori=${encodeURIComponent(c.slug)}`}
                      className="category-card"
                    >
                      <span>{c.name}</span>
                      <span className="category-arrow" aria-hidden="true">→</span>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogPreview() {
  const { data: posts, loading, error } = useApi('/api/posts');
  if (loading || error || !Array.isArray(posts)) return null;

  return (
    <section className="section section-muted">
      <div className="container">
        <div className="section-head">
          <h2>Blog'dan Son Yazılar</h2>
          <p>Ürün rehberleri ve sektör içerikleri.</p>
        </div>
        <div className="blog-grid">
          {posts.slice(0, 3).map((post) => (
            <article className="blog-card" key={post.id}>
              <div className="blog-card-media">
                <SmartImage src={post.image} alt={post.title} ratio="16 / 9" />
              </div>
              <div className="blog-card-body">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="section-cta">
          <Link to="/blog" className="btn btn-ghost">
            Tüm Yazılar →
          </Link>
        </div>
      </div>
    </section>
  );
}

function formatDate(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Home() {
  return (
    <>
      <HeroShowcase />

      <section className="section quicklinks-section">
        <div className="container">
          <div className="quicklinks">
            {QUICK_LINKS.map((q) => (
              <Link to={q.to} className="quicklink-card" key={q.to}>
                <span className="quicklink-icon">{q.icon}</span>
                <h3>{q.title}</h3>
                <p>{q.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FeaturedProducts />
      <BrandStrip />
      <CategoryShowcase />
      <BlogPreview />

      <section className="section training-banner">
        <div className="container training-banner-inner">
          <div>
            <h2>Eğitim ve Etkinlikler</h2>
            <p>
              Ivoclar, Miyo ve Redon ürünleri için uygulamalı eğitim
              programlarımıza katılın. Uzman eğitmenlerimizle bilginizi bir üst
              seviyeye taşıyın.
            </p>
          </div>
          <Link to="/egitimlerimiz" className="btn btn-light">
            Eğitim Takvimi ve Başvuru
          </Link>
        </div>
      </section>
    </>
  );
}
