import { manualesData } from '../data/manualesData';
import './Manuales.css';

function Manuales({ user, onLogout }) {
  const manualesFiltrados = manualesData.filter(manual => 
    (user?.manualesPermitidos || []).includes(manual.id)
  );

  return (
    <div className="manuales-page">
      <div className="manuales-header">
        <h1>Portal de Socios</h1>
        <p>Bienvenido, <strong>{user?.username || 'Usuario'}</strong>. Aquí están los manuales de tus equipos.</p>
        <button onClick={onLogout} className="btn-logout">Cerrar Sesión</button>
      </div>

      <div className="manuales-list">
        {manualesFiltrados.length > 0 ? (
          manualesFiltrados.map((manual) => (
            <div key={manual.id} className="manual-card">
              <div className="manual-image">
                <img src={manual.imagen} alt={manual.titulo} />
              </div>
              <div className="manual-info">
                <h3>{manual.titulo}</h3>
                <p>{manual.descripcion}</p>
                <a href={manual.pdfUrl} download className="btn-descargar">Descargar Manual</a>
              </div>
            </div>
          ))
        ) : (
          <div className="no-manuales" style={{ textAlign: 'center', padding: '50px' }}>
            <h3>No tienes manuales asignados</h3>
            <p>Si crees que esto es un error, contacta a tu asesor de ventas Maipu.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Manuales;