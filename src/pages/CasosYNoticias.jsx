import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { postsData } from '../data/postsData';
import './CasosYNoticias.css';
import logoMaipu from '/logo_en.png'; 

function CasosYNoticias() {
  const sortedPosts = [...postsData].sort((a, b) => b.id - a.id);

  return (
    <div className="feed-page">
      {/* 2. FONDO ANIMADO (Malla de partículas) */}
      <div className="animated-bg">
        <div className="wave wave1"></div>
        <div className="wave wave2"></div>
        <div className="wave wave3"></div>
      </div>

      <div className="feed-header">
        <h1>Casos y Noticias</h1>
        <p>Descubre lo que está pasando en Maipu México</p>
      </div>

      <div className="feed-container">
        {/* Usamos el arreglo ordenado */}
        {sortedPosts.map((post) => (
          <article key={post.id} className="post-card">
            
            <div className="post-header">
              <div className="logos-container">
                <div className="logo-circle maipu-logo">
                  <img src={logoMaipu} alt="Maipu" />
                </div>
                
                {post.logoColaborador && (
                  <div className="logo-circle collaborator-logo">
                    <img src={post.logoColaborador} alt="Colaborador" />
                  </div>
                )}
              </div>
              
              <div>
                <h3 className="post-title">{post.titulo}</h3>
                <p className="post-date">{post.fecha}</p>
              </div>
            </div>

            <div className="post-media-carousel">
              <Swiper
                modules={[Pagination, Navigation, Autoplay]}
                pagination={{ clickable: true }}
                navigation={true}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                loop={post.media.length > 1}
                spaceBetween={0}
                slidesPerView={1}
                className="media-swiper"
              >
                {post.media.map((item, index) => (
                  <SwiperSlide key={index}>
                    {item.type === 'image' ? (
                      <img src={item.src} alt={`${post.titulo} - Imagen ${index + 1}`} className="post-media" />
                    ) : (
                      <video src={item.src} controls className="post-media" />
                    )}
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="post-footer">
              <p className="post-description">{post.descripcion}</p>
            </div>

          </article>
        ))}
      </div>
    </div>
  );
}

export default CasosYNoticias;