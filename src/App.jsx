import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import AnimatedBackground from './components/AnimatedBackground'
import ChatBubble from './components/ChatBubble';
import Inicio from './pages/Inicio' 
import CasosYNoticias from './pages/CasosYNoticias'
import NuevosLanzamientos from './pages/NuevosLanzamientos'
import AcercaDe from './pages/AcercaDe'
import DetalleItem from './pages/DetalleItem'
import Login from './pages/Login'
import Manuales from './pages/Manuales'
import { postsData } from './data/postsData'
import { lanzamientosData } from './data/lanzamientosData'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('inicio')
  const [selectedItem, setSelectedItem] = useState(null)
  const [previousPage, setPreviousPage] = useState('inicio')
  
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('maipuUser');
    return saved ? JSON.parse(saved) : null;
  });

  /* ============================================================
     Historial del navegador
     - Al montar: si hay estado previo (refresh), lo restauramos;
       si no, marcamos "inicio" con replaceState (sin cambiar URL).
     - Cada navegación interna empuja un estado con pushState.
     - El botón físico "back" del móvil dispara popstate y nosotros
       restauramos la sección/ítem correspondiente.
     ============================================================ */
  useEffect(() => {
    const state = window.history.state;
    if (state && state.section) {
      setActiveSection(state.section);
      if (state.section === 'detalle' && state.item) {
        setSelectedItem(state.item);
        setPreviousPage(state.previousPage || 'inicio');
      }
    } else {
      window.history.replaceState({ section: 'inicio' }, '');
    }
  }, []);

  useEffect(() => {
    const handlePopState = (e) => {
      const state = e.state;
      if (!state || !state.section) {
        setActiveSection('inicio');
        setSelectedItem(null);
        setPreviousPage('inicio');
        window.scrollTo(0, 0);
        return;
      }
      setActiveSection(state.section);
      if (state.section === 'detalle' && state.item) {
        setSelectedItem(state.item);
        setPreviousPage(state.previousPage || 'inicio');
      } else {
        setSelectedItem(null);
      }
      window.scrollTo(0, 0);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('maipuUser', JSON.stringify(userData));
    // replaceState: sustituye la entrada "login" por "manuales"
    // así el back va directo a la página previa al login.
    window.history.replaceState({ section: 'manuales' }, '');
    setActiveSection('manuales');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('maipuUser');
    // replaceState: evita que el back lleve a "manuales" estando ya deslogueado
    window.history.replaceState({ section: 'inicio' }, '');
    setActiveSection('inicio');
  };

  const handleViewDetail = (itemOrId, fromPage) => {
    const id = typeof itemOrId === 'object' ? itemOrId.id : itemOrId
    const origen =
      typeof itemOrId === 'object' && itemOrId.origen
        ? itemOrId.origen
        : fromPage === 'nuevos-lanzamientos'
        ? 'lanzamiento'
        : fromPage === 'casos-y-noticias'
        ? 'caso'
        : undefined

    let found

    if (origen === 'lanzamiento') {
      found = lanzamientosData.find((x) => x.id === id)
    } else if (origen === 'caso' || origen === 'casos' || origen === 'noticia') {
      found = postsData.find((x) => x.id === id)
    } else {
      found =
        postsData.find((x) => x.id === id) ||
        lanzamientosData.find((x) => x.id === id)
    }

    if (!found) return

    const prev = fromPage || 'inicio'
    window.history.pushState(
      { section: 'detalle', item: found, previousPage: prev },
      ''
    )
    setSelectedItem(found)
    setPreviousPage(prev)
    setActiveSection('detalle')
    window.scrollTo(0, 0)
  }
  
  const handleBack = () => {
    // Si estamos en "detalle" y hay historial, dejamos que el botón
    // "back" del navegador haga su trabajo: popstate restaura la sección.
    if (window.history.state && window.history.state.section === 'detalle') {
      window.history.back();
    } else {
      // Fallback (no debería ocurrir en flujo normal)
      setSelectedItem(null);
      setActiveSection(previousPage);
      window.history.replaceState({ section: previousPage }, '');
      window.scrollTo(0, 0);
    }
  }
  
  const handleNavigate = (section) => {
    let targetSection = section;
    if (section === 'manuales' && !user) {
      targetSection = 'login';
    } else if (section === 'socios') {
      targetSection = user ? 'manuales' : 'login';
    }

    window.history.pushState({ section: targetSection }, '');
    setSelectedItem(null);
    setActiveSection(targetSection);
    window.scrollTo(0, 0);
  }

  let PageComponent;
  
  if (activeSection === 'login') {
    PageComponent = <Login onLogin={handleLogin} />
  } else if (activeSection === 'manuales') {
    PageComponent = user ? <Manuales user={user} onLogout={handleLogout} /> : <Login onLogin={handleLogin} />
  } else if (activeSection === 'inicio') {
    PageComponent = <Inicio onNavigate={handleNavigate} onViewDetail={handleViewDetail} />
  } else if (activeSection === 'casos-y-noticias') {
    PageComponent = <CasosYNoticias onViewDetail={handleViewDetail} />
  } else if (activeSection === 'nuevos-lanzamientos') {
    PageComponent = <NuevosLanzamientos onViewDetail={handleViewDetail} /> 
  } else if (activeSection === 'contacto') {
    PageComponent = <AcercaDe /> 
  } else if (activeSection === 'detalle') {
    PageComponent = <DetalleItem item={selectedItem} onBack={handleBack} />
  }

  let navActiveSection = activeSection;
  if (activeSection === 'login' || activeSection === 'manuales') {
    navActiveSection = 'socios';
  }

  return (
    <div className="app-wrapper">
      <AnimatedBackground /> 
      
      <Navbar 
        activeSection={navActiveSection} 
        onNavigate={handleNavigate} 
        isLoggedIn={!!user} 
      />
      <main className="app-main">
        {PageComponent}
      </main>
      <ChatBubble />
    </div>
  )
}

export default App