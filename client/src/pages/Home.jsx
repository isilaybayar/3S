// Ana Sayfa
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApi } from '../lib/api.js';
import SmartImage from '../components/SmartImage.jsx';
import { Loading, ErrorBox } from '../components/LoadingError.jsx';
import VideoHero from '../components/hero/VideoHero.jsx';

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
  if (loading || error || !Array.isArray(brands) || brands.length === 0) return null;

  return (
    <section className="section section-muted">
      <div className="container">
        <div className="section-head">
          <h2>Distribütörü Olduğumuz Markalar</h2>
          <p>Dental sektörün global liderleriyle çalışıyoruz.</p>
        </div>
        {/* Markalar sayfasıyla aynı görünüm: tek sıra, soldan sağa sürekli
            kayar, fare üzerine gelince durmaz (no-pause). */}
        <div className="brand-marquee no-pause">
          <div className="brand-marquee-track is-reverse">
            {[false, true].map((dup) =>
              brands.map((b) => (
                <div
                  className="brand-marquee-item"
                  key={`${b.id}-${dup ? 'dup' : 'org'}`}
                  aria-hidden={dup}
                >
                  <div className="brand-marquee-logo">
                    <SmartImage src={b.logo} alt={dup ? '' : `${b.name} logosu`} ratio="3 / 2" />
                  </div>
                  <span className="brand-marquee-name">{b.name}</span>
                </div>
              ))
            )}
          </div>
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

export default function Home() {
  return (
    <>
      <VideoHero />

      <FeaturedProducts />
      <BrandStrip />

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
