// Hakkımızda
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';

const STATS = [
  { value: '2002', label: 'Kuruluş Yılı' },
  { value: '25.000+', label: 'Ürün Çeşidi' },
  { value: '1.500 m²', label: 'Merkez Bina' },
  { value: '2', label: 'Ofis (İzmir + İstanbul)' },
];

export default function About() {
  return (
    <>
      <PageHero
        title="Hakkımızda"
        subtitle="Stok, Servis ve Satış prensipleriyle 2002'den bu yana hizmetinizdeyiz."
      />

      <section className="section">
        <div className="container about-layout">
          <div className="about-text">
            <h2>3S Medikal Ticaret Limited Şirketi</h2>
            <p>
              3S Medikal, 2002 yılında <strong>"stok, servis ve satış"</strong>{' '}
              prensipleri üzerine kurulmuştur. Adını da bu üç temel ilkeden alan
              şirketimiz, kurulduğu günden bu yana dental sektörde güvenilir bir
              çözüm ortağı olmayı hedeflemiştir.
            </p>
            <p>
              Dental sektörün global liderlerinin Türkiye distribütörü olarak,
              diş laboratuvarları ve kliniklere geniş bir ürün yelpazesiyle
              hizmet veriyoruz. 25.000'den fazla ürün çeşidimizle,
              müşterilerimizin ihtiyaç duyduğu ürünleri stoklarımızdan hızlıca
              temin edebiliyoruz.
            </p>
            <p>
              İzmir Çamdibi'nde yer alan 4 katlı, 1.500 m²'lik merkez binamız ve
              İstanbul Şişli şubemizle Türkiye genelinde müşterilerimize
              ulaşıyoruz. Deneyimli satış ekibimiz, uzman teknik servis
              kadromuz ve güçlü stok altyapımızla sektörde fark yaratıyoruz.
            </p>
            <h3>Değerlerimiz</h3>
            <ul className="about-values">
              <li>
                <strong>Stok:</strong> Geniş ürün gamını her zaman hazır
                bulundurarak müşterilerimizin bekleme süresini en aza indiriyoruz.
              </li>
              <li>
                <strong>Servis:</strong> Satış öncesi ve sonrası teknik destek ile
                cihazlarınızın kesintisiz çalışmasını sağlıyoruz.
              </li>
              <li>
                <strong>Satış:</strong> Doğru ürünü, doğru fiyata ve doğru
                zamanda sunarak uzun soluklu iş ortaklıkları kuruyoruz.
              </li>
            </ul>
            <div className="about-cta">
              <Link to="/urunlerimiz" className="btn btn-primary">
                Ürünlerimizi Keşfedin
              </Link>
              <Link to="/iletisim" className="btn btn-ghost">
                Bize Ulaşın
              </Link>
            </div>
          </div>

          <aside className="about-side">
            <div className="stat-grid">
              {STATS.map((s) => (
                <div className="stat-card" key={s.label}>
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
            <div className="about-offices">
              <h3>Ofislerimiz</h3>
              <p>
                <strong>İzmir Merkez:</strong> Tuna Mah. 5500/2 Sokak No:2-6A
                Bornova / İzmir
              </p>
              <p>
                <strong>İstanbul Şube:</strong> Merkez Mah. Bağlar Cad. No:14
                Kağıthane Ofispark D Blok BB No:4 K:1 Kağıthane / İstanbul
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
