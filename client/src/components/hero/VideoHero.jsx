// Sinematik video hero — iki ürün videosu arasında senkron geçiş
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const SLIDES = [
  {
    id: 'p310',
    src: '/videos/p310.mp4',
    poster: '/videos/p310-poster.jpg',
    brand: 'IVOCLAR VIVADENT',
    title: 'Programat P310/G2',
    tag: 'Seramik Fırını',
    text: 'Press ve katmanlama seramiklerinde hassas, tekrarlanabilir sonuçlar. Programat serisi fırınlar stoklarımızdan hemen teslim.',
    cta: '/urunlerimiz?kategori=firinlar',
    ctaLabel: 'Fırınları İncele',
  },
  {
    id: 'redon',
    src: '/videos/redon.mp4',
    poster: '/videos/redon-poster.jpg',
    brand: 'REDON',
    title: 'Redon GTR',
    tag: 'CAD/CAM Kazıma Cihazı',
    text: 'Dijital iş akışınız için kompakt CAD/CAM kazıma çözümü. Hız, güven ve mükemmellik parmaklarınızın ucunda.',
    cta: '/urunlerimiz?kategori=cad-cam-kaziyicilar',
    ctaLabel: 'CAD/CAM Ürünleri',
  },
  {
    id: 'ceramart',
    src: '/videos/ceramart.mp4',
    poster: '/videos/ceramart-poster.jpg',
    brand: 'IVOCLAR VIVADENT',
    title: 'IPS e.max Ceram',
    tag: 'Katmanlama Seramiği',
    text: 'Doğal estetik için katmanlama seramikleri ve boyama setleri. Diş laboratuvarlarının ihtiyaç duyduğu sarf malzemeleri geniş yelpazeyle stoklarımızda.',
    cta: '/urunlerimiz?kategori=lab-sarf-malzemeleri',
    ctaLabel: 'Sarf Malzemeleri',
  },
];

export default function VideoHero() {
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const videoRefs = useRef([]);
  const sectionRef = useRef(null);
  const visibleRef = useRef(true);

  // reduced-motion tercihini canlı izle
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // aktif videoyu oynat, diğerini durdur
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && !reduced && visibleRef.current) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [active, reduced]);

  // görünürlük: hero ekran dışında veya sekme arkadaysa durdur
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        const v = videoRefs.current[active];
        if (!v) return;
        if (entry.isIntersecting && !reduced && !document.hidden) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    const onVis = () => {
      const v = videoRefs.current[active];
      if (!v) return;
      if (document.hidden) v.pause();
      else if (!reduced && visibleRef.current) v.play().catch(() => {});
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [active, reduced]);

  const next = () => setActive((a) => (a + 1) % SLIDES.length);
  const slide = SLIDES[active];

  return (
    <section className="vhero" ref={sectionRef} aria-label="Öne çıkan ürün videoları">
      {SLIDES.map((s, i) => (
        <video
          key={s.id}
          ref={(el) => {
            videoRefs.current[i] = el;
          }}
          className={`vhero-video ${i === active ? 'is-active' : ''}`}
          src={s.src}
          poster={s.poster}
          muted
          playsInline
          preload={i === 0 ? 'auto' : 'metadata'}
          onEnded={i === active ? next : undefined}
          aria-hidden={i !== active}
          tabIndex={-1}
        />
      ))}

      <div className="vhero-overlay" aria-hidden="true" />

      <div className="container vhero-inner">
        {/* key: slayt değişince metinler yeniden animasyonla girer */}
        <div className="vhero-copy" key={slide.id}>
          <p className="vhero-brand">{slide.brand}</p>
          <h1>{slide.title}</h1>
          <p className="vhero-tag">{slide.tag}</p>
          <p className="vhero-text">{slide.text}</p>
          <div className="hero-actions">
            <Link to={slide.cta} className="btn btn-primary">
              {slide.ctaLabel}
            </Link>
            <Link to="/iletisim" className="btn btn-outline-light">
              Teklif Alın
            </Link>
          </div>
        </div>

        <div className="vhero-controls" role="tablist" aria-label="Ürün videoları">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`vhero-pill ${i === active ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="vhero-pill-label">{s.title}</span>
              {i === active && !reduced && (
                <span className="vhero-pill-progress" key={`p-${slide.id}`} />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
