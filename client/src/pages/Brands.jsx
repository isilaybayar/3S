// Markalarımız
import { useApi } from '../lib/api.js';
import PageHero from '../components/PageHero.jsx';
import SmartImage from '../components/SmartImage.jsx';
import { Loading, ErrorBox, EmptyBox } from '../components/LoadingError.jsx';

// Sonsuz kayan logo şeridi: liste iki kez basılır, %50 kaydırınca
// döngü kusursuz tekrar eder. reverse=true ters yöne akar.
function BrandMarquee({ brands, reverse = false }) {
  return (
    <div className="brand-marquee">
      <div className={`brand-marquee-track ${reverse ? 'is-reverse' : ''}`}>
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
  );
}

export default function Brands() {
  const { data: brands, loading, error } = useApi('/api/brands');

  const list = Array.isArray(brands) ? brands : [];
  const half = Math.ceil(list.length / 2);
  const rowTop = list.slice(0, half);
  const rowBottom = list.slice(half);

  return (
    <>
      <PageHero
        title="Markalarımız"
        subtitle="Dental sektörün global liderlerinin Türkiye distribütörüyüz."
      />

      <section className="section">
        <div className="container">
          {loading ? (
            <Loading label="Markalar yükleniyor..." />
          ) : error ? (
            <ErrorBox message="Markalar yüklenemedi. Lütfen daha sonra tekrar deneyin." />
          ) : list.length === 0 ? (
            <EmptyBox message="Marka bulunamadı." />
          ) : (
            <div className="brand-marquee-rows">
              <BrandMarquee brands={rowTop} />
              <BrandMarquee brands={rowBottom.length > 0 ? rowBottom : rowTop} reverse />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
