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
            <li
              key={section.id}
              className={`nav-item${section.id === 'socios' ? ' nav-socios' : ''}`}
            >
              {section.id === 'socios' && (
                <span className="nav-divider">|</span>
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
  );
}

export default Navbar;