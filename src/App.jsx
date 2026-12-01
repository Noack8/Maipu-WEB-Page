import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AnimatedBackground from './components/AnimatedBackground' // <-- 1. IMPORTAR
import Inicio from './pages/Inicio' 
import CasosYNoticias from './pages/CasosYNoticias'
import NuevosLanzamientos from './pages/NuevosLanzamientos'
import Eventos from './pages/Eventos'
import AcercaDe from './pages/AcercaDe'
import DetalleItem from './pages/DetalleItem'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('inicio')
  const [selectedItem, setSelectedItem] = useState(null)
  const [previousPage, setPreviousPage] = useState('inicio')

  const handleViewDetail = (item, fromPage) => {
    setSelectedItem(item)
    setPreviousPage(fromPage)
    setActiveSection('detalle')
    window.scrollTo(0, 0)
  }

  const handleBack = () => {
    setSelectedItem(null)
    setActiveSection(previousPage)
    window.scrollTo(0, 0)
  }

  const handleNavigate = (section) => {
    setSelectedItem(null)
    setActiveSection(section)
    window.scrollTo(0, 0)
  }

  let PageComponent
  if (activeSection === 'inicio') PageComponent = <Inicio onNavigate={handleNavigate} />
  if (activeSection === 'casos-y-noticias') PageComponent = <CasosYNoticias onViewDetail={handleViewDetail} />
  if (activeSection === 'nuevos-lanzamientos') PageComponent = <NuevosLanzamientos onViewDetail={handleViewDetail} /> 
  if (activeSection === 'eventos') PageComponent = <Eventos onViewDetail={handleViewDetail} />
  if (activeSection === 'contacto') PageComponent = <AcercaDe /> 
  if (activeSection === 'detalle') PageComponent = <DetalleItem item={selectedItem} onBack={handleBack} />

  return (
    <div className="app-wrapper">
      <AnimatedBackground /> 
      
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      <main className="app-main">
        {PageComponent}
      </main>
    </div>
  )
}

export default App