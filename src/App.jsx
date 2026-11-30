// src/App.jsx
import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AnimatedBackground from './components/AnimatedBackground' // <-- Importamos
import Inicio from './pages/Inicio'
import CasosYNoticias from './pages/CasosYNoticias'
import AcercaDe from './pages/AcercaDe'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('inicio')

  const handleNavigate = (section) => {
    setActiveSection(section)
    window.scrollTo(0, 0); // <-- ¡IMPORTANTE! Esto evita el scroll raro al cambiar de página
  }

  let PageComponent
  if (activeSection === 'inicio') PageComponent = <Inicio />
  if (activeSection === 'casos-y-noticias') PageComponent = <CasosYNoticias />
  if (activeSection === 'acerca-de') PageComponent = <AcercaDe />

  return (
    <div className="app-wrapper">
      <AnimatedBackground /> {/* <-- Fondo global animado */}
      
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      
      <main className="app-main">
        {PageComponent}
      </main>
      
      { /* <Footer /> */ }
    </div>
  )
}

export default App