// Bayilik Başvurusu (POST /api/dealership)
import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import { postJSON } from '../lib/api.js';
import { Field, Honeypot, FormStatus, validators } from '../components/FormElements.jsx';

const BENEFITS = [
  {
    title: 'Güçlü Marka Portföyü',
    text: 'Ivoclar, Renfert, Zubler ve daha birçok global markanın ürünlerini müşterilerinize sunun.',
  },
  {
    title: 'Stok Avantajı',
    text: "25.000'den fazla ürünlük stok altyapımızla siparişleriniz hızla teslim edilir.",
  },
  {
    title: 'Teknik Destek',
    text: 'Satış sonrası servis ve teknik destek yükünü yetkili servis ağımızla paylaşın.',
  },
  {
    title: 'Eğitim Desteği',
    text: 'Satış ekibiniz için ürün eğitimleri ve pazarlama materyalleri sağlıyoruz.',
  },
];

const INITIAL = {
  company: '',
  name: '',
  email: '',
  phone: '',
  city: '',
  message: '',
  website: '',
};

export default function Dealership() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle' });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  function validate() {
    const errs = {};
    errs.company =
      validators.required(form.company, 'Firma adı') ||
      validators.minLength(form.company, 'Firma adı', 2);
    errs.name =
      validators.required(form.name, 'Ad Soyad') ||
      validators.minLength(form.name, 'Ad Soyad', 2);
    errs.email = validators.email(form.email);
    errs.phone = validators.phone(form.phone, { required: true });
    errs.city = validators.required(form.city, 'Şehir');
    errs.message =
      validators.required(form.message, 'Mesaj') ||
      validators.minLength(form.message, 'Mesaj', 10);
    Object.keys(errs).forEach((k) => errs[k] == null && delete errs[k]);
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    // Honeypot dolduysa bot olarak kabul et, isteği gönderme.
    if (form.website) {
      setStatus({ state: 'success' });
      return;
    }

    setStatus({ state: 'loading' });
    try {
      await postJSON('/api/dealership', {
        company: form.company.trim(),
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        city: form.city.trim(),
        message: form.message.trim(),
      });
      setStatus({ state: 'success' });
      setForm(INITIAL);
      setErrors({});
    } catch (err) {
      setStatus({ state: 'error', message: err.message });
    }
  }

  return (
    <>
      <PageHero
        title="Bayilik Başvurusu"
        subtitle="Türkiye genelindeki bayi ağımıza katılın, birlikte büyüyelim."
      />

      <section className="section">
        <div className="container">
          <div className="feature-grid">
            {BENEFITS.map((b) => (
              <div className="feature-card" key={b.title}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container form-section">
          <div className="form-section-intro">
            <h2>Başvuru Formu</h2>
            <p>
              Bayilik koşulları ve iş birliği fırsatları hakkında bilgi almak
              için formu doldurun. Bölge sorumlumuz sizinle iletişime
              geçecektir.
            </p>
          </div>

          <form className="form" onSubmit={handleSubmit} noValidate>
            <FormStatus
              status={status}
              successMessage="Başvurunuz alındı. Bölge sorumlumuz en kısa sürede sizinle iletişime geçecek."
            />

            <div className="form-row">
              <Field label="Firma Adı" name="company" error={errors.company} required>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={form.company}
                  onChange={set('company')}
                  placeholder="Firmanızın ticari unvanı"
                  maxLength={100}
                />
              </Field>
              <Field label="Ad Soyad" name="d-name" error={errors.name} required>
                <input
                  type="text"
                  id="d-name"
                  name="name"
                  value={form.name}
                  onChange={set('name')}
                  placeholder="Yetkili adı soyadı"
                  maxLength={100}
                />
              </Field>
            </div>

            <div className="form-row">
              <Field label="E-posta" name="d-email" error={errors.email} required>
                <input
                  type="email"
                  id="d-email"
                  name="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder="ornek@firma.com"
                  maxLength={150}
                />
              </Field>
              <Field label="Telefon" name="d-phone" error={errors.phone} required>
                <input
                  type="tel"
                  id="d-phone"
                  name="phone"
                  value={form.phone}
                  onChange={set('phone')}
                  placeholder="(+90) 5xx xxx xx xx"
                  maxLength={20}
                />
              </Field>
            </div>

            <div className="form-row">
              <Field label="Şehir" name="city" error={errors.city} required>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={form.city}
                  onChange={set('city')}
                  placeholder="Faaliyet gösterdiğiniz şehir"
                  maxLength={60}
                />
              </Field>
            </div>

            <Field label="Mesajınız" name="d-message" error={errors.message} required>
              <textarea
                id="d-message"
                name="message"
                rows={6}
                value={form.message}
                onChange={set('message')}
                placeholder="Firmanız, faaliyet alanınız ve bayilik talebiniz hakkında kısa bilgi..."
                maxLength={2000}
              />
            </Field>

            <Honeypot value={form.website} onChange={set('website')} />

            <button
              type="submit"
              className="btn btn-primary"
              disabled={status.state === 'loading'}
            >
              {status.state === 'loading' ? 'Gönderiliyor...' : 'Başvuruyu Gönder'}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
