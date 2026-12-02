import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { lanzamientosData } from '../data/lanzamientosData';
import './NuevosLanzamientos.css';

// ── Helper para renderizar cada tipo de media ──
function renderMedia(mediaItem, index, titulo) {
  if (mediaItem.type === 'image') {
    return (
      <img
        src={mediaItem.src}
        alt={`${titulo} - ${index + 1}`}
        className="lanzamiento-swiper-img"
      />
    );
  }

  if (mediaItem.type === 'linkedin') {
    return (
      <div
        className="linkedin-embed-wrapper"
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
      <video controls className="lanzamiento-swiper-video">
        <source src={mediaItem.src} />
      </video>
    );
  }

  return <span>Multimedia no soportada</span>;
}

function NuevosLanzamientos({ onViewDetail }) {
  // Orden por ID descendente: nuevos arriba, IDs bajos (1, 2, 3) abajo
  const lanzamientosOrdenados = [...lanzamientosData].sort(
    (a, b) => b.id - a.id
  );

  return (
    <div className="lanzamientos-page">
      <h1>Nuevos Lanzamientos</h1>

      <div className="lanzamientos-grid">
        {lanzamientosOrdenados.map((item) => {
          // Si hay un video de LinkedIn, no autoplay (para que el usuario pueda verlo)
          const tieneVideo = item.media?.some(
            (m) => m.type === 'linkedin' || m.type === 'video'
          );

          return (
            <div className="lanzamiento-card" key={item.id}>
              <div className="lanzamiento-image">
                {item.media && item.media.length > 0 ? (
                  <Swiper
                    modules={[Pagination, Navigation, Autoplay]}
                    pagination={{ clickable: true }}
                    navigation
                    autoplay={
                      tieneVideo
                        ? false
                        : {
                            delay: 3000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true
                          }
                    }
                    loop={item.media.length > 1}
                    autoHeight={true}
                    spaceBetween={0}
                    slidesPerView={1}
                    className="lanzamiento-swiper"
                  >
                    {item.media.map((mediaItem, index) => (
                      <SwiperSlide key={index}>
                        {renderMedia(mediaItem, index, item.titulo)}
                      </SwiperSlide>
                    ))}
                  </Swiper>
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
          );
        })}
      </div>
    </div>
  );
}

export default NuevosLanzamientos;