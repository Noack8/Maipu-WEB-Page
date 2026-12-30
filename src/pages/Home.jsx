import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HERO_CONFIG } from '../data/homeConfig';
import { corporateProfileData } from '../data/corporateProfileData';
import { getHomeNewsItems } from '../data/homeNewsData';
import { credosData } from '../data/credosData';
import './Home.css';

function ArrowIcon({ direction }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === 'left' ? (
        <polyline points="15 18 9 12 15 6" />
      ) : (
        <polyline points="9 18 15 12 9 6" />
      )}
    </svg>
  );
}

function HeroSection() {
  return (
    <section className="home-section hero-section">
      <div className="hero-media-wrapper">
        <video
          className="hero-media"
          style={{ objectFit: HERO_CONFIG.fit }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={HERO_CONFIG.poster || undefined}
        >
          <source src={HERO_CONFIG.videoSrc} type="video/mp4" />
        </video>
      </div>
      <div className="hero-logo-wrap">
        <img
          src="/logo_en.png"
          alt="Maipu - Make IT Intelligent"
          className="maipu-logo glow"
          style={{ width: '310px' }}
          draggable="false"
        />
      </div>
    </section>
  );
}

function CredosSection() {
  const [index, setIndex] = useState(0);
  const total = credosData.length;
  const sectionRef = useRef(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (pausedRef.current) return;
      setIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => clearInterval(timer);
  }, [total]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onWheel = (e) => {
      const rect = el.getBoundingClientRect();
      const visible = rect.top >= -120 && rect.bottom <= window.innerHeight + 120;
      if (!visible) return;

      if (e.deltaY > 0 && index < total - 1) {
        e.preventDefault();
        setIndex((prev) => Math.min(prev + 1, total - 1));
      } else if (e.deltaY < 0 && index > 0) {
        e.preventDefault();
        setIndex((prev) => Math.max(prev - 1, 0));
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [index, total]);

  const next = () => setIndex((prev) => Math.min(prev + 1, total - 1));
  const prev = () => setIndex((prev) => Math.max(prev - 1, 0));

  return (
    <section className="home-section credo-section" ref={sectionRef}>
      <div className="credo-stage">
        <header className="credo-section-header">
          <h2 className="credo-section-title">Mitos de las telecomunicaciones</h2>
        </header>

        {credosData.map((item, i) => {
          const passed = i < index;
          const active = i === index;
          return (
            <article
              key={item.id}
              className={`credo-curtain ${active ? 'active' : ''} ${passed ? 'passed' : ''}`}
              style={{
                background: item.fondo,
                zIndex: total - i
              }}
              aria-hidden={!active}
            >
              <div className="credo-inner">
                <p className="credo-myth">{item.mito}</p>
                <h3 className="credo-headline">{item.titulo}</h3>
                <p className="credo-text">{item.texto}</p>
              </div>
            </article>
          );
        })}

        <div className="credo-controls">
          <button
            type="button"
            className="credo-nav-btn"
            onClick={prev}
            disabled={index === 0}
            aria-label="Credo anterior"
          >
            <ArrowIcon direction="left" />
          </button>

          <div className="credo-progress">
            {credosData.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className={`credo-step ${i === index ? 'active' : ''} ${i < index ? 'done' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={`Ver credo ${item.numero}`}
              >
                <span>{item.numero}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="credo-nav-btn"
            onClick={next}
            disabled={index === total - 1}
            aria-label="Siguiente credo"
          >
            <ArrowIcon direction="right" />
          </button>
        </div>

        <div className="credo-hint">
          {index < total - 1 ? 'Desliza hacia abajo ↓' : 'Sigue bajando para ver Perfil Corporativo ↓'}
        </div>
      </div>
    </section>
  );
}

function ProfileSection() {
  const [index, setIndex] = useState(0);
  const total = corporateProfileData.length;

  const next = () => setIndex((prev) => (prev + 1) % total);
  const prev = () => setIndex((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    const timer = setInterval(next, 15000);
    return () => clearInterval(timer);
  }, [total]);

  return (
    <section className="home-section profile-section">
      <h2 className="home-section-title profile-title">Perfil Corporativo</h2>
      <div className="profile-carousel">
        <button
          type="button"
          className="profile-arrow left"
          onClick={prev}
          aria-label="Anterior"
        >
          <ArrowIcon direction="left" />
        </button>
        {corporateProfileData.map((item, i) => (
          <article
            key={item.id}
            className={`profile-slide ${i === index ? 'active' : ''}`}
            aria-hidden={i !== index}
          >
            <div className="profile-image">
              <img src={item.image} alt={item.alt} loading="lazy" />
            </div>
            <div className="profile-content">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
        <button
          type="button"
          className="profile-arrow right"
          onClick={next}
          aria-label="Siguiente"
        >
          <ArrowIcon direction="right" />
        </button>
      </div>
      <div className="profile-dots">
        {corporateProfileData.map((item, i) => (
          <button
            type="button"
            key={item.id}
            className={`dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`Ver punto ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

function NewsSection({ onViewDetail }) {
  const newsItems = getHomeNewsItems({ maxTotal: 5 });
  const total = newsItems.length;
  const loopItems = total > 0 ? [...newsItems, ...newsItems, ...newsItems] : [];

  const [activePill, setActivePill] = useState(0);

  const trackRef = useRef(null);
  const currentRef = useRef(total);
  const pausedRef = useRef(false);
  const timeoutRef = useRef(null);
  const rafRef = useRef(null);

  const animateScroll = (track, targetLeft, duration = 1300) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const startLeft = track.scrollLeft;
    const distance = targetLeft - startLeft;
    const startTime = performance.now();

    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const stepFrame = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      track.scrollLeft = startLeft + distance * easeInOutCubic(progress);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(stepFrame);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(stepFrame);
  };

  const goToPair = (idx, smooth = true) => {
    const track = trackRef.current;
    if (!track || total === 0) return;
    const childA = track.children[idx];
    const childB = track.children[idx + 1] || childA;
    if (!childA || !childB) return;
    const pairLeft = childA.offsetLeft;
    const pairRight = childB.offsetLeft + childB.offsetWidth;
    const pairCenter = (pairLeft + pairRight) / 2;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const target = Math.max(0, Math.min(pairCenter - track.clientWidth / 2, maxScroll));

    if (smooth) {
      animateScroll(track, target, 1300);
    } else {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      track.scrollLeft = target;
    }
    currentRef.current = idx;
    setActivePill(((idx % total) + total) % total);
  };

  useLayoutEffect(() => {
    if (total === 0) return;
    goToPair(total, false);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [total]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || total === 0) return;
    const observer = new ResizeObserver(() => {
      goToPair(currentRef.current, false);
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [total]);

  useEffect(() => {
    if (total === 0) return;
    const timer = setInterval(() => {
      if (pausedRef.current) return;
      const next = currentRef.current + 1;
      if (next >= total * 2) {
        goToPair(total * 2, true);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
          if (currentRef.current === total * 2) {
            goToPair(total, false);
          }
        }, 1400);
      } else {
        goToPair(next, true);
      }
    }, 15000);
    return () => {
      clearInterval(timer);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [total]);

  const step = (delta) => {
    if (total === 0) return;
    const next = currentRef.current + delta;
    if (next >= total * 2) {
      goToPair(total * 2, true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        if (currentRef.current === total * 2) {
          goToPair(total, false);
        }
      }, 1400);
    } else if (next < total) {
      goToPair(total, false);
    } else {
      goToPair(next, true);
    }
  };

  const jumpToPill = (i) => {
    if (total === 0) return;
    goToPair(total + i, true);
  };

  return (
    <section className="home-section news-section">
      <div className="news-stage">
        <header className="news-section-header">
          <h2 className="news-section-title">Casos, Noticias y Lanzamientos</h2>
        </header>

        <div className="news-carousel-wrapper">
          <div
            className="news-track"
            ref={trackRef}
            onMouseEnter={() => {
              pausedRef.current = true;
            }}
            onMouseLeave={() => {
              pausedRef.current = false;
            }}
          >
            {loopItems.map((item, idx) => (
              <article key={`${item.origen}-${item.id}-${idx}`} className="news-card">
                <div className="news-card-image">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="news-card-body">
                  <h3>{item.title}</h3>
                  <p className="news-date">{item.date}</p>
                  <p className="news-summary">{item.summary}</p>
                  <button
                    type="button"
                    className="card-button"
                    onClick={() => onViewDetail && onViewDetail(item, 'inicio')}
                  >
                    Ver Detalles
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="credo-controls news-controls">
          <button
            type="button"
            className="credo-nav-btn"
            onClick={() => step(-1)}
            aria-label="Anterior"
          >
            <ArrowIcon direction="left" />
          </button>

          <div className="credo-progress">
            {newsItems.map((item, i) => (
              <button
                key={`${item.origen}-${item.id}-pill`}
                type="button"
                className={`credo-step ${i === activePill ? 'active' : ''}`}
                onClick={() => jumpToPill(i)}
                aria-label={`Ver tarjeta ${i + 1}`}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="credo-nav-btn"
            onClick={() => step(1)}
            aria-label="Siguiente"
          >
            <ArrowIcon direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Home({ onViewDetail }) {
  const containerRef = useRef(null);

  const currentIndex = () => {
    const el = containerRef.current;
    if (!el) return 0;
    return Math.round(el.scrollTop / el.clientHeight);
  };

  const scrollToIndex = (idx) => {
    const el = containerRef.current;
    if (!el) return;
    const max = el.children.length - 1;
    const clamped = Math.max(0, Math.min(idx, max));
    el.scrollTo({ top: clamped * el.clientHeight, behavior: 'smooth' });
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'PageDown' || e.key === 'ArrowDown') {
        e.preventDefault();
        scrollToIndex(currentIndex() + 1);
      } else if (e.key === 'PageUp' || e.key === 'ArrowUp') {
        e.preventDefault();
        scrollToIndex(currentIndex() - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="home-scroll" ref={containerRef}>
      <HeroSection />
      <CredosSection />
      <ProfileSection />
      <NewsSection onViewDetail={onViewDetail} />
    </div>
  );
}