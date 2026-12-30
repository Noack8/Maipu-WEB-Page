import { lanzamientosData } from './lanzamientosData';
import { postsData } from './postsData';

export const HOME_NEWS_DESTACADOS = [
  { origen: 'lanzamiento', id: 6, categoria: 'Lanzamiento' },
  { origen: 'lanzamiento', id: 5, categoria: 'Lanzamiento' },
  { origen: 'post', id: 1, categoria: 'Caso de éxito' },
  { origen: 'lanzamiento', id: 1, categoria: 'Lanzamiento' },
  { origen: 'post', id: 2, categoria: 'Noticia' }
];

const FALLBACK_IMAGE = '/portada2.png';

function primeraImagen(item) {
  if (!item?.media) return FALLBACK_IMAGE;
  const img = item.media.find((m) => m.type === 'image' && m.src);
  return img?.src || FALLBACK_IMAGE;
}

export function getHomeNewsItems({ maxTotal = 5 } = {}) {
  const resultado = [];

  for (const config of HOME_NEWS_DESTACADOS) {
    const { origen, id, categoria } = config;
    const fuente = origen === 'lanzamiento' ? lanzamientosData : postsData;
    const item = fuente.find((x) => x.id === id);
    if (!item) continue;

    resultado.push({
      id: item.id,
      origen,
      category: categoria || (origen === 'lanzamiento' ? 'Lanzamiento' : 'Noticia'),
      title: item.titulo || '',
      date: item.fecha || '',
      summary: item.descripcion || '',
      image: primeraImagen(item)
    });
  }

  return resultado.slice(0, maxTotal);
}