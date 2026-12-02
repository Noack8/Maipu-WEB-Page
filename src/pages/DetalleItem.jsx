import './DetalleItem.css';

function DetalleItem({ item, onBack }) {
  if (!item) return null;

  return (
    <div className="detalle-page">
      <button className="btn-volver" onClick={onBack}>← Volver</button>

      <h1 className="detalle-title">{item.titulo}</h1>
      {item.fecha && <p className="detalle-fecha">{item.fecha}</p>}

      <div className="detalle-media">
        {item.media && item.media[0] && item.media[0].type === 'image' && (
          <img src={item.media[0].src} alt={item.titulo} />
        )}
        {item.imagen && !item.media && (
          <img src={item.imagen} alt={item.titulo} />
        )}
      </div>

      <div className="detalle-body">
        {/* Descripción corta: siempre */}
        {item.descripcion && (
          <p className="detalle-descripcion">{item.descripcion}</p>
        )}

        {/* Descripción larga: solo si existe */}
        {item.descripcionExtra && (
          <div className="detalle-extra">
            <h3>Más información</h3>
            <p>{item.descripcionExtra}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default DetalleItem;