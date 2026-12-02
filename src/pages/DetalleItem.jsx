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
        <p>{item.descripcion}</p>
        <p>Aquí puedes agregar el texto largo de la noticia o caso de éxito.</p>
      </div>
    </div>
  );
}
export default DetalleItem;