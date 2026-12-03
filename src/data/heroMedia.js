// src/data/heroMedia.js
import { lanzamientosData } from './lanzamientosData';
import { postsData } from './postsData'; 

export const HERO_DESTACADOS = [
  { origen: 'lanzamiento', id: 6 },
  { origen: 'lanzamiento', id: 5 },
  { origen: 'post', id: 1 }
];

function primeraImagen(item) {
  if (!item?.media) return null;
  const img = item.media.find((m) => m.type === 'image' && m.src);
  return img?.src || null;
}

/**
 * 
 *
 * @param {number} maxTotal     
 * @param {boolean} aleatorio 
 * @returns {Array<{ src: string, titulo: string, origen: string, id: number }>}
 */
export function getHeroImages({ maxTotal = 3, aleatorio = true } = {}) {
  const imagenesDestacadas = [];

  for (const { origen, id } of HERO_DESTACADOS) {
    const fuente =
      origen === 'lanzamiento' ? lanzamientosData : postsData;
    const item = fuente.find((x) => x.id === id);
    const src = primeraImagen(item);
    if (src) {
      imagenesDestacadas.push({
        src,
        titulo: item.titulo || '',
        origen,
        id
      });
    }
  }

  const yaIncluidas = new Set(
    imagenesDestacadas.map((x) => `${x.origen}-${x.id}`)
  );

  const resto = [];

  for (const item of lanzamientosData) {
    const clave = `lanzamiento-${item.id}`;
    if (yaIncluidas.has(clave)) continue;
    const src = primeraImagen(item);
    if (src) {
      resto.push({ src, titulo: item.titulo, origen: 'lanzamiento', id: item.id });
    }
  }

  for (const item of postsData) {
    const clave = `post-${item.id}`;
    if (yaIncluidas.has(clave)) continue;
    const src = primeraImagen(item);
    if (src) {
      resto.push({ src, titulo: item.titulo, origen: 'post', id: item.id });
    }
  }

  if (aleatorio) {
    for (let i = resto.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [resto[i], resto[j]] = [resto[j], resto[i]];
    }
  }

  return [...imagenesDestacadas, ...resto].slice(0, maxTotal);
}