// Yükleme / hata / boş durum kutuları
export function Loading({ label = 'Yükleniyor...' }) {
  return (
    <div className="state-box" role="status">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function ErrorBox({ message = 'Veriler yüklenirken bir sorun oluştu.' }) {
  return (
    <div className="state-box state-error" role="alert">
      {message}
    </div>
  );
}

export function EmptyBox({ message = 'Kayıt bulunamadı.' }) {
  return <div className="state-box">{message}</div>;
}
