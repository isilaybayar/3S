// Eğitimlerimiz
import PageHero from '../components/PageHero.jsx';
import ContactForm from '../components/ContactForm.jsx';

const TRAININGS = [
  {
    id: 'ivoclar',
    title: 'Ivoclar Eğitimleri',
    text: 'Programat fırınlar, IPS e.max ve pres seramik sistemleri üzerine uygulamalı eğitimler. Cihazınızdan en yüksek verimi almanız için doğru pişirme programları, bakım ve ipuçları.',
    tags: ['Programat Serisi', 'IPS e.max', 'Pres Seramik'],
  },
  {
    id: 'miyo',
    title: 'Miyo Eğitimleri',
    text: 'MİYO renklendirme ve karakterizasyon sistemiyle diş estetiğinde detayların gücünü keşfedin. Monolitik restorasyonlarda doğal görünüm için uygulama teknikleri.',
    tags: ['Renklendirme', 'Karakterizasyon', 'Monolitik Restorasyon'],
  },
  {
    id: 'redon',
    title: 'Redon Eğitimleri',
    text: 'Redon cihazlarının kurulumu, günlük kullanımı ve bakımı üzerine kapsamlı eğitim. Hangi Redon cihazının iş akışınıza uygun olduğunu birlikte belirleyelim.',
    tags: ['Kurulum', 'Kullanım', 'Bakım'],
  },
];

export default function Trainings() {
  return (
    <>
      <PageHero
        title="Eğitimlerimiz"
        subtitle="Uzman eğitmenlerimizle uygulamalı eğitim programları."
      />

      <section className="section">
        <div className="container">
          <div className="training-grid">
            {TRAININGS.map((t) => (
              <article className="training-card" key={t.id}>
                <h2>{t.title}</h2>
                <p>{t.text}</p>
                <div className="tag-list">
                  {t.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted" id="egitim-talep">
        <div className="container form-section">
          <div className="form-section-intro">
            <h2>Eğitim Talep Formu</h2>
            <p>
              Katılmak istediğiniz eğitimi seçin, size uygun tarihler için en
              kısa sürede dönüş yapalım. Grup eğitimleri ve laboratuvarınızda
              yerinde eğitim seçenekleri de mevcuttur.
            </p>
          </div>
          <ContactForm
            subjectOptions={[
              'Ivoclar Eğitimi Talebi',
              'Miyo Eğitimi Talebi',
              'Redon Eğitimi Talebi',
              'Diğer Eğitim Talebi',
            ]}
            submitLabel="Eğitim Talebi Gönder"
            successMessage="Eğitim talebiniz alındı. Uygun tarihler için sizinle iletişime geçeceğiz."
            messageLabel="Talep Detayı"
            messagePlaceholder="Katılımcı sayısı, tercih ettiğiniz tarih aralığı ve varsa sorularınız..."
          />
        </div>
      </section>
    </>
  );
}
