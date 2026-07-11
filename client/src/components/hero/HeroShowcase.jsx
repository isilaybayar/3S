// Ana sayfa hero'su — dönen ürün platformu vitrini.
// Sol: sabit başlık + CTA ve aktif ürün bilgi paneli; sağ: sahne.
import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApi } from '../../lib/api.js';
import { resolveFeaturedProducts } from '../../data/heroShowcase.js';
import useShowcaseRotation from './useShowcaseRotation.js';
import RotatingStage from './RotatingStage.jsx';
import ProductInfoPanel from './ProductInfoPanel.jsx';

export default function HeroShowcase() {
  const { data: apiProducts } = useApi('/api/products');
  const products = useMemo(() => resolveFeaturedProducts(apiProducts), [apiProducts]);
  const rotation = useShowcaseRotation({ count: products.length });

  // Üç vitrin görselini önceden yükle (geçişlerde takılma olmasın).
  useEffect(() => {
    products.forEach((p) => {
      if (p.image) {
        const img = new Image();
        img.src = p.image;
      }
    });
  }, [products]);

  return (
    <section className="hero" ref={rotation.rootRef} aria-label="Öne çıkan ürün vitrini">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="container hero-showcase-inner">
        <div className="hero-copy">
          <p className="hero-kicker">3S Medikal — Stok, Servis, Satış</p>
          <h1>Dental Teknolojide Güvenilir Çözüm Ortağınız</h1>
          <p className="hero-text">
            Ivoclar Programat fırın serisi ve 25.000&#39;den fazla ürün, dental
            sektörün global liderlerinden 3S Medikal güvencesiyle stoklarımızda.
          </p>
          <div className="hero-actions">
            <Link to="/urunlerimiz" className="btn btn-light">
              Ürünleri İncele
            </Link>
            <Link to="/iletisim" className="btn btn-outline-light">
              Bize Ulaşın
            </Link>
          </div>
        </div>
        <RotatingStage products={products} rotation={rotation} />
        <ProductInfoPanel products={products} rotation={rotation} />
      </div>
    </section>
  );
}
