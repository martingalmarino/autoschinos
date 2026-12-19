import datos from '@/data/patentamientos-chinos.json';
import { enlaceMarca, enlaceModelo } from '@/lib/patentamientos-enlaces';

export { enlaceMarca, enlaceModelo };

export const PATENTAMIENTOS_PATH = '/patentamientos-autos-chinos';

export const PATENTAMIENTOS_TITLE = 'Patentamientos de autos chinos por marca · autoschinos.ar';

export const PATENTAMIENTOS_DESCRIPTION =
  'Ranking mensual de patentamientos de autos chinos en Argentina con datos de la DNRPA: marcas y modelos más patentados, participación y evolución de 2026.';

export const PATENTAMIENTOS_H1 = 'Patentamientos de autos chinos en Argentina';

export const METODOLOGIA =
  'Los datos provienen de las inscripciones iniciales de automotores que publica la Dirección Nacional de los Registros Nacionales de la Propiedad del Automotor y de Créditos Prendarios (DNRPA) en el portal de datos abiertos datos.jus.gob.ar, bajo licencia Creative Commons Atribución 4.0 (CC BY 4.0). Contamos las inscripciones iniciales de autos y comerciales livianos, como pick-ups y furgones, y dejamos afuera camiones, buses, remolques y cuadriciclos. Consideramos marca china a aquella cuya casa matriz y propiedad mayoritaria son chinas y que se comercializa en Argentina como marca de origen chino. Por eso no incluimos marcas de otro origen controladas por grupos chinos, como Volvo, Smart o Lotus. La página se actualiza todos los meses, cuando la DNRPA publica el archivo del mes anterior. Las cifras pueden diferir de las que informa ACARA, porque cada fuente usa su propia metodología.';

export const METODOLOGIA_ANTES =
  'Los datos provienen de las inscripciones iniciales de automotores que publica la Dirección Nacional de los Registros Nacionales de la Propiedad del Automotor y de Créditos Prendarios (DNRPA) en el portal de datos abiertos ';

export const METODOLOGIA_DESPUES =
  ', bajo licencia Creative Commons Atribución 4.0 (CC BY 4.0). Contamos las inscripciones iniciales de autos y comerciales livianos, como pick-ups y furgones, y dejamos afuera camiones, buses, remolques y cuadriciclos. Consideramos marca china a aquella cuya casa matriz y propiedad mayoritaria son chinas y que se comercializa en Argentina como marca de origen chino. Por eso no incluimos marcas de otro origen controladas por grupos chinos, como Volvo, Smart o Lotus. La página se actualiza todos los meses, cuando la DNRPA publica el archivo del mes anterior. Las cifras pueden diferir de las que informa ACARA, porque cada fuente usa su propia metodología.';

export const DATASET_URL = 'https://datos.jus.gob.ar/dataset/inscripciones-iniciales-de-autos';
export const LICENCIA_URL = 'https://creativecommons.org/licenses/by/4.0/';

/** URLs internas permitidas en esta página. Cualquier otra ficha queda sin enlace. */
export const ENLACES_PERMITIDOS = new Set([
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
  '/marcas',
  '/catalogo',
  '/blog/precios-autos-chinos-argentina-diciembre-2026',
]);

export interface PatentamientosData {
  version: number;
  fuente: {
    nombre: string;
    dataset: string;
    licencia: string;
    publicacionDataset: string;
    consulta: string;
  };
  ultimoMes: string;
  meses: {
    mes: string;
    chinos: number;
    denominador: number;
    participacion: number;
    autos: number;
    comercialesLivianos: number;
  }[];
  ultimo: {
    mes: string;
    chinos: number;
    denominador: number;
    participacion: number;
    autos: number;
    comercialesLivianos: number;
    marcas: ConteoPublico[];
    modelos: ConteoPublico[];
    provincias: { nombre: string; unidades: number; participacion: number }[];
  };
  acumulado: {
    desde: string;
    hasta: string;
    chinos: number;
    denominador: number;
    participacion: number;
    marcas: ConteoPublico[];
    modelos: ConteoPublico[];
  };
}

export interface ConteoPublico {
  clave: string;
  nombre: string;
  marca: string;
  unidades: number;
  participacion: number;
  href?: string;
}

export function loadPatentamientos(): PatentamientosData {
  return datos as PatentamientosData;
}

export function formatEntero(valor: number): string {
  return new Intl.NumberFormat('es-AR').format(valor);
}

export function formatPorcentaje(valor: number): string {
  return `${valor.toFixed(1).replace('.', ',')} %`;
}

export function nombreMes(mes: string): string {
  const [anio, numero] = mes.split('-');
  const fecha = new Date(`${anio}-${numero}-01T12:00:00-03:00`);
  return new Intl.DateTimeFormat('es-AR', {
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Argentina/Cordoba',
  }).format(fecha);
}

export function nombreMesCorto(mes: string): string {
  const [anio, numero] = mes.split('-');
  const fecha = new Date(`${anio}-${numero}-01T12:00:00-03:00`);
  const texto = new Intl.DateTimeFormat('es-AR', {
    month: 'long',
    timeZone: 'America/Argentina/Cordoba',
  }).format(fecha);
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/** Fecha visible en hora de Córdoba. No usa toISOString. */
export function formatFechaCordoba(iso: string): string {
  const fecha = new Date(iso);
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Argentina/Cordoba',
  }).format(fecha);
}

export function mesAnterior(meses: PatentamientosData['meses'], ultimo: string) {
  const index = meses.findIndex((item) => item.mes === ultimo);
  return index > 0 ? meses[index - 1] : undefined;
}

export function faqPatentamientos(data: PatentamientosData): { question: string; answer: string }[] {
  const mes = nombreMes(data.ultimo.mes);
  const modelos = data.ultimo.modelos.slice(0, 5);
  const liderMarca = data.ultimo.marcas[0];
  const topModelos = modelos
    .map((item, index) => `${index + 1}. ${item.nombre} (${formatEntero(item.unidades)})`)
    .join('; ');

  return [
    {
      question: '¿Cuáles son los autos chinos más vendidos en Argentina?',
      answer: `En ${mes}, los modelos chinos con más patentamientos fueron: ${topModelos}. El ranking usa las inscripciones iniciales de la DNRPA, no las ventas minoristas.`,
    },
    {
      question: '¿Qué marca china vende más autos en Argentina?',
      answer: liderMarca
        ? `En ${mes}, ${liderMarca.nombre} fue la marca china con más patentamientos: ${formatEntero(liderMarca.unidades)} autos y comerciales livianos.`
        : `En ${mes} no hay una marca china con patentamientos en el recorte publicado.`,
    },
    {
      question: '¿Cuántos autos chinos se patentan por mes en Argentina?',
      answer: `En ${mes} se patentaron ${formatEntero(data.ultimo.chinos)} autos y comerciales livianos de marcas chinas. En el acumulado de ${nombreMes(data.acumulado.desde)} a ${nombreMes(data.acumulado.hasta)} suman ${formatEntero(data.acumulado.chinos)}.`,
    },
    {
      question: '¿Qué porcentaje del mercado representan los autos chinos?',
      answer: `En ${mes} representaron el ${formatPorcentaje(data.ultimo.participacion)} de los ${formatEntero(data.ultimo.denominador)} patentamientos de autos y comerciales livianos. En el acumulado del año, el ${formatPorcentaje(data.acumulado.participacion)} de ${formatEntero(data.acumulado.denominador)}.`,
    },
    {
      question: '¿Qué son los patentamientos?',
      answer:
        'Son las inscripciones iniciales de vehículos 0 km en los registros de la DNRPA. No equivalen a las ventas minoristas: miden el alta registral del vehículo.',
    },
    {
      question: '¿Los datos coinciden con los de ACARA?',
      answer:
        'Pueden diferir. Esta página usa las inscripciones iniciales de la DNRPA, con una lista propia de marcas chinas y el recorte de autos y comerciales livianos. ACARA informa el mercado con su propia metodología.',
    },
  ];
}

export function respuestaDirecta(data: PatentamientosData): string {
  const mes = nombreMes(data.ultimo.mes);
  const marca = data.ultimo.marcas[0];
  const modelo = data.ultimo.modelos[0];
  const liderMarca = marca
    ? `${marca.nombre} fue la marca china con más patentamientos (${formatEntero(marca.unidades)})`
    : 'no hubo una marca china líder';
  const liderModelo = modelo
    ? `${modelo.nombre} fue el modelo más patentado (${formatEntero(modelo.unidades)})`
    : 'no hubo un modelo líder';
  return `En ${mes} se patentaron ${formatEntero(data.ultimo.chinos)} autos y comerciales livianos de marcas chinas en Argentina, el ${formatPorcentaje(data.ultimo.participacion)} de los ${formatEntero(data.ultimo.denominador)} patentamientos de ese segmento. ${liderMarca} y ${liderModelo}. Fuente: DNRPA, datos.jus.gob.ar. Actualizado el ${formatFechaCordoba(data.fuente.consulta)}.`;
}

