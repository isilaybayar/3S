// İletişim
import PageHero from '../components/PageHero.jsx';
import ContactForm from '../components/ContactForm.jsx';

const OFFICES = [
  {
    id: 'izmir',
    title: 'İzmir Merkez',
    address: 'Tuna Mah. 5500/2 Sokak No:2-6A Bornova / İzmir',
    phone: '(+90) 232 368 54 10',
    phoneHref: 'tel:+902323685410',
    mapQuery: 'Tuna Mah. 5500/2 Sokak No:2 Bornova İzmir',
  },
  {
    id: 'istanbul',
    title: 'İstanbul Şube',
    address:
      'Merkez Mah. Bağlar Cad. No:14 Kağıthane Ofispark D Blok BB No:4 K:1 Kağıthane / İstanbul',
    phone: '(+90) 212 296 98 68',
    phoneHref: 'tel:+902122969868',
    mapQuery: 'Kağıthane Ofispark D Blok Kağıthane İstanbul',
  },
];

export default function Contact() {
  return (
    <>
      <PageHero
        title="İletişim"
        subtitle="Sorularınız için bize ulaşın; en kısa sürede dönüş yapalım."
      />

      <section className="section">
        <div className="container office-grid">
          {OFFICES.map((office) => (
            <div className="office-card" key={office.id}>
              <h2>{office.title}</h2>
              <p>{office.address}</p>
              <p>
                <a href={office.phoneHref}>{office.phone}</a>
              </p>
              <p>
                <a href="mailto:info@3smedikal.com">info@3smedikal.com</a>
              </p>
              <p className="office-hours">
                Pzt–Cum 9:00–18:00 · Cmt 10:00–14:00
              </p>
              <div className="office-map">
                <iframe
                  title={`${office.title} harita`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&output=embed`}
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-muted">
        <div className="container form-section">
          <div className="form-section-intro">
            <h2>Bize Yazın</h2>
            <p>
              Ürünler, siparişler veya genel sorularınız için aşağıdaki formu
              doldurun. Mesajınız doğrudan ilgili ekibimize iletilir.
            </p>
          </div>
          <ContactForm
            submitLabel="Mesajı Gönder"
            successMessage="Mesajınız başarıyla iletildi. En kısa sürede size dönüş yapacağız."
          />
        </div>
      </section>
    </>
  );
}
