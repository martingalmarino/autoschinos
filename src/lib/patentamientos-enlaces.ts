/** Enlaces internos permitidos para marcas y modelos de patentamientos. */

const ENLACES_PERMITIDOS = new Set([
  '/marcas/byd',
  '/marcas/chery',
  '/marcas/baic',
  '/marcas/haval',
  '/marcas/mg',
  '/marcas/lynk-co',
  '/marcas/jetour',
  '/marcas/leapmotor',
  '/marcas/foton',
  '/marcas/dfsk',
  '/marcas/jac',
  '/marcas/great-wall',
  '/marcas/changan',
  '/marcas/kaiyi',
  '/marcas/dongfeng',
  '/marcas/soueast',
  '/marcas/kyc',
  '/marcas/geely',
  '/marcas/ora',
  '/marcas/tank',
  '/marcas/chery/tiggo-7-pro',
  '/marcas/byd/dolphin-mini',
  '/marcas/byd/atto-2-dm-i',
  '/marcas/byd/song-pro-dm-i',
  '/marcas/baic/bj30',
  '/marcas/lynk-co/06',
  '/marcas/haval/h7',
  '/marcas/byd/yuan-pro',
  '/marcas/chery/tiggo-4-hybrid',
  '/marcas/mg/mg-zs-hybrid',
  '/marcas/leapmotor/b10',
  '/marcas/mg/new-mg-3',
  '/marcas/haval/h6-hev',
  '/marcas/jetour/t1-hibrido',
  '/marcas/byd/ti7',
  '/marcas/haval/jolion-hev',
  '/marcas/byd/seal-u-dm-i',
  '/marcas/changan/cs55-plus',
  '/marcas/leapmotor/c10',
  '/marcas/byd/shark',
  '/marcas/jetour/x50',
  '/marcas/jetour/dashing',
  '/marcas/dfsk/glory-500',
  '/marcas/jac/s2',
  '/marcas/jac/js6-phev',
  '/marcas/great-wall/poer-elite',
  '/marcas/chery/tiggo-8-pro',
  '/marcas/haval/jolion-pro-hev',
]);

const ENLACE_MARCA: Record<string, string> = {
  BYD: '/marcas/byd',
  CHERY: '/marcas/chery',
  BAIC: '/marcas/baic',
  HAVAL: '/marcas/haval',
  MG: '/marcas/mg',
  'LYNK&CO': '/marcas/lynk-co',
  JETOUR: '/marcas/jetour',
  LEAPMOTOR: '/marcas/leapmotor',
  FOTON: '/marcas/foton',
  DFSK: '/marcas/dfsk',
  JAC: '/marcas/jac',
  'GREAT WALL': '/marcas/great-wall',
  CHANGAN: '/marcas/changan',
  KAIYI: '/marcas/kaiyi',
  DONGFENG: '/marcas/dongfeng',
  'DFAC DONGFENG': '/marcas/dongfeng',
  SOUEAST: '/marcas/soueast',
  KYC: '/marcas/kyc',
  GEELY: '/marcas/geely',
};

const ENLACE_MODELO: Record<string, string> = {
  'CHERY|TIGGO 7 PRO': '/marcas/chery/tiggo-7-pro',
  'BYD|DOLPHIN MINI': '/marcas/byd/dolphin-mini',
  'BYD|ATTO 2': '/marcas/byd/atto-2-dm-i',
  'BYD|SONG PRO': '/marcas/byd/song-pro-dm-i',
  'BAIC|BJ30': '/marcas/baic/bj30',
  'LYNK&CO|06': '/marcas/lynk-co/06',
  'HAVAL|H7': '/marcas/haval/h7',
  'BYD|YUAN PRO': '/marcas/byd/yuan-pro',
  'CHERY|TIGGO 4 HYBRID': '/marcas/chery/tiggo-4-hybrid',
  'MG|ZS': '/marcas/mg/mg-zs-hybrid',
  'LEAPMOTOR|B10': '/marcas/leapmotor/b10',
  'MG|MG3': '/marcas/mg/new-mg-3',
  'HAVAL|H6': '/marcas/haval/h6-hev',
  'JETOUR|T1': '/marcas/jetour/t1-hibrido',
  'BYD|TI 7': '/marcas/byd/ti7',
  'HAVAL|JOLION': '/marcas/haval/jolion-hev',
  'BYD|SEAL U': '/marcas/byd/seal-u-dm-i',
  'GREAT WALL|ORA 5': '/marcas/ora',
  'GREAT WALL|TANK 300': '/marcas/tank',
  'CHANGAN|CS55 PLUS': '/marcas/changan/cs55-plus',
  'LEAPMOTOR|C10': '/marcas/leapmotor/c10',
  'BYD|SHARK': '/marcas/byd/shark',
  'JETOUR|X50': '/marcas/jetour/x50',
  'JETOUR|DASHING': '/marcas/jetour/dashing',
  'DFSK|GLORY 500': '/marcas/dfsk/glory-500',
  'JAC|S2': '/marcas/jac/s2',
  'JAC|JS6 PHEV': '/marcas/jac/js6-phev',
  'GREAT WALL|POER ELITE': '/marcas/great-wall/poer-elite',
  'CHERY|TIGGO 8 PRO': '/marcas/chery/tiggo-8-pro',
};

const PROHIBIDOS = [
  '/marcas/mg/mg-4',
  '/marcas/foton/v9',
  '/marcas/great-wall/wingle-7',
  '/marcas/dongfeng/captain-d',
  '/marcas/deepal',
  '/marcas/jaecoo',
];

export function enlaceMarca(clave: string): string | undefined {
  return seguro(ENLACE_MARCA[clave]);
}

export function enlaceModelo(clave: string): string | undefined {
  return seguro(ENLACE_MODELO[clave]);
}

function seguro(href: string | undefined): string | undefined {
  if (!href || !ENLACES_PERMITIDOS.has(href)) return undefined;
  if (PROHIBIDOS.some((item) => href === item || href.startsWith(`${item}/`))) return undefined;
  return href;
}
