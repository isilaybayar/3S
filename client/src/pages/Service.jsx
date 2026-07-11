// Teknik Servis
import PageHero from '../components/PageHero.jsx';
import ContactForm from '../components/ContactForm.jsx';

const SERVICE_FEATURES = [
  {
    title: 'Yetkili Servis',
    text: 'Distribütörü olduğumuz tüm markalarda üretici onaylı yetkili servis hizmeti.',
  },
  {
    title: 'Orijinal Yedek Parça',
    text: 'Geniş yedek parça stoğumuzla onarım sürelerini en aza indiriyoruz.',
  },
  {
    title: 'Kurulum ve Bakım',
    text: 'Cihaz kurulumu, periyodik bakım ve kalibrasyon hizmetleri.',
  },
  {
    title: 'Uzaktan Destek',
    text: 'Birçok sorunu telefon veya uzak bağlantı ile aynı gün çözüyoruz.',
  },
];

export default function Service() {
  return (
    <>
      <PageHero
        title="Teknik Servis"
        subtitle="Uzman servis ekibimiz cihazlarınızın kesintisiz çalışması için yanınızda."
      />

      <section className="section">
        <div className="container">
          <div className="feature-grid">
            {SERVICE_FEATURES.map((f) => (
              <div className="feature-card" key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container form-section">
          <div className="form-section-intro">
            <h2>Destek Talep Formu</h2>
            <p>
              Cihazınızla ilgili yaşadığınız sorunu aşağıdaki formla bildirin.
              Marka, model ve arıza detayını yazmanız çözüm sürecini
              hızlandırır. Acil durumlar için{' '}
              <a href="tel:+902323685410">(+90) 232 368 54 10</a> numarasından
              bize ulaşabilirsiniz.
            </p>
          </div>
          <ContactForm
            fixedSubject="Teknik Servis Talebi"
            submitLabel="Destek Talebi Gönder"
            successMessage="Destek talebiniz alındı. Servis ekibimiz en kısa sürede sizinle iletişime geçecek."
            messageLabel="Arıza / Talep Detayı"
            messagePlaceholder="Cihaz markası, modeli, seri numarası ve yaşadığınız sorunun detayı..."
          />
        </div>
      </section>
    </>
  );
}
