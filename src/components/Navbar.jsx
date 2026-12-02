import logo from '../assets/logo_en_w.png'; 
import { SECTIONS } from '../config/sections';
import './Navbar.css';

function Navbar({ activeSection, onNavigate, isLoggedIn }) {
  return (
    <nav className="topbar">
      <a href="#inicio" className="topbar-brand" onClick={(e) => { e.preventDefault(); onNavigate('inicio'); }}>
        <img src={logo} alt="Maipu" className="topbar-logo" />
      </a>

      <ul className="topbar-links">
        {SECTIONS.map((section) => {
          let targetSection = section.id;
          if (section.id === 'socios' && isLoggedIn) {
            targetSection = 'manuales';
          }

          return (
            <li key={section.id} style={{ display: 'flex', alignItems: 'center' }}>
              {section.id === 'socios' && (
                <span style={{ color: 'rgba(255,255,255,0.5)', margin: '0 20px', fontSize: '1.2rem', fontWeight: '300' }}>|</span>
              )}
              <button
                type="button"
                className={`topbar-link ${activeSection === section.id ? 'is-active' : ''}`}
                onClick={() => onNavigate(targetSection)}
              >
                {section.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  )
}

export default Navbar