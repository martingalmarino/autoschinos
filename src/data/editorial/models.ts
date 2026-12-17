import type { EditorialEntry } from '@/lib/content-blocks';

const JOLION_FACELIFT = 'https://gwm.com.ar/FT-Jolion-FACELIFT.pdf';
const JOLION_HEV = 'https://gwm.com.ar/modelos/jolion-hev';
const JOLION_PRO = 'https://gwm.com.ar/modelos/jolion-pro-hev';
const JOLION_PRO_PDF = 'https://gwm.com.ar/FT-Jolion-Pro-HEV-2.pdf';

export const modelEditorial: Record<string, EditorialEntry> = {
  'foton-view-cs2-2025': {
    description:
      'Foton View CS2 en Argentina: van de la gama de utilitarios Foton. Comparte catálogo con las pickups Tunland y los Aumark.',
  },
  'haval-jolion-2025': {
    title: 'Haval Jolion: ficha técnica, versiones y medidas',
    description:
      'Haval Jolion en Argentina: versiones Deluxe y Supreme, motor 1.5 turbo de 141 HP, caja DCT de 7 marchas y diferencias con el Jolion HEV y el Jolion PRO HEV.',
    sections: [
      {
        heading: 'Versiones del Haval Jolion',
        blocks: [
          {
            type: 'paragraph',
            text: 'La ficha oficial del Jolion facelift distingue dos versiones nafteras, Deluxe y Supreme, con la misma mecánica.',
          },
          {
            type: 'table',
            headers: ['Versión', 'Motor', 'Potencia', 'Caja', 'Tracción'],
            rows: [
              ['Jolion Deluxe', '1.5 turbo', '141 HP', 'DCT de 7 marchas', 'Delantera'],
              ['Jolion Supreme', '1.5 turbo', '141 HP', 'DCT de 7 marchas', 'Delantera'],
            ],
            note: `Fuente: [ficha técnica Jolion facelift de GWM Argentina](${JOLION_FACELIFT}), consultada el 16/12/2026.`,
          },
        ],
      },
      {
        heading: 'Jolion, Jolion HEV y Jolion PRO HEV: diferencias',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Motorización', 'Potencia', 'Caja'],
            rows: [
              ['Jolion (Deluxe y Supreme)', 'Nafta, 1.5 turbo', '141 HP', 'DCT de 7 marchas'],
              ['Jolion HEV', 'Híbrido: 1.5 nafta + motor eléctrico', '94 CV nafta + 154 CV eléctrico', 'Híbrida DHT'],
              [
                '[Haval Jolion PRO HEV](/marcas/haval/jolion-pro-hev)',
                'Híbrido: 1.5 nafta + motor eléctrico',
                '188 HP combinados',
                'DHT',
              ],
            ],
            note: `Fuentes: [ficha Jolion facelift](${JOLION_FACELIFT}) (naftero); [página del Jolion HEV en GWM Argentina](${JOLION_HEV}); [ficha Jolion PRO HEV de GWM Argentina](${JOLION_PRO_PDF}). Consultadas el 16/12/2026.`,
          },
        ],
      },
      {
        heading: 'Motor y consumo del Haval Jolion',
        blocks: [
          {
            type: 'paragraph',
            text: 'El Jolion naftero usa un 1.5 turbo de 141 HP entre 5.600 y 6.000 rpm, con tanque de 55 litros.',
          },
          {
            type: 'paragraph',
            text: 'GWM publica consumos para sus híbridos Jolion:',
          },
          {
            type: 'table',
            headers: ['Modelo', 'Ciudad', 'Mixto', 'Ruta'],
            rows: [
              ['Jolion HEV', '15,9 km/L', '15,9 km/L', '19,2 km/L'],
              ['Jolion PRO HEV', '27 km/L', '19,6 km/L', '16,6 km/L'],
            ],
            note: `Fuentes: [ficha Jolion facelift](${JOLION_FACELIFT}); páginas de GWM Argentina del [Jolion HEV](${JOLION_HEV}) y del [Jolion PRO HEV](${JOLION_PRO}). Consultadas el 16/12/2026.`,
          },
        ],
      },
      {
        heading: 'Medidas del Haval Jolion',
        blocks: [
          {
            type: 'table',
            headers: ['Dato', 'Valor'],
            rows: [
              ['Largo × ancho × alto', '4.472 × 1.841 × 1.619 mm'],
              ['Distancia entre ejes', '2.700 mm'],
              ['Despeje', '163 mm'],
              ['Tanque', '55 L'],
            ],
            note: `Fuente: [ficha Jolion facelift de GWM Argentina](${JOLION_FACELIFT}).`,
          },
        ],
      },
      {
        heading: 'Rivales y modelos relacionados',
        blocks: [
          {
            type: 'list',
            items: [
              '[Haval H6](/marcas/haval/h6), el SUV mediano naftero de la marca.',
              '[Haval H6 HEV](/marcas/haval/h6-hev), el H6 híbrido.',
              '[Chery Tiggo 4 Pro](/marcas/chery/tiggo-4-pro), otro SUV compacto chino.',
              '[BAIC X55 II](/marcas/baic/x55-ii), SUV compacto naftero.',
              'Toda la gama, en la página de [Haval](/marcas/haval).',
            ],
          },
        ],
      },
    ],
  },
  'byd-song-pro-dmi-2025': {
    title: 'BYD Song Pro DM-i: desde US$ 35.490 y ficha técnica',
    description:
      'Precio del BYD Song Pro DM-i en Argentina: desde US$ 35.490 (GL), precio oficial. SUV híbrido enchufable, versiones GL y GS y ficha técnica.',
    sections: [
      {
        heading: 'Precio del BYD Song Pro DM-i',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Versión', 'Precio (US$)', 'Tipo de precio'],
            rows: [
              ['Song Pro DM-i', 'GL', '35.490', 'Precio de compra publicado'],
              ['Song Pro DM-i', 'GS, interior Gravel Beige', '36.990', 'Precio de compra publicado'],
              ['Song Pro DM-i', 'GS, interior Black', '37.490', 'Precio de compra publicado'],
            ],
            note: 'Fuente: [configurador oficial de BYD Argentina](https://www.byd.com/ar/order/order-song-pro), consultado el 16/12/2026. El GL (71 km) sale igual en todas las combinaciones. El GS (100 km) cambia según el interior, con los nombres que usa el configurador. BYD indica que los precios están sujetos a cambios y remite al distribuidor. No hay fecha de vigencia publicada.',
          },
        ],
      },
      {
        heading: 'Versiones del BYD Song Pro DM-i: GL y GS',
        blocks: [
          {
            type: 'table',
            headers: ['Dato', 'GL', 'GS'],
            rows: [
              ['Batería Blade', '12,9 kWh', '18,3 kWh'],
              ['Autonomía eléctrica (NEDC)', '71 km', '100 km'],
              ['Autonomía combinada (NEDC)', '1.001 km', '1.030 km'],
              ['Consumo combinado (NEDC)', '4,4 L/100 km', '4,5 L/100 km'],
              ['Control de crucero', 'Convencional', 'Adaptativo (ACC)'],
              ['Asistencias', '—', 'AEB, BSD y RCTA'],
              ['Techo y carga inalámbrica', 'No', 'Sí'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Las dos versiones comparten 6 airbags, ESC, pantalla giratoria de 12,8 pulgadas, climatizador bizona, Apple CarPlay y Android Auto.',
          },
          {
            type: 'paragraph',
            text: 'Fuente: [ficha técnica Song Pro de BYD Argentina](https://www.byd.com/material/byd-site/ar/flyers_argentina/new/AR-BYD-SONG-PRO-20250903.pdf).',
          },
        ],
      },
      {
        heading: 'Medidas del BYD Song Pro',
        blocks: [
          {
            type: 'table',
            headers: ['Dato', 'Valor'],
            rows: [
              ['Largo × ancho × alto', '4.738 × 1.860 × 1.710 mm'],
              ['Distancia entre ejes', '2.712 mm'],
              ['Tanque', '52 L'],
              ['Neumáticos', '225/60 R18'],
            ],
            note: 'Fuente: [ficha técnica Song Pro de BYD Argentina](https://www.byd.com/material/byd-site/ar/flyers_argentina/new/AR-BYD-SONG-PRO-20250903.pdf).',
          },
        ],
      },
      {
        heading: 'Otros modelos BYD',
        blocks: [
          {
            type: 'list',
            items: [
              'Toda la gama, en la página de [BYD](/marcas/byd).',
              '[BYD Dolphin Mini](/marcas/byd/dolphin-mini) y [BYD Yuan Pro](/marcas/byd/yuan-pro), los eléctricos de la marca.',
              'El [BYD Ti7](/blog/byd-ti7-argentina-precio-oficial), el SUV súper híbrido DM-p.',
              'Para estimar el ahorro frente a un naftero, usá la [calculadora de ahorro](/calculadora-ahorro).',
            ],
          },
        ],
      },
    ],
  },
};
