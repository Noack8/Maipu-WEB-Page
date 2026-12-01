import { lanzamientosData } from '../data/lanzamientosData'
import './NuevosLanzamientos.css'

function NuevosLanzamientos({ onViewDetail }) {
  return (
    <div className="lanzamientos-page">
      <h1>Nuevos Lanzamientos</h1>
      
      <div className="lanzamientos-list">
        {lanzamientosData.map((item) => (
          <div key={item.id} className="lanzamiento-card">
            {/* La imagen ahora ocupa MUCHO más espacio */}
            <div className="lanzamiento-image">
              {item.imagen ? (
                <img src={item.imagen} alt={item.titulo} />
              ) : (
                <span>Imagen del Producto</span>
              )}
            </div>
            
            <div className="lanzamiento-details">
              <h3>{item.titulo}</h3>
              <p className="lanzamiento-date">{item.fecha}</p>
              <p className="lanzamiento-desc">{item.descripcion}</p>
              <button 
                className="card-button"
                onClick={() => onViewDetail(item, 'nuevos-lanzamientos')}
              >
                Saber más
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NuevosLanzamientos