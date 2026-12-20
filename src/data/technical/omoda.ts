import { CONSULTA_FECHA_ALTA } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, PEND, seccion, SIN_TANQUE } from './helpers';

const alta = CONSULTA_FECHA_ALTA;

const sitio = fuente(
  'omoda-sitio',
  'OMODA & JAECOO Argentina',
  'https://www.omodajaecoo.com.ar/',
  'primaria',
  '20/12/2026',
  'La home nombra OMODA 5 (HEV), OMODA E5 (EV) y OMODA 7 (PHEV), con potencia y autonomía de cada uno.',
  alta
);
const o5Pdf = fuente(
  'omoda-o5-pdf',
  'Ficha técnica OMODA 5 HEV',
  'https://www.omodajaecoo.com.ar/omoda5.pdf',
  'primaria',
  'PDF oficial enlazado desde la home',
  'Híbrido autorrecargable, 224 HP combinados, 4.447 mm de largo y batería de 1,83 kWh.',
  alta
);
const e5Pdf = fuente(
  'omoda-e5-pdf',
  'Ficha técnica OMODA E5',
  'https://www.omodajaecoo.com.ar/omoda5-ev.pdf',
  'primaria',
  'PDF oficial enlazado desde la home',
  '100% eléctrico, 208 HP, batería de 58,9 kWh y 505 km NEDC.',
  alta
);
const legales = fuente(
  'omoda-legales',
  'Legales OMODA & JAECOO',
  'https://www.omodajaecoo.com.ar/legal/legales',
  'primaria',
  '30/9/2026',
  'La filial es Chery Omoda&Jaecoo Argentina S.A.U. Menciona ensayos del Omoda 5 y del Omoda 7.',
  alta
);

const anio = anioDe('documentación oficial consultada el 20/12/2026');

export const omodaSheets = [
  ficha({
    id: 'omoda-o5-2026',
    cobertura: 'integrada',
    correspondencia:
      'La home oficial nombra OMODA 5 (HEV). La ficha PDF lo describe como híbrido autorrecargable, con 224 HP combinados y 4.447 mm de largo.',
    fuentes: [sitio, o5Pdf, legales],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Sistema', 'Híbrido autorrecargable (HEV)', 'omoda-o5-pdf'),
        hecho('Nafta', '1.5 turbo, 140 HP y 215 Nm', 'omoda-o5-pdf'),
        hecho('Eléctrico', '201 HP y 310 Nm', 'omoda-o5-pdf'),
        hecho('Combinado', '224 HP', 'omoda-o5-pdf'),
        hecho('Batería', '1,83 kWh', 'omoda-o5-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'DHT híbrida', 'omoda-o5-pdf'),
        hecho('Tracción', 'Delantera', 'omoda-o5-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.447 × 1.824 × 1.588 mm', 'omoda-o5-pdf'),
        hecho('Distancia entre ejes', '2.610 mm', 'omoda-o5-pdf'),
        hecho('Baúl', '372 L', 'omoda-o5-pdf'),
        hecho('Llantas', '17 pulgadas', 'omoda-o5-pdf'),
      ]),
      seccion('consumo', 'Consumo y prestaciones', [
        hecho('Consumo mixto', '5,1 L/100 km WLTC', 'omoda-o5-pdf'),
        hecho('Autonomía', '+1.000 km', 'omoda-o5-pdf'),
        hecho('0-100 km/h', '7,9 s', 'omoda-o5-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '7 años o 150.000 km', 'omoda-o5-pdf'),
        hecho('Batería híbrida', '8 años', 'omoda-o5-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion:
        'SUV híbrido autorrecargable, con Super Hybrid System, 224 HP combinados y batería de 1,83 kWh.',
      combustible: 'Híbrido (HEV)',
      transmision: 'DHT híbrida',
      categoria: 'SUV',
      precio: '',
      especificaciones: {
        motor: '1.5 turbo nafta e híbrido',
        potencia: '224 HP combinados',
        traccion: 'Delantera',
        capacidad_tanque: PEND,
        peso: PEND,
      },
      caracteristicas: [
        'Híbrido autorrecargable de 224 HP combinados',
        'Consumo mixto de 5,1 L/100 km WLTC',
        'Baúl de 372 litros y DHT híbrida',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'omoda-e5-2026',
    cobertura: 'integrada',
    correspondencia:
      'La home oficial nombra OMODA E5 (EV). La ficha PDF lo describe como 100% eléctrico, con 208 HP, batería de 58,9 kWh y 505 km NEDC.',
    fuentes: [sitio, e5Pdf, legales],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Sistema', '100% eléctrico (BEV)', 'omoda-e5-pdf'),
        hecho('Potencia', '208 HP y 288 Nm', 'omoda-e5-pdf'),
        hecho('Tracción', 'Delantera', 'omoda-e5-pdf'),
      ]),
      seccion('ev', 'Batería y carga', [
        hecho('Batería', '58,9 kWh', 'omoda-e5-pdf'),
        hecho('Autonomía', '505 km NEDC', 'omoda-e5-pdf'),
        hecho('Carga continua', 'De 20 a 80 % en 26 min', 'omoda-e5-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.545 × 1.830 × 1.588 mm', 'omoda-e5-pdf'),
        hecho('Distancia entre ejes', '2.630 mm', 'omoda-e5-pdf'),
        hecho('Baúl', '442 L', 'omoda-e5-pdf'),
        hecho('Llantas', '17 pulgadas', 'omoda-e5-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '7 años o 150.000 km', 'omoda-e5-pdf'),
        hecho('Batería', '8 años o 150.000 km', 'omoda-e5-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion:
        'SUV 100% eléctrico: 208 HP, batería de 58,9 kWh y 505 km de autonomía NEDC.',
      combustible: '100% Eléctrico',
      transmision: 'Relación del motor eléctrico',
      categoria: 'SUV',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico',
        potencia: '208 HP y 288 Nm',
        traccion: 'Delantera',
        capacidad_tanque: SIN_TANQUE,
        peso: PEND,
      },
      caracteristicas: [
        '100% eléctrico de 208 HP y 288 Nm',
        'Batería de 58,9 kWh y 505 km NEDC',
        'Carga del 20 al 80 % en 26 minutos',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'omoda-o7-2026',
    cobertura: 'integrada',
    correspondencia:
      'La home oficial nombra OMODA 7 (PHEV), con 275 CV combinados, más de 1.200 km combinados, 60 km eléctricos y baúl de 590 L. No hay un PDF propio descargable: el enlace de la home apunta a la ficha del OMODA 5.',
    fuentes: [sitio, legales],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Sistema', 'Híbrido enchufable (PHEV)', 'omoda-sitio'),
        hecho('Potencia combinada', '275 CV', 'omoda-sitio'),
      ]),
      seccion('ev', 'Autonomía', [
        hecho('Autonomía combinada', '+1.200 km', 'omoda-sitio'),
        hecho('Autonomía eléctrica', '60 km', 'omoda-sitio'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Baúl', '590 L', 'omoda-sitio'),
      ]),
    ],
    conflictos: ['El botón de ficha del OMODA 7 en la home abre el PDF del OMODA 5. No se usan esas medidas.'],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion:
        'SUV híbrido enchufable: 275 CV combinados, 60 km eléctricos y baúl de 590 litros.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: 'Sin confirmar',
      categoria: 'SUV',
      precio: '',
      especificaciones: {
        motor: 'Híbrido enchufable',
        potencia: '275 CV combinados',
        traccion: PEND,
        capacidad_tanque: PEND,
        peso: PEND,
      },
      caracteristicas: [
        'Híbrido enchufable de 275 CV combinados',
        '60 km de autonomía eléctrica y más de 1.200 km combinados',
        'Baúl de 590 litros',
      ],
      anioNota: anio,
    }),
  }),
];
