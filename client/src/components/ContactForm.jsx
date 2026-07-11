// İletişim / talep formu (POST /api/contact)
import { useState } from 'react';
import { postJSON } from '../lib/api.js';
import { Field, Honeypot, FormStatus, validators } from './FormElements.jsx';

const INITIAL = { name: '', email: '', phone: '', subject: '', message: '', website: '' };

/**
 * POST /api/contact — {name, email, phone?, subject, message}
 * subjectOptions verilirse konu bir <select> olur; verilmezse
 * fixedSubject ile sabitlenir ya da serbest metin alanı gösterilir.
 */
export default function ContactForm({
  fixedSubject = '',
  subjectOptions = null,
  submitLabel = 'Gönder',
  successMessage = 'Mesajınız başarıyla gönderildi. En kısa sürede size dönüş yapacağız.',
  messageLabel = 'Mesajınız',
  messagePlaceholder = 'Mesajınızı yazın...',
}) {
  const [form, setForm] = useState({ ...INITIAL, subject: fixedSubject });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle' });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  function validate() {
    const errs = {};
    errs.name = validators.required(form.name, 'Ad Soyad') || validators.minLength(form.name, 'Ad Soyad', 2);
    errs.email = validators.email(form.email);
    errs.phone = validators.phone(form.phone);
    if (!fixedSubject) {
      errs.subject = validators.required(form.subject, 'Konu');
    }
    errs.message = validators.required(form.message, messageLabel) || validators.minLength(form.message, messageLabel, 10);
    Object.keys(errs).forEach((k) => errs[k] == null && delete errs[k]);
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    // Honeypot dolduysa bot olarak kabul et, isteği hiç gönderme.
    if (form.website) {
      setStatus({ state: 'success' });
      return;
    }

    setStatus({ state: 'loading' });
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: (fixedSubject || form.subject).trim(),
        message: form.message.trim(),
      };
      if (form.phone.trim()) payload.phone = form.phone.trim();
      await postJSON('/api/contact', payload);
      setStatus({ state: 'success' });
      setForm({ ...INITIAL, subject: fixedSubject });
      setErrors({});
    } catch (err) {
      setStatus({ state: 'error', message: err.message });
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <FormStatus status={status} successMessage={successMessage} />

      <div className="form-row">
        <Field label="Ad Soyad" name="name" error={errors.name} required>
          <input
            type="text"
            id="name"
            name="name"
            value={form.name}
            onChange={set('name')}
            placeholder="Adınız Soyadınız"
            maxLength={100}
          />
        </Field>
        <Field label="E-posta" name="email" error={errors.email} required>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={set('email')}
            placeholder="ornek@eposta.com"
            maxLength={150}
          />
        </Field>
      </div>

      <div className="form-row">
        <Field label="Telefon" name="phone" error={errors.phone}>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={form.phone}
            onChange={set('phone')}
            placeholder="(+90) 5xx xxx xx xx"
            maxLength={20}
          />
        </Field>
        {fixedSubject ? (
          <Field label="Konu" name="subject-fixed">
            <input type="text" id="subject-fixed" value={fixedSubject} readOnly disabled />
          </Field>
        ) : subjectOptions ? (
          <Field label="Konu" name="subject" error={errors.subject} required>
            <select id="subject" name="subject" value={form.subject} onChange={set('subject')}>
              <option value="">Konu seçin</option>
              {subjectOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </Field>
        ) : (
          <Field label="Konu" name="subject" error={errors.subject} required>
            <input
              type="text"
              id="subject"
              name="subject"
              value={form.subject}
              onChange={set('subject')}
              placeholder="Mesaj konusu"
              maxLength={150}
            />
          </Field>
        )}
      </div>

      <Field label={messageLabel} name="message" error={errors.message} required>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={form.message}
          onChange={set('message')}
          placeholder={messagePlaceholder}
          maxLength={3000}
        />
      </Field>

      <Honeypot value={form.website} onChange={set('website')} />

      <button type="submit" className="btn btn-primary" disabled={status.state === 'loading'}>
        {status.state === 'loading' ? 'Gönderiliyor...' : submitLabel}
      </button>
    </form>
  );
}
