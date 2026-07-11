// Hero vitrini döndürme mantığı — açı animasyonu, otomatik zamanlama,
// manuel kontroller, görünürlük/tab duraklatması ve azaltılmış hareket desteği.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

const STEP_DEG = 120; // 3 ürün → 120°'lik adımlar
const TRANSITION_MS = 1400; // bir ürünün öne gelme süresi
const INTRO_DELAY_MS = 950; // sahne giriş animasyonundan sonra süpürme başlangıcı
const INTRO_SWEEP_MS = 1800; // açılıştaki ilk dönüş süresi
const DWELL_MS = 5200; // aktif ürünün önde kalma süresi
const INFO_SWAP_RATIO = 0.55; // bilgi panelinin yeni içeriğe geçtiği an
const SWIPE_THRESHOLD_PX = 44;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function useShowcaseRotation({ count }) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [activeIndex, setActiveIndex] = useState(0);
  const [infoIndex, setInfoIndex] = useState(0);
  const [infoPhase, setInfoPhase] = useState(prefersReduced ? 'in' : 'hidden'); // 'hidden' | 'in' | 'out'
  const [introDone, setIntroDone] = useState(prefersReduced);
  const [reducedMotion, setReducedMotion] = useState(prefersReduced);
  const [paused, setPaused] = useState(false);

  const rootRef = useRef(null);
  const orbitRef = useRef(null);
  const rotorRef = useRef(null);
  const itemRefs = useRef([]);

  const stepRef = useRef(0);
  const angleRef = useRef(prefersReduced ? 0 : -STEP_DEG * 1.15);
  const rafRef = useRef(0);
  const animatingRef = useRef(false);
  const infoTimersRef = useRef([]);
  const dimsRef = useRef({ rx: 150, ry: 62 });
  const reducedRef = useRef(prefersReduced);
  const introDoneRef = useRef(prefersReduced);

  const hoverRef = useRef(false);
  const inViewRef = useRef(true);
  const hiddenRef = useRef(false);
  const touchStartXRef = useRef(null);

  // Ürün konumlarını verilen açıya göre uygular (transform/opacity/filter/z-index).
  const apply = useCallback(
    (angle) => {
      angleRef.current = angle;
      const { rx, ry } = dimsRef.current;
      for (let i = 0; i < count; i += 1) {
        const node = itemRefs.current[i];
        if (!node) continue;
        const theta = ((90 + i * STEP_DEG - angle) * Math.PI) / 180;
        const depth = Math.sin(theta); // 1 = ön, -1 = arka
        const t = (depth + 1) / 2;
        const x = Math.cos(theta) * rx;
        const y = depth * ry;
        const scale = 0.5 + 0.5 * t;
        node.style.transform = `translate(-50%, -96%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        node.style.opacity = (0.35 + 0.65 * t).toFixed(3);
        node.style.filter = `blur(${((1 - t) * 3.2).toFixed(2)}px) brightness(${(0.6 + 0.4 * t).toFixed(3)})`;
        node.style.zIndex = String(10 + Math.round(t * 80));
      }
      const rotor = rotorRef.current;
      if (rotor) rotor.style.transform = `rotate(${angle.toFixed(2)}deg)`;
    },
    [count]
  );

  const animateTo = useCallback(
    (target, duration, onDone) => {
      cancelAnimationFrame(rafRef.current);
      const from = angleRef.current;
      if (duration <= 0 || Math.abs(target - from) < 0.01) {
        apply(target);
        animatingRef.current = false;
        if (onDone) onDone();
        return;
      }
      const start = performance.now();
      animatingRef.current = true;
      const frame = (now) => {
        const p = Math.min(1, (now - start) / duration);
        apply(from + (target - from) * easeInOutCubic(p));
        if (p < 1) {
          rafRef.current = requestAnimationFrame(frame);
        } else {
          animatingRef.current = false;
          if (onDone) onDone();
        }
      };
      rafRef.current = requestAnimationFrame(frame);
    },
    [apply]
  );

  const clearInfoTimers = useCallback(() => {
    infoTimersRef.current.forEach(clearTimeout);
    infoTimersRef.current = [];
  }, []);

  // Bir sonraki adıma geçiş: döndürme + bilgi paneli senkronizasyonu.
  const goToStep = useCallback(
    (nextStep) => {
      if (!introDoneRef.current || animatingRef.current) return false;
      const newActive = ((nextStep % count) + count) % count;
      stepRef.current = nextStep;
      setActiveIndex(newActive);
      clearInfoTimers();
      const target = nextStep * STEP_DEG;
      if (reducedRef.current) {
        // Azaltılmış hareket: anında konum, kısa metin geçişi (CSS tarafında sade fade).
        apply(target);
        setInfoIndex(newActive);
        setInfoPhase('in');
        return true;
      }
      setInfoPhase('out');
      infoTimersRef.current.push(
        setTimeout(() => {
          setInfoIndex(newActive);
          setInfoPhase('in');
        }, TRANSITION_MS * INFO_SWAP_RATIO)
      );
      animateTo(target, TRANSITION_MS);
      return true;
    },
    [count, apply, animateTo, clearInfoTimers]
  );

  const next = useCallback(() => goToStep(stepRef.current + 1), [goToStep]);
  const prev = useCallback(() => goToStep(stepRef.current - 1), [goToStep]);

  // Yandaki ürüne tıklanınca en kısa yönden öne getir.
  const select = useCallback(
    (index) => {
      if (index === activeIndex) return;
      let delta = ((index - activeIndex) % count + count) % count;
      if (delta > count / 2) delta -= count;
      goToStep(stepRef.current + delta);
    },
    [activeIndex, count, goToStep]
  );

  // Sahne ölçüleri (yörünge yarıçapları) — yeniden boyutlanmada güncellenir.
  useLayoutEffect(() => {
    const orbit = orbitRef.current;
    if (!orbit) return undefined;
    const measure = () => {
      const w = orbit.clientWidth || 0;
      dimsRef.current = { rx: w * 0.3, ry: w * 0.13 };
      apply(angleRef.current);
    };
    measure();
    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(orbit);
    }
    return () => {
      if (ro) ro.disconnect();
    };
  }, [apply]);

  // Azaltılmış hareket tercihini canlı takip et.
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      reducedRef.current = mq.matches;
      setReducedMotion(mq.matches);
    };
    if (mq.addEventListener) mq.addEventListener('change', update);
    else if (mq.addListener) mq.addListener(update);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', update);
      else if (mq.removeListener) mq.removeListener(update);
    };
  }, []);

  // Açılış sekansı: arka plan/platform CSS ile girer, ardından ilk süpürme
  // dönüşü ilk ürünü öne getirir ve bilgi paneli açılır.
  useEffect(() => {
    apply(angleRef.current);
    if (reducedRef.current) {
      apply(0);
      introDoneRef.current = true;
      setIntroDone(true);
      setInfoPhase('in');
      return undefined;
    }
    const timer = setTimeout(() => {
      animateTo(0, INTRO_SWEEP_MS, () => {
        introDoneRef.current = true;
        setIntroDone(true);
        setInfoPhase('in');
      });
    }, INTRO_DELAY_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Duraklatma durumu: hover + sekme gizli + görünüm dışı.
  const updatePaused = useCallback(() => {
    setPaused(hoverRef.current || hiddenRef.current || !inViewRef.current);
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      hiddenRef.current = document.hidden;
      updatePaused();
    };
    document.addEventListener('visibilitychange', onVisibility);
    let io;
    const root = rootRef.current;
    if (root && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          inViewRef.current = entries[0] ? entries[0].isIntersecting : true;
          updatePaused();
        },
        { threshold: 0.15 }
      );
      io.observe(root);
    }
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (io) io.disconnect();
    };
  }, [updatePaused]);

  // Otomatik döndürme — her adım/etkileşim sonrasında zamanlayıcı sıfırlanır.
  useEffect(() => {
    if (!introDone || paused || reducedMotion) return undefined;
    const timer = setTimeout(() => {
      goToStep(stepRef.current + 1);
    }, DWELL_MS);
    return () => clearTimeout(timer);
  }, [introDone, paused, reducedMotion, activeIndex, goToStep]);

  // Sökülürken animasyon ve zamanlayıcı temizliği.
  useEffect(
    () => () => {
      cancelAnimationFrame(rafRef.current);
      infoTimersRef.current.forEach(clearTimeout);
    },
    []
  );

  const setHover = useCallback(
    (value) => {
      hoverRef.current = value;
      updatePaused();
    },
    [updatePaused]
  );

  // Dokunmatik cihazlarda kaydırma ile gezinme.
  const onTouchStart = useCallback((e) => {
    touchStartXRef.current = e.touches[0] ? e.touches[0].clientX : null;
  }, []);

  const onTouchEnd = useCallback(
    (e) => {
      const startX = touchStartXRef.current;
      touchStartXRef.current = null;
      if (startX == null) return;
      const endX = e.changedTouches[0] ? e.changedTouches[0].clientX : startX;
      const dx = endX - startX;
      if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;
      if (dx > 0) prev();
      else next();
    },
    [prev, next]
  );

  // Her ürün için sabit ref callback'leri.
  const registerItem = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => (node) => {
        itemRefs.current[i] = node;
      }),
    [count]
  );

  return {
    rootRef,
    orbitRef,
    rotorRef,
    registerItem,
    activeIndex,
    infoIndex,
    infoPhase,
    introDone,
    reducedMotion,
    next,
    prev,
    select,
    setHover,
    onTouchStart,
    onTouchEnd,
  };
}
