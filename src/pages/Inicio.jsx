import { useEffect, useRef, useState } from 'react'
import './Inicio.css'
import { HERO_SLIDES } from '../data/heroSlides'
import { getHeroImages } from '../data/heroMedia'
import maipuEdificio from '../assets/building.jpg'

const AnimateOnScroll = ({ children }) => {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="fade-in-section">
      {children}
    </div>
  )
}

const SWIPE_THRESHOLD = 40 // px mínimos para considerar swipe horizontal

function Inicio({ onNavigate, onViewDetail }) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentImage, setCurrentImage] = useState(0)
  const [timerReset, setTimerReset] = useState(0)
  // 'left' = la nueva tarjeta entra desde la izquierda (por defecto, igual que antes)
  // 'right' = la nueva tarjeta entra desde la derecha (para swipe "siguiente")
  const [cardDirection, setCardDirection] = useState('left')

  const [heroImages] = useState(() =>
    getHeroImages({ maxTotal: 3, aleatorio: true })
  )

  const textTouchStart = useRef(null)
  const cardTouchStart = useRef(null)

  // Auto-avance del texto (se reinicia al interactuar)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [timerReset])

  // Auto-avance de la tarjeta (se reinicia al interactuar)
  useEffect(() => {
    if (heroImages.length < 2) return
    const timer = setInterval(() => {
      setCardDirection('right')
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroImages.length, timerReset])

  const imagenActual = heroImages[currentImage]

  /* ---------- SWIPE: texto ---------- */
  const handleTextTouchStart = (e) => {
    const t = e.touches[0]
    textTouchStart.current = { x: t.clientX, y: t.clientY }
  }
  const handleTextTouchEnd = (e) => {
    if (!textTouchStart.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - textTouchStart.current.x
    const dy = t.clientY - textTouchStart.current.y
    textTouchStart.current = null
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return
    if (dx < 0) {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    } else {
      setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
    }
    setTimerReset((n) => n + 1)
  }
  const handleTextTouchCancel = () => {
    textTouchStart.current = null
  }

  /* ---------- SWIPE: tarjeta ---------- */
  const handleCardTouchStart = (e) => {
    const t = e.touches[0]
    cardTouchStart.current = { x: t.clientX, y: t.clientY }
  }
  const handleCardTouchEnd = (e) => {
    if (!cardTouchStart.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - cardTouchStart.current.x
    const dy = t.clientY - cardTouchStart.current.y
    cardTouchStart.current = null
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return
    if (dx < 0) {
      // swipe izquierda → siguiente → nueva tarjeta entra por la derecha
      setCardDirection('right')
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    } else {
      // swipe derecha → anterior → nueva tarjeta entra por la izquierda
      setCardDirection('left')
      setCurrentImage((prev) => (prev - 1 + heroImages.length) % heroImages.length)
    }
    setTimerReset((n) => n + 1)
  }
  const handleCardTouchCancel = () => {
    cardTouchStart.current = null
  }

  const handleSaberMas = () => {
    if (!imagenActual) return
    if (onViewDetail) {
      onViewDetail(imagenActual, 'inicio')
    } else if (onNavigate) {
      onNavigate(
        imagenActual.origen === 'lanzamiento'
          ? 'nuevos-lanzamientos'
          : 'casos-noticias'
      )
    }
  }

  return (
    <div className="inicio-page">
      <section className="hero-split">
        <div className="hero-bg">
          {heroImages.length > 0 ? (
            heroImages.map((img, index) => (
              <img
                key={`${img.origen}-${img.id}-bg`}
                src={img.src}
                alt=""
                aria-hidden="true"
                className={`hero-bg-img ${index === currentImage ? 'active' : ''}`}
              />
            ))
          ) : (
            <img
              src="https://placehold.co/1600x900?text=Maipu"
              alt=""
              aria-hidden="true"
              className="hero-bg-img active"
            />
          )}
          <div className="hero-bg-overlay" />
        </div>

        <div className="hero-content">
          <div
            className="hero-text-side"
            onTouchStart={handleTextTouchStart}
            onTouchEnd={handleTextTouchEnd}
            onTouchCancel={handleTextTouchCancel}
          >
            <div className="shimmer-text">MAIPU MAKE IT INTELLIGENT</div>

            <div className="hero-reel-container">
              <div
                className="hero-reel-track"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {HERO_SLIDES.map((slide, index) => (
                  <div key={index} className="hero-slide-item">
                    <h1 className="hero-title">{slide.titulo}</h1>
                    <p className="hero-subtitle">{slide.subtitulo}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="reel-dots">
              {HERO_SLIDES.map((_, index) => (
                <span
                  key={index}
                  className={`dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => {
                    setCurrentSlide(index)
                    setTimerReset((n) => n + 1)
                  }}
                ></span>
              ))}
            </div>
          </div>

          <div
            className="hero-card-side"
            onTouchStart={handleCardTouchStart}
            onTouchEnd={handleCardTouchEnd}
            onTouchCancel={handleCardTouchCancel}
          >
            {imagenActual ? (
              <div className="hero-card-wrapper">
                <div
                  className={`hero-card ${cardDirection === 'right' ? 'card-from-right' : ''}`}
                  key={imagenActual.id}
                >
                  <div className="hero-card-image">
                    <img src={imagenActual.src} alt={imagenActual.titulo} />
                    <span className="hero-card-badge">
                      {imagenActual.origen === 'lanzamiento'
                        ? 'Nuevo Lanzamiento'
                        : 'Caso / Noticia'}
                    </span>
                    <button className="hero-card-btn" onClick={handleSaberMas}>
                      Saber más
                    </button>
                  </div>
                </div>

                <div className="hero-card-dots">
                  {heroImages.map((_, index) => (
                    <span
                      key={index}
                      className={`card-dot ${index === currentImage ? 'active' : ''}`}
                      onClick={() => {
                        setCardDirection(index > currentImage ? 'right' : 'left')
                        setCurrentImage(index)
                        setTimerReset((n) => n + 1)
                      }}
                    ></span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <AnimateOnScroll>
        <section className="perfil-corporativo">
          <h2>Perfil Corporativo</h2>
          <div className="perfil-content">
            <div className="perfil-text">
              <p><strong>Maipu Communication Technologies</strong>, fundada en 1993, es líder en redes seguras, digitalización e IA aplicada, ciberseguridad e infraestructura de TI.</p>
              <p>Desde 2015 forma parte de <strong>China Electronics Corporation (CEC)</strong>, el grupo más grande de electrónica, semiconductores y TI en China. Ranking Fortune Global 500 por 14 años.</p>
              <p>Con <strong>+33 años de experiencia</strong>, construimos ecosistemas digitales seguros y autosuficientes.</p>
            </div>
            <div className="perfil-image-container">
              <img src={maipuEdificio} alt="Edificio Corporativo Maipu" />
            </div>
          </div>
        </section>
      </AnimateOnScroll>

      <AnimateOnScroll>
        <section className="pilares-tecnologicos">
          <h2>Telecomunicaciones de Alto Impacto</h2>
          <div className="pilares-grid">
            <div className="pilar-card">
              <h3>Arquitectura Libre de Licenciamiento</h3>
              <p>Funcionalidades avanzadas desbloqueadas desde el primer día, sin costos ocultos.</p>
            </div>
            <div className="pilar-card">
              <h3>Actualizaciones de Firmware Perpetuas</h3>
              <p>Tu infraestructura siempre al día y protegida, sin pagos recurrentes.</p>
            </div>
            <div className="pilar-card">
              <h3>Estabilidad Crítica</h3>
              <p>Sistemas diseñados para alta concurrencia, encriptación avanzada y máxima estabilidad.</p>
            </div>
          </div>
        </section>
      </AnimateOnScroll>

      <AnimateOnScroll>
        <section className="mapa-contacto">
          <h2>Datos de contacto</h2>
          <div className="mapa-content">
            <div className="mapa-info">
              <h3>Oficinas Maipu México</h3>
              <p>📍 Blvd. Miguel de Cervantes Saavedra 151, Granada, Miguel Hidalgo, 11520 CDMX</p>
              <p>📞 +52 55 1234 5678</p>
              <p>✉️ contacto@maipu.mx</p>
            </div>
            <div className="mapa-frame">
              <iframe
                src="https://maps.google.com/maps?q=19.441112,-99.1965961&z=17&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy">
              </iframe>
            </div>
          </div>
        </section>
      </AnimateOnScroll>
    </div>
  )
}

export default Inicio