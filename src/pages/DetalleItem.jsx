import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './DetalleItem.css';

// ── Helper compartido para renderizar cada tipo de media ──
function renderMedia(mediaItem, index, titulo, onZoom) {
  if (mediaItem.type === 'image') {
    return (
      <div className="detalle-slide-wrapper">
        <img
          src={mediaItem.src}
          alt={`${titulo} - ${index + 1}`}
          className="detalle-swiper-img"
        />
        <button
          className="zoom-btn"
          onClick={() => onZoom(mediaItem.src)}
          aria-label="Ampliar imagen"
          title="Ampliar imagen"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
            <line x1="11" y1="8" x2="11" y2="14" />
            <line x1="8" y1="11" x2="14" y2="11" />
          </svg>
        </button>
      </div>
    );
  }

  if (mediaItem.type === 'linkedin') {
    return (
      <div
        className="linkedin-embed-wrapper detalle"
        style={{ aspectRatio: mediaItem.aspectRatio || '16 / 9' }}
      >
        <iframe
          src={mediaItem.embedUrl}
          className="linkedin-embed"
          frameBorder="0"
          allowFullScreen
          loading="lazy"
          title={`${titulo} - video ${index + 1}`}
        />
      </div>
    );
  }

  if (mediaItem.type === 'video') {
    return (
      <div className="detalle-slide-wrapper">
        <video controls className="detalle-swiper-video">
          <source src={mediaItem.src} />
        </video>
      </div>
    );
  }

  return <span>Multimedia no soportada</span>;
}

function DetalleItem({ item, onBack }) {
  const [zoomImage, setZoomImage] = useState(null);

  useEffect(() => {
    if (!zoomImage) return;

    const handleEsc = (e) => {
      if (e.key === 'Escape') setZoomImage(null);
    };
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [zoomImage]);

  if (!item) return null;

  const mediaArray = item.media
    ? item.media
    : item.imagen
    ? [{ type: 'image', src: item.imagen }]
    : [];

  // Si hay video en el detalle, no autoplay (para no interrumpir la reproducción)
  const tieneVideo = mediaArray.some(
    (m) => m.type === 'linkedin' || m.type === 'video'
  );

  return (
    <div className="detalle-item">
      <button className="detalle-back" onClick={onBack}>
        ← Volver
      </button>

      <div className="detalle-layout">
        {/* ===== COLUMNA IZQUIERDA: CARRUSEL ===== */}
        <div className="detalle-media-col">
          {mediaArray.length > 0 ? (
            <Swiper
              modules={[Pagination, Navigation, Autoplay]}
              pagination={{ clickable: true }}
              navigation
              autoplay={
                tieneVideo
                  ? false
                  : {
                      delay: 3500,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true
                    }
              }
              loop={mediaArray.length > 1}
              autoHeight={true}
              spaceBetween={10}
              slidesPerView={1}
              className="detalle-swiper"
            >
              {mediaArray.map((mediaItem, index) => (
                <SwiperSlide key={index}>
                  {renderMedia(mediaItem, index, item.titulo, setZoomImage)}
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="detalle-sin-media">Sin imágenes</div>
          )}
        </div>

        {/* ===== COLUMNA DERECHA: INFO ===== */}
        <div className="detalle-info-col">
          <h1 className="detalle-titulo">{item.titulo}</h1>
          {item.fecha && <p className="detalle-fecha">{item.fecha}</p>}
          {item.descripcion && (
            <p className="detalle-descripcion">{item.descripcion}</p>
          )}
          {item.descripcionExtra && (
            <div className="detalle-extra">
              <h3>Más información</h3>
              <p>{item.descripcionExtra}</p>
            </div>
          )}
        </div>
      </div>

      {/* ===== LIGHTBOX ===== */}
      {zoomImage && (
        <div
          className="lightbox-overlay"
          onClick={() => setZoomImage(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setZoomImage(null)}
            aria-label="Cerrar"
          >
            ✕
          </button>
          <img
            src={zoomImage}
            alt="Vista ampliada"
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default DetalleItem;