// 3S Medikal — ortak form elemanları
/**
 * Ortak form elemanları: alan sarmalayıcı, honeypot ve durum mesajları.
 */

export function Field({ label, name, error, required, children }) {
  return (
    <div className={`form-field ${error ? 'has-error' : ''}`}>
      <label htmlFor={name}>
        {label}
        {required ? <span className="req" aria-hidden="true"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Gizli honeypot alanı — gerçek kullanıcılar görmez; botlar doldurursa
 * gönderim sessizce engellenir.
 */
export function Honeypot({ value, onChange }) {
  return (
    <div className="hp-wrap" aria-hidden="true">
      <label htmlFor="hp-website">Web siteniz (bu alanı boş bırakın)</label>
      <input
        type="text"
        id="hp-website"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export function FormStatus({ status, successMessage }) {
  if (status.state === 'success') {
    return (
      <div className="form-alert form-alert-success" role="status">
        {successMessage}
      </div>
    );
  }
  if (status.state === 'error') {
    return (
      <div className="form-alert form-alert-error" role="alert">
        {status.message}
      </div>
    );
  }
  return null;
}

export const validators = {
  required(value, label) {
    if (!value || !String(value).trim()) return `${label} zorunludur.`;
    return null;
  },
  email(value) {
    if (!value || !String(value).trim()) return 'E-posta adresi zorunludur.';
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!re.test(String(value).trim())) return 'Geçerli bir e-posta adresi girin.';
    return null;
  },
  phone(value, { required = false } = {}) {
    const v = String(value || '').trim();
    if (!v) return required ? 'Telefon numarası zorunludur.' : null;
    const digits = v.replace(/[\s().+-]/g, '');
    if (!/^\d{10,13}$/.test(digits)) return 'Geçerli bir telefon numarası girin.';
    return null;
  },
  minLength(value, label, min) {
    if (!value || String(value).trim().length < min) {
      return `${label} en az ${min} karakter olmalıdır.`;
    }
    return null;
  },
};
