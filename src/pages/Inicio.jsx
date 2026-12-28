import { useEffect, useRef } from 'react'
import './Inicio.css'
import maipuEdificio from '../assets/building.jpg'

const PORTADA = {
  tipo: 'imagen',
  imagen: '/portada2.png',
  video: '/portada.mp4',
  poster: '/portada.png',
  alt: 'Equipos Maipu'
}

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

function Inicio() {
  return (
    <div className="inicio-page">
      <section className="hero-portada">
        <div className="hero-portada-inner">
          <div className="hero-portada-media">
            {PORTADA.tipo === 'video' ? (
              <video
                className="hero-portada-el"
                src={PORTADA.video}
                poster={PORTADA.poster}
                autoPlay
                muted
                loop
                playsInline
              />
            ) : (
              <img
                className="hero-portada-el"
                src={PORTADA.imagen}
                alt={PORTADA.alt}
              />
            )}
          </div>

          <div className="hero-portada-brand">
            <h1 className="hero-portada-main">MAIPU</h1>
            <p className="hero-portada-sub">MAKE IT INTELLIGENT</p>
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