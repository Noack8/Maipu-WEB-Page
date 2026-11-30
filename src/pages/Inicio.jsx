import './Inicio.css'
// Asegúrate de tener estas imágenes en src/assets o cámbialas por URLs
import heroBg from '../assets/hero-bg.png' 
import edificioImg from '../assets/building.jpg' 

function Inicio({ onNavigate }) {
  return (
    <div className="inicio-page">
      <section 
        className="hero-section" 
        style={{ 
          backgroundImage: `linear-gradient(rgba(11, 31, 58, 0.4), rgba(11, 31, 58, 0.4)), url(${heroBg})`,
        }}
      >
        <div className="hero-text-container">
          <h1 className="hero-title">Soluciones TIC de Alto Nivel</h1>
          <p className="hero-subtitle">
            Resiliencia, Innovación, Inversión Inteligente & Estrategia | Corporativo y Gobierno
          </p>
        </div>
      </section>

      <section className="perfil-corporativo">
        <h2>Perfil Corporativo</h2>
        <div className="perfil-content">
          <div className="perfil-text">
            <p><strong>Maipu Communication Technologies</strong>, fundada en 1993, es líder en redes seguras, digitalización e IA aplicada, ciberseguridad e infraestructura de TI.</p>
            <p>Desde 2015 forma parte de <strong>China Electronics Corporation (CEC)</strong>, el grupo más grande de electrónica, semiconductores y TI en China. Ranking Fortune Global 500 por 14 años.</p>
            <p>Con <strong>+33 años de experiencia</strong>, construimos ecosistemas digitales seguros y autosuficientes.</p>
          </div>
          <div className="perfil-image-container">
            <img src={edificioImg} alt="Edificio Corporativo" />
          </div>
        </div>
      </section>

      <section className="pilares-tecnologicos">
        <h2>Telecomunicaciones de Alto Impacto</h2>
        <div className="pilares-grid">
          <div className="pilar-card">
            <h3>Libre Licenciamiento</h3>
            <p>Funcionalidades avanzadas desbloqueadas desde el primer día, sin costos ocultos.</p>
          </div>
          <div className="pilar-card">
            <h3>Firmware Perpetuo</h3>
            <p>Tu infraestructura siempre al día y protegida, sin pagos recurrentes.</p>
          </div>
          <div className="pilar-card">
            <h3>Estabilidad Crítica</h3>
            <p>Sistemas diseñados para alta concurrencia y encriptación avanzada.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
export default Inicio