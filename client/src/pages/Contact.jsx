// İletişim — interaktif Türkiye haritası + liste görünümü
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import TurkeyMap from 'turkey-map-react';
import PageHero from '../components/PageHero.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { useApi } from '../lib/api.js';
import { Loading, ErrorBox } from '../components/LoadingError.jsx';

const isMerkez = (r) => Boolean(r.sube);

// Bazı illerin (kıyı/yarımada şekli nedeniyle) bbox merkezi görsel merkezden
// kayar; pini ince ayarlamak için plaka bazlı offset (harita genişliğinin %'si).
const PIN_OFFSET = {
  35: { dx: -1.4, dy: 2.4 }, // İzmir: daha aşağı ve sola
};

// Temsilci kartı içeriği (hem tooltip'te hem listede kullanılır)
function RegionDetails({ region }) {
  return (
    <>
      <h3 className="tm-region-title">
        {isMerkez(region) ? <span className="tm-hq-badge">Merkez Ofis</span> : null}
        {region.il}
      </h3>
      {region.sube ? <p className="tm-region-sub">{region.sube}</p> : null}
      {region.adres ? <p className="tm-region-adres">{region.adres}</p> : null}
      <ul className="tm-rep-list">
        {region.temsilciler.map((t, i) => (
          <li className="tm-rep" key={i}>
            <span className="tm-rep-name">{t.ad}</span>
            {t.telefon ? (
              <a className="tm-rep-phone" href={`tel:${t.telefon.replace(/\s/g, '')}`}>
                {t.telefon}
              </a>
            ) : null}
            {t.eposta ? (
              <a className="tm-rep-mail" href={`mailto:${t.eposta}`}>
                {t.eposta}
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </>
  );
}

function LocatorMap({ regions }) {
  const byPlate = useMemo(() => {
    const m = new Map();
    regions.forEach((r) => m.set(Number(r.plakaKodu), r));
    return m;
  }, [regions]);

  const merkezler = useMemo(() => regions.filter(isMerkez), [regions]);

  const [active, setActive] = useState(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [pins, setPins] = useState([]);
  const wrapRef = useRef(null);

  // Her ili sarmalar; temsilcisi olan illere 'has-rep', merkez ofise 'is-merkez'
  const cityWrapper = (cityComponent, city) => {
    const region = byPlate.get(Number(city.plateNumber));
    const cls = ['tm-city'];
    if (region) cls.push('has-rep');
    if (region && isMerkez(region)) cls.push('is-merkez');
    return (
      <g key={city.id} className={cls.join(' ')}>
        {cityComponent}
      </g>
    );
  };

  const handleHover = (city) => {
    setActive(byPlate.get(Number(city.plateNumber)) || null);
  };

  const handleMove = (e) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  // Merkez ofisli illerin gerçek konumundan pin koordinatlarını hesapla
  useLayoutEffect(() => {
    const compute = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const base = wrap.getBoundingClientRect();
      if (!base.width) return;
      const next = [];
      merkezler.forEach((r) => {
        const el = wrap.querySelector(`[data-plakakodu="${r.plakaKodu}"]`);
        if (!el) return;
        const b = el.getBoundingClientRect();
        const off = PIN_OFFSET[r.plakaKodu] || { dx: 0, dy: 0 };
        next.push({
          plaka: r.plakaKodu,
          il: r.il,
          x: ((b.left + b.width / 2 - base.left) / base.width) * 100 + off.dx,
          y: ((b.top + b.height / 2 - base.top) / base.height) * 100 + off.dy,
        });
      });
      setPins(next);
    };
    // harita SVG'sinin çizilmesini bekle
    const raf = requestAnimationFrame(compute);
    window.addEventListener('resize', compute);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', compute);
    };
  }, [merkezler]);

  return (
    <div
      className="tm-map-wrap"
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setActive(null)}
    >
      <TurkeyMap
        hoverable
        showTooltip={false}
        customStyle={{ idleColor: '#dfe4ec', hoverColor: '#c6cfdb' }}
        cityWrapper={cityWrapper}
        onHover={handleHover}
      />

      {pins.map((p) => (
        <span
          key={p.plaka}
          className="tm-pin"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          title={`${p.il} — Merkez Ofis`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" width="38" height="38">
            <path
              d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7Z"
              fill="#e11900"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <circle cx="12" cy="9" r="2.6" fill="#ffffff" />
          </svg>
        </span>
      ))}

      {active ? (
        <div className="tm-tooltip" style={{ left: pos.x, top: pos.y }} role="status">
          <RegionDetails region={active} />
        </div>
      ) : null}

      <div className="tm-legend">
        <span className="tm-legend-item">
          <span className="tm-legend-swatch tm-legend-rep" /> Temsilci bölgesi
        </span>
        <span className="tm-legend-item">
          <span className="tm-legend-pin" /> Merkez ofis
        </span>
      </div>
      <p className="tm-map-hint">Bir ilin üzerine gelin.</p>
    </div>
  );
}

function LocatorList({ regions }) {
  const merkezler = useMemo(() => regions.filter(isMerkez), [regions]);
  const digerleri = useMemo(
    () =>
      regions
        .filter((r) => !isMerkez(r))
        .sort((a, b) => a.il.localeCompare(b.il, 'tr')),
    [regions]
  );

  return (
    <>
      {merkezler.length > 0 ? (
        <div className="tm-hq-row">
          {merkezler.map((r) => (
            <article className="tm-list-card tm-hq-card" key={r.plakaKodu}>
              <RegionDetails region={r} />
            </article>
          ))}
        </div>
      ) : null}

      <div className="tm-list-grid">
        {digerleri.map((r) => (
          <article className="tm-list-card" key={r.plakaKodu}>
            <RegionDetails region={r} />
          </article>
        ))}
      </div>
    </>
  );
}

export default function Contact() {
  const { data, loading, error } = useApi('/api/temsilciler');
  const [view, setView] = useState('map'); // 'map' | 'list'
  const regions = Array.isArray(data) ? data : [];

  return (
    <>
      <PageHero
        title="İletişim"
        subtitle="Türkiye genelindeki bölge temsilcilerimize ve şubelerimize ulaşın."
      />

      <section className="section">
        <div className="container">
          <div className="tm-toolbar">
            <div className="tm-toggle" role="tablist" aria-label="Görünüm seçimi">
              <button
                type="button"
                role="tab"
                aria-selected={view === 'list'}
                className={`tm-toggle-btn${view === 'list' ? ' is-active' : ''}`}
                onClick={() => setView('list')}
              >
                Liste
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'map'}
                className={`tm-toggle-btn${view === 'map' ? ' is-active' : ''}`}
                onClick={() => setView('map')}
              >
                Harita
              </button>
            </div>
          </div>

          {loading ? (
            <Loading label="Temsilciler yükleniyor..." />
          ) : error ? (
            <ErrorBox message="Temsilci bilgileri şu anda yüklenemiyor." />
          ) : view === 'map' ? (
            <LocatorMap regions={regions} />
          ) : (
            <LocatorList regions={regions} />
          )}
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
