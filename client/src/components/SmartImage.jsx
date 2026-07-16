// Hata durumunda placeholder gösteren görsel bileşeni
import { useState } from 'react';

/**
 * Görsel yüklenemezse temiz bir placeholder gösterir.
 */
export default function SmartImage({ src, alt, className = '', ratio, eager = false }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`img-placeholder ${className}`} style={ratio ? { aspectRatio: ratio } : undefined} role="img" aria-label={alt}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={ratio ? { aspectRatio: ratio, objectFit: 'contain' } : undefined}
    />
  );
}
