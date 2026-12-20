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
  'chery-himla-2026': {
    alt: 'Chery Himla gris, de tres cuartos traseros, en un campo con montañas',
    credit: 'Imagen: Chery Argentina',
  },
  'chery-tiggo-7-pro-2026': {
    alt: 'Chery Tiggo 7 Pro plateado, de tres cuartos delanteros, en una costanera',
    credit: 'Imagen: Chery Argentina',
  },
  'jac-t9-2026': {
    alt: 'JAC T9 blanca, de tres cuartos delanteros, sobre fondo gris',
    credit: 'Imagen: JAC Argentina',
  },
  'jac-js6-phev-2026': {
    alt: 'JAC JS6 PHEV celeste, de tres cuartos delanteros, sobre fondo blanco',
    credit: 'Imagen: JAC Argentina',
  },
  'byd-shark-2026': {
    alt: 'BYD Shark azul, de tres cuartos delanteros, sobre una plataforma',
    credit: 'Imagen: BYD Argentina',
  },
  'byd-atto-2-dm-i-2026': {
    alt: 'BYD Atto 2 DM-i turquesa, de tres cuartos delanteros, en un camino de montaña',
    credit: 'Imagen: BYD Argentina',
  },
  'byd-seal-5-dm-i-2026': {
    alt: 'BYD Seal 5 DM-i gris, de tres cuartos delanteros, junto a un puente sobre el mar',
    credit: 'Imagen: BYD Argentina',
  },
  'byd-seal-u-dm-i-2026': {
    alt: 'BYD Seal U DM-i gris, de frente en tres cuartos, sobre un piso claro',
    credit: 'Imagen: BYD Argentina',
  },
  'changan-cs55-plus-2026': {
    alt: 'Changan CS55 Plus blanco, de perfil, sobre fondo blanco',
    credit: 'Imagen: Changan Argentina',
  },
  'changan-eado-plus-2026': {
    alt: 'Changan EADO Plus gris oscuro, de tres cuartos delanteros, en un estudio',
    credit: 'Imagen: Changan Argentina',
  },
  'chery-tiggo-4-hybrid-2026': {
    alt: 'Chery Tiggo 4 Hybrid blanco, visto desde arriba, con techo panorámico y tapizado oscuro',
    credit: 'Imagen: Chery Argentina',
  },
  'haval-h7-2026': {
    alt: 'Haval H7 gris oscuro, de perfil, en un estudio negro',
    credit: 'Imagen: GWM Argentina',
  },
  'haval-h7-hev-2026': {
    alt: 'Haval H7 HEV, interior con pantalla central y tablero digital',
    credit: 'Imagen: GWM Argentina',
  },
  'haval-jolion-hev-2026': {
    alt: 'Haval Jolion HEV celeste, de tres cuartos delanteros, sobre fondo negro',
    credit: 'Imagen: GWM Argentina',
  },
  'deepal-s05-2026': {
    alt: 'Deepal S05 gris, de frente, junto a una pileta y el mar',
    credit: 'Imagen: Deepal Argentina',
  },
  'leapmotor-b10-2026': {
    alt: 'Leapmotor B10 celeste, detalle del frente y la parrilla',
    credit: 'Imagen: Leapmotor Argentina',
  },
  'leapmotor-c10-2026': {
    alt: 'Leapmotor C10 verde oscuro, de tres cuartos delanteros, en un camino de montaña',
    credit: 'Imagen: Leapmotor Argentina',
  },
  'tank-300-2026': {
    alt: 'Tank 300 naranja, de perfil, con auxilio atrás y fondo blanco',
    credit: 'Imagen: GWM Argentina',
  },
  'geely-icon-2026': {
    alt: 'Geely ICON plateado, de tres cuartos delanteros, en un estudio claro',
    credit: 'Imagen: Geely Argentina',
  },
  'geely-ex5-2026': {
    alt: 'Geely EX5 gris claro, de tres cuartos traseros, entre pinos',
    credit: 'Imagen: Geely Argentina',
  },
  'lynk-co-06-2026': {
    alt: 'Lynk Co 06 gris, de perfil, cruzando un puente al atardecer',
    credit: 'Imagen: Lynk & Co Argentina',
  },
  'byd-ti7-2026': {
    alt: 'BYD Ti7 verde, de tres cuartos delanteros, en una calle de ciudad',
    credit: 'Imagen: BYD Argentina',
  },
  'mg-zs-hybrid-2026': {
    alt: 'MG ZS Hybrid+ rojo, de tres cuartos delanteros, en un estudio',
    credit: 'Imagen: MG Motor Argentina',
  },
  'mg-3-hybrid-2026': {
    alt: 'MG 3 Hybrid azul, visto de frente en tres cuartos, en un espacio moderno con paredes curvas terracota y celestes',
    credit: 'Imagen: MG Motor Argentina',
  },
  'mg-hs-hybrid-2026': {
    alt: 'MG HS Hybrid gris, visto de frente en tres cuartos, en una explanada frente a un edificio con fachada de vidrio',
    credit: 'Imagen: MG Motor Argentina',
  },
  'dongfeng-box-430-2026': {
    alt: 'Dongfeng BOX 430 celeste, visto de frente en tres cuartos, circulando por una avenida entre edificios antiguos',
    credit: 'Imagen: Dongfeng Argentina',
  },
  'ora-5-hev-2026': {
    alt: 'ORA 5 HEV gris, visto desde arriba en tres cuartos, sobre una terraza frente al mar',
    credit: 'Imagen: GWM Argentina',
  },
  'jac-e30x-2026': {
    alt: 'JAC E30X blanco con techo negro, visto de frente, sobre un escenario con luces circulares de colores',
    credit: 'Imagen: JAC Argentina',
  },
  'jmev-easy-3-2026': {
    alt: 'JMEV Easy 3 celeste, visto de frente en tres cuartos, circulando por una calle urbana junto a un edificio',
    credit: 'Imagen: JMEV Argentina',
  },
};

export function modelPhotoAlt(model: { id: string; brand: string; nombre: string }): string {
  return modelPhotoMeta[model.id]?.alt ?? displayName(model.brand, model.nombre);
}

export function modelPhotoCredit(id: string): string | undefined {
  return modelPhotoMeta[id]?.credit;
}
