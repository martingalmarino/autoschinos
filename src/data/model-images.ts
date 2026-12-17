import { displayName } from '@/lib/display-name';

export interface ModelPhotoMeta {
  alt: string;
  credit: string;
}

/** Alt y crédito de las fotos que no usan el nombre de la ficha como único texto. */
export const modelPhotoMeta: Record<string, ModelPhotoMeta> = {
  'jetour-x50-2025': {
    alt: 'Jetour X50 gris, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-x70-fl-2026': {
    alt: 'Jetour X70 FL gris oscuro, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-x70-plus-2025': {
    alt: 'Jetour X70 Plus azul, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-dashing-2026': {
    alt: 'Jetour Dashing gris oscuro, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-t1-2025': {
    alt: 'Jetour T1 verde, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-t1-hibrido-2026': {
    alt: 'Jetour T1 Híbrido blanco, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-t2-2025': {
    alt: 'Jetour T2 gris, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-t2-hibrido-2026': {
    alt: 'Jetour T2 Híbrido gris claro, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'soueast-s06-2026': {
    alt: 'Soueast S06 gris, vista tres cuartos delantera',
    credit: 'Imagen: SOUEAST Argentina',
  },
  'omoda-o5-2026': {
    alt: 'Omoda O5 claro, vista tres cuartos delantera',
    credit: 'Imagen: OMODA & JAECOO Argentina',
  },
  'omoda-e5-2026': {
    alt: 'Omoda E5 celeste, vista tres cuartos delantera',
    credit: 'Imagen: OMODA & JAECOO Argentina',
  },
  'omoda-o7-2026': {
    alt: 'Omoda O7 dorado, vista tres cuartos delantera',
    credit: 'Imagen: OMODA & JAECOO Argentina',
  },
  'kaiyi-x3-2026': {
    alt: 'Kaiyi X3 blanco, vista tres cuartos delantera frente a un portón',
    credit: 'Imagen: Kaiyi Argentina',
  },
  'kaiyi-x3-pro-2026': {
    alt: 'Kaiyi X3 Pro plateado, vista tres cuartos delantera en una calle urbana',
    credit: 'Imagen: Kaiyi Argentina',
  },
  'kaiyi-x7-pro-2026': {
    alt: 'Kaiyi X7 Pro negro, vista tres cuartos delantera en un camino arbolado',
    credit: 'Imagen: Kaiyi Argentina',
  },
  'kaiyi-x7-hybrid-2026': {
    alt: 'Kaiyi X7 Hybrid gris, vista tres cuartos delantera frente a un portón',
    credit: 'Imagen: Kaiyi Argentina',
  },
};

export function modelPhotoAlt(model: { id: string; brand: string; nombre: string }): string {
  return modelPhotoMeta[model.id]?.alt ?? displayName(model.brand, model.nombre);
}

export function modelPhotoCredit(id: string): string | undefined {
  return modelPhotoMeta[id]?.credit;
}
