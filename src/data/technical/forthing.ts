import { CONSULTA_FECHA_MARCAS } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, seccion } from './helpers';

const C = CONSULTA_FECHA_MARCAS;
const anio = anioDe('fichas oficiales de Forthing Argentina consultadas el 21/12/2026');
const sinPrecio = '';

const t5EvoPdf = fuente(
  'forthing-t5-evo-pdf',
  'Ficha técnica Forthing T5 EVO',
  'https://forthing.com.ar/wp-content/uploads/2025/10/Ficha-Tecnica-T5-EVO.pdf',
  'primaria',
  'PDF oficial enlazado desde Forthing Argentina',
  'Mitsubishi 4A95TD 1.500 turbo, 197 HP y 285 Nm, tanque de 55 L, 4.565 × 1.860 × 1.690 mm y caja DCT de 7 marchas Magna.',
  C
);
const t5EvoWeb = fuente(
  'forthing-t5-evo-web',
  'Forthing Argentina — T5 EVO',
  'https://forthing.com.ar/modelos/t5-evo/',
  'primaria',
  '21/12/2026',
  'La página publica 197 CV de potencia.',
  C
);
const t5HevPdf = fuente(
  'forthing-t5-hev-pdf',
  'Ficha técnica Forthing T5 HEV',
  'https://forthing.com.ar/wp-content/uploads/2025/10/Ficha-tecnica-T5-HEV.pdf',
  'primaria',
  'PDF oficial enlazado desde Forthing Argentina',
  '4.565 × 1.860 × 1.680 mm, nafta 1.493 turbo de 125 kW / 172 CV, combinada 188 kW / 255 CV, batería ternaria de 2,0 kWh y hasta 850 km WLTP.',
  C
);
const t5HevWeb = fuente(
  'forthing-t5-hev-web',
  'Forthing Argentina — T5 HEV',
  'https://forthing.com.ar/modelos/t5-hev/',
  'primaria',
  '21/12/2026',
  'La página publica 255 CV.',
  C
);
const t5MtPdf = fuente(
  'forthing-t5-mt-pdf',
  'Ficha técnica Forthing T5 MT',
  'https://forthing.com.ar/wp-content/uploads/2025/10/ficha-tecnica-t5mt.pdf',
  'primaria',
  'PDF oficial, edición Argentina 12-25',
  'DFLZM 4C16NR 1.646 L, 90 kW / 120 CV y 155 Nm, caja manual de 5 marchas, tanque de 45 L y 4.460 × 1.812 × 1.750 mm.',
  C
);
const t5MtWeb = fuente(
  'forthing-t5-mt-web',
  'Forthing Argentina — T5 MT',
  'https://forthing.com.ar/modelos/t5-mt/',
  'primaria',
  '21/12/2026',
  'La página publica motor 1.6 de 120 CV y 155 Nm.',
  C
);
const fridayPdf = fuente(
  'forthing-friday-pdf',
  'Ficha técnica Forthing Friday REEV',
  'https://forthing.com.ar/wp-content/uploads/2026/09/FICHA-TECNICA-FRIDAY-REEV.pdf',
  'primaria',
  'PDF oficial, edición 07-26',
  'Versión Luxury: 4.600 × 1.860 × 1.680 mm, motor eléctrico de 163 CV y 240 Nm, batería LFP de 31,94 kWh, autonomía eléctrica de al menos 200 km NEDC y combinada de hasta 1.050 km.',
  C
);
const fridayWeb = fuente(
  'forthing-friday-web',
  'Forthing Argentina — Friday',
  'https://forthing.com.ar/friday/',
  'primaria',
  '21/12/2026',
  'La página nombra Friday REEV y publica 163 CV de potencia.',
  C
);
const s7Pdf = fuente(
  'forthing-s7-pdf',
  'Ficha técnica Forthing S7 REEV',
  'https://forthing.com.ar/wp-content/uploads/2026/10/Ficha-Tecnica-S7-Reev.pdf',
  'primaria',
  'PDF oficial, edición Argentina 10-26',
  '4.935 × 1.915 × 1.495 mm, motor eléctrico de 209 CV y 310 Nm, batería LFP de 28,4 kWh y hasta 1.250 km WLTP combinados.',
  C
);
const s7Web = fuente(
  'forthing-s7-web',
  'Forthing Argentina — S7 REEV',
  'https://forthing.com.ar/s7reev/',
  'primaria',
  '21/12/2026',
  'La página publica 209 CV y una autonomía de 1.250 km.',
  C
);

export const forthingSheets = [
  ficha({
    id: 'forthing-t5-evo-2026',
    cobertura: 'integrada',
    correspondencia:
      'Ficha oficial T5 EVO: Mitsubishi 4A95TD 1.500 turbo, 197 HP y 285 Nm, DCT de 7 marchas, tanque de 55 L y 4.565 × 1.860 × 1.690 mm.',
    fuentes: [t5EvoPdf, t5EvoWeb],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Mitsubishi 4A95TD, 1.500 cm³ turbo, nafta', 'forthing-t5-evo-pdf'),
        hecho('Potencia', '197 HP', 'forthing-t5-evo-pdf'),
        hecho('Torque', '285 Nm', 'forthing-t5-evo-pdf'),
        hecho('Tanque', '55 L', 'forthing-t5-evo-pdf'),
      ]),
      seccion('transmision', 'Transmisión', [
        hecho('Caja', 'DCT de 7 marchas, marca Magna', 'forthing-t5-evo-pdf'),
        hecho('Tracción', 'Delantera', 'forthing-t5-evo-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.565 × 1.860 × 1.690 mm', 'forthing-t5-evo-pdf'),
        hecho('Distancia entre ejes', '2.715 mm', 'forthing-t5-evo-pdf'),
        hecho('Neumáticos', '235/55 R19', 'forthing-t5-evo-pdf'),
        hecho('Plazas', '5', 'forthing-t5-evo-pdf'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags', '8', 'forthing-t5-evo-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'SUV naftero 1.5 turbo de 197 HP y 285 Nm, con caja DCT de 7 marchas.',
      combustible: 'Nafta',
      transmision: 'DCT 7 velocidades',
      categoria: 'SUV compacto',
      precio: sinPrecio,
      especificaciones: {
        motor: '1.5 turbo Mitsubishi 4A95TD',
        potencia: '197 HP y 285 Nm',
        traccion: 'Delantera',
        capacidad_tanque: '55 L',
        peso: '',
      },
      caracteristicas: [
        '197 HP y 285 Nm',
        'Caja DCT de 7 marchas Magna',
        'Medidas de 4.565 × 1.860 × 1.690 mm',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'forthing-t5-hev-2026',
    cobertura: 'integrada',
    correspondencia:
      'Ficha oficial T5 HEV: 4.565 × 1.860 × 1.680 mm, nafta 1.493 turbo de 172 CV, combinada 255 CV, batería ternaria de 2,0 kWh y hasta 850 km WLTP.',
    fuentes: [t5HevPdf, t5HevWeb],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Nafta', 'DFLZM 4E15T, 1.493 cm³ turbo, 125 kW / 172 CV y 280 Nm, tanque de 55 L', 'forthing-t5-hev-pdf'),
        hecho('Eléctrico', '130 kW / 177 CV y 300 Nm', 'forthing-t5-hev-pdf'),
        hecho('Combinado', '188 kW / 255 CV', 'forthing-t5-hev-pdf'),
        hecho('Batería', 'Ternaria de litio, 2,0 kWh y 349 V', 'forthing-t5-hev-pdf'),
        hecho('Autonomía', 'Hasta 850 km WLTP', 'forthing-t5-hev-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Tracción', 'Delantera', 'forthing-t5-hev-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.565 × 1.860 × 1.680 mm', 'forthing-t5-hev-pdf'),
        hecho('Distancia entre ejes', '2.715 mm', 'forthing-t5-hev-pdf'),
        hecho('Plazas', '5', 'forthing-t5-hev-pdf'),
        hecho('Neumáticos', '235/55 R19', 'forthing-t5-hev-pdf'),
        hecho('Baúl', '480 L, ampliable a 1.480 L', 'forthing-t5-hev-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'SUV híbrido de 255 CV combinados, batería ternaria de 2,0 kWh y hasta 850 km WLTP.',
      combustible: 'Híbrido (HEV)',
      transmision: 'Híbrida',
      categoria: 'SUV compacto',
      precio: sinPrecio,
      especificaciones: {
        motor: '1.5 turbo híbrido',
        potencia: '255 CV combinados',
        traccion: 'Delantera',
        capacidad_tanque: '55 L',
        peso: '',
      },
      caracteristicas: [
        '255 CV combinados',
        'Batería ternaria de 2,0 kWh',
        'Hasta 850 km WLTP',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'forthing-t5-mt-2026',
    cobertura: 'integrada',
    correspondencia:
      'Ficha oficial T5 MT: DFLZM 4C16NR 1.646 L, 90 kW / 120 CV y 155 Nm, manual de 5 marchas, tanque de 45 L y 4.460 × 1.812 × 1.750 mm.',
    fuentes: [t5MtPdf, t5MtWeb],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'DFLZM 4C16NR, 1.646 L, aspiración natural, nafta', 'forthing-t5-mt-pdf'),
        hecho('Potencia', '90 kW / 120 CV', 'forthing-t5-mt-pdf'),
        hecho('Torque', '155 Nm', 'forthing-t5-mt-pdf'),
        hecho('Tanque', '45 L', 'forthing-t5-mt-pdf'),
      ]),
      seccion('transmision', 'Transmisión', [
        hecho('Caja', 'Manual de 5 marchas', 'forthing-t5-mt-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.460 × 1.812 × 1.750 mm', 'forthing-t5-mt-pdf'),
        hecho('Distancia entre ejes', '2.720 mm', 'forthing-t5-mt-pdf'),
        hecho('Plazas', '5', 'forthing-t5-mt-pdf'),
        hecho('Neumáticos', '215/65 R16', 'forthing-t5-mt-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'SUV naftero 1.6 de 120 CV y 155 Nm, con caja manual de 5 marchas.',
      combustible: 'Nafta',
      transmision: 'Manual 5 velocidades',
      categoria: 'SUV compacto',
      precio: sinPrecio,
      especificaciones: {
        motor: '1.6 DFLZM 4C16NR',
        potencia: '120 CV y 155 Nm',
        traccion: '',
        capacidad_tanque: '45 L',
        peso: '',
      },
      caracteristicas: [
        '120 CV y 155 Nm',
        'Caja manual de 5 marchas',
        'Medidas de 4.460 × 1.812 × 1.750 mm',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'forthing-friday-2026',
    cobertura: 'integrada',
    correspondencia:
      'Ficha oficial Friday REEV, versión Luxury: 4.600 × 1.860 × 1.680 mm, eléctrico de 163 CV y 240 Nm, batería LFP de 31,94 kWh y al menos 200 km NEDC.',
    fuentes: [fridayPdf, fridayWeb],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Nafta', 'DFLZM 4F15N, 1,498 L, 101 CV y 130 Nm, tanque de 43 L', 'forthing-friday-pdf'),
        hecho('Eléctrico', '163 CV y 240 Nm', 'forthing-friday-pdf'),
      ]),
      seccion('ev', 'Batería y autonomía', [
        hecho('Batería', 'LFP de 31,94 kWh', 'forthing-friday-pdf'),
        hecho('Autonomía', 'Al menos 200 km NEDC en modo eléctrico y hasta 1.050 km combinados', 'forthing-friday-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.600 × 1.860 × 1.680 mm', 'forthing-friday-pdf'),
        hecho('Distancia entre ejes', '2.715 mm', 'forthing-friday-pdf'),
        hecho('Peso', '1.820 kg en vacío', 'forthing-friday-pdf'),
        hecho('Baúl', '480 L', 'forthing-friday-pdf'),
        hecho('Plazas', '5', 'forthing-friday-pdf'),
        hecho('Neumáticos', '235/55 R19', 'forthing-friday-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'SUV de autonomía extendida, con 163 CV eléctricos, batería LFP de 31,94 kWh y al menos 200 km NEDC.',
      combustible: 'Híbrido enchufable (REEV)',
      transmision: 'Propulsión eléctrica',
      categoria: 'SUV compacto',
      precio: sinPrecio,
      especificaciones: {
        motor: 'Eléctrico de 163 CV, con generador 1.5',
        potencia: '163 CV y 240 Nm',
        traccion: '',
        capacidad_tanque: '43 L',
        peso: '1.820 kg',
      },
      caracteristicas: [
        'Batería LFP de 31,94 kWh',
        'Al menos 200 km NEDC en modo eléctrico',
        'Hasta 1.050 km combinados',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'forthing-s7-reev-2026',
    cobertura: 'integrada',
    correspondencia:
      'Ficha oficial S7 REEV: 4.935 × 1.915 × 1.495 mm, eléctrico de 209 CV y 310 Nm, batería LFP de 28,4 kWh y hasta 1.250 km WLTP.',
    fuentes: [s7Pdf, s7Web],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Nafta', '1.5 atmosférico, 101 CV y 132 Nm, tanque de 45 L', 'forthing-s7-pdf'),
        hecho('Eléctrico', '209 CV / 154 kW y 310 Nm, tracción trasera', 'forthing-s7-pdf'),
      ]),
      seccion('ev', 'Batería y autonomía', [
        hecho('Batería', 'LFP de 28,4 kWh', 'forthing-s7-pdf'),
        hecho('Autonomía', 'Hasta 1.250 km WLTP combinados', 'forthing-s7-pdf'),
        hecho('Carga', 'AC 6,6 kW y DC 120 kW, del 30 % al 80 % en unos 30 minutos', 'forthing-s7-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.935 × 1.915 × 1.495 mm', 'forthing-s7-pdf'),
        hecho('Distancia entre ejes', '2.915 mm', 'forthing-s7-pdf'),
        hecho('Baúl', '541 L, ampliable a 1.303 L', 'forthing-s7-pdf'),
        hecho('Plazas', '5', 'forthing-s7-pdf'),
        hecho('Neumáticos', '235/45 R19', 'forthing-s7-pdf'),
      ]),
      seccion('prestaciones', 'Prestaciones', [
        hecho('0-100 km/h', '7,2 s', 'forthing-s7-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'Sedán de autonomía extendida, con 209 CV, batería LFP de 28,4 kWh y hasta 1.250 km WLTP.',
      combustible: 'Híbrido enchufable (REEV)',
      transmision: 'Reductora de una marcha',
      categoria: 'Sedán',
      precio: sinPrecio,
      especificaciones: {
        motor: 'Eléctrico de 209 CV, con generador 1.5',
        potencia: '209 CV y 310 Nm',
        traccion: 'Trasera',
        capacidad_tanque: '45 L',
        peso: '',
      },
      caracteristicas: [
        'Batería LFP de 28,4 kWh',
        'Hasta 1.250 km WLTP combinados',
        'Medidas de 4.935 × 1.915 × 1.495 mm',
      ],
      anioNota: anio,
    }),
  }),
];
