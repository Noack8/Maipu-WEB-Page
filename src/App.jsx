import { useState } from 'react'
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
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('inicio')
  const [selectedItem, setSelectedItem] = useState(null)
  const [previousPage, setPreviousPage] = useState('inicio')
  
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('maipuUser');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('maipuUser', JSON.stringify(userData));
    setActiveSection('manuales');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('maipuUser');
    setActiveSection('inicio');
  };

  const handleViewDetail = (item, fromPage) => {
    setSelectedItem(item); 
    setPreviousPage(fromPage); 
    setActiveSection('detalle'); 
    window.scrollTo(0, 0);
  }
  
  const handleBack = () => {
    setSelectedItem(null); 
    setActiveSection(previousPage); 
    window.scrollTo(0, 0);
  }
  
  const handleNavigate = (section) => {
    if (section === 'manuales' && !user) {
      setActiveSection('login');
    } else if (section === 'socios') {
      setActiveSection(user ? 'manuales' : 'login');
    } else {
      setSelectedItem(null);
      setActiveSection(section);
    }
    window.scrollTo(0, 0);
  }

  let PageComponent;
  
  if (activeSection === 'login') {
    PageComponent = <Login onLogin={handleLogin} />
  } else if (activeSection === 'manuales') {
    PageComponent = user ? <Manuales user={user} onLogout={handleLogout} /> : <Login onLogin={handleLogin} />
  } else if (activeSection === 'inicio') {
    PageComponent = <Inicio onNavigate={handleNavigate} />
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