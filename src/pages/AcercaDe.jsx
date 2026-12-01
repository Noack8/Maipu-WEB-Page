import './AcercaDe.css';
import ContactForm from '../components/ContactForm'

function AcercaDe() {
  return (
    <div className="about-page">
      <h1>Contacta a Maipu México</h1>
      <p className="about-subtitle">Conoce nuestra historia y contáctanos</p>

      <div className="about-grid">
        <div className="about-info">
          <h2>Nuestra Empresa</h2>
          <p>Maipu es líder en soluciones de red y ciberseguridad...</p>
          <h3>Contacto</h3>
          <p>📍 Blvd. Miguel de Cervantes Saavedra 161, Granada, Miguel Hidalgo, 11520 Ciudad de México, CDMX</p>
          <p>📞 +52 55 1234 5678</p>
          <p>✉️ contacto@maipu.mx</p>
        </div>

        <div className="about-map">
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
      <ContactForm
        title="¿Interesado en que Maipu participe en tu evento?"
        description="Déjanos tus datos y nos pondremos en contacto."
        formType="evento"
      />
    </div>
  )
}
export default AcercaDe;