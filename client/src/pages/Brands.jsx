// Markalarımız
import { useApi } from '../lib/api.js';
import PageHero from '../components/PageHero.jsx';
import SmartImage from '../components/SmartImage.jsx';
import { Loading, ErrorBox, EmptyBox } from '../components/LoadingError.jsx';

export default function Brands() {
  const { data: brands, loading, error } = useApi('/api/brands');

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
          ) : !Array.isArray(brands) || brands.length === 0 ? (
            <EmptyBox message="Marka bulunamadı." />
          ) : (
            <div className="brand-grid">
              {brands.map((b) => (
                <div className="brand-card" key={b.id}>
                  <div className="brand-card-logo">
                    <SmartImage src={b.logo} alt={`${b.name} logosu`} ratio="3 / 2" />
                  </div>
                  <h3>{b.name}</h3>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
