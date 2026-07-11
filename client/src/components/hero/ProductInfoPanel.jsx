// Aktif ürün bilgi paneli — cam efektli kart; marka, ürün adı, kategori,
// kısa açıklama, CTA ve gezinme kontrolleri. İçerik, ürün öne geldiğinde
// kademeli olarak açılır.
import { Link } from 'react-router-dom';
import { getHeroCategoryLabel, getHeroProductCta } from '../../data/heroShowcase.js';

function ChevronIcon({ direction }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {direction === 'left' ? <path d="m14.5 5-7 7 7 7" /> : <path d="m9.5 5 7 7-7 7" />}
    </svg>
  );
}

export default function ProductInfoPanel({ products, rotation }) {
  const { infoIndex, infoPhase, activeIndex, prev, next, select } = rotation;
  const product = products[infoIndex] || products[0];
  if (!product) return null;

  const cta = getHeroProductCta(product);
  const phaseClass =
    infoPhase === 'in' ? ' info-in' : infoPhase === 'out' ? ' info-out' : ' info-hidden';

  return (
    <div className={`hero-info${phaseClass}`}>
      <div className="hero-info-content" aria-live="polite">
        <p className="info-brand">{product.brand}</p>
        <h2 className="info-name">{product.name}</h2>
        <p className="info-meta">
          <span className="info-chip">{getHeroCategoryLabel(product)}</span>
          {product.inStock ? <span className="info-chip info-chip-stock">Stokta</span> : null}
        </p>
        <p className="info-desc">{product.description}</p>
        <div className="info-actions">
          <Link to={cta.to} className="btn btn-light btn-sm">
            {cta.label}
          </Link>
        </div>
      </div>
      <div className="hero-info-foot">
        <div className="stage-nav">
          <button type="button" className="stage-nav-btn" onClick={prev} aria-label="Önceki ürün">
            <ChevronIcon direction="left" />
          </button>
          <button type="button" className="stage-nav-btn" onClick={next} aria-label="Sonraki ürün">
            <ChevronIcon direction="right" />
          </button>
        </div>
        <div className="hero-dots" role="tablist" aria-label="Vitrindeki ürünler">
          {products.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={i === activeIndex}
              aria-label={`${i + 1}. ürün: ${p.name}`}
              className={i === activeIndex ? 'dot dot-active' : 'dot'}
              onClick={() => select(i)}
            />
          ))}
        </div>
        <span className="info-counter">
          {activeIndex + 1} / {products.length}
        </span>
      </div>
    </div>
  );
}
