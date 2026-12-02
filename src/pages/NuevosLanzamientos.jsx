import { lanzamientosData } from '../data/lanzamientosData'
import './NuevosLanzamientos.css'

function NuevosLanzamientos({ onViewDetail }) {
  // Ordena por fecha descendente: lo más nuevo primero
  const lanzamientosOrdenados = [...lanzamientosData].sort(
    (a, b) => new Date(b.fecha) - new Date(a.fecha)
  )

  return (
    <div className="lanzamientos-page">
      <h1>Nuevos Lanzamientos</h1>

      <div className="lanzamientos-grid">
        {lanzamientosOrdenados.map((item) => (
          <div key={item.id} className="lanzamiento-card">
            <div className="lanzamiento-image">
              {item.imagen ? (
                <img src={item.imagen} alt={item.titulo} />
              ) : (
                <span>Sin imagen</span>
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
                Ver Detalles
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NuevosLanzamientos