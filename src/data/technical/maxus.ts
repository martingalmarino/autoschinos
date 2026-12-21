import { CONSULTA_FECHA_MARCAS } from '@/lib/technical/types';
import { SIN_TANQUE, anioDe, basePublic, ficha, fuente, hecho, seccion } from './helpers';

const C = CONSULTA_FECHA_MARCAS;
const anio = anioDe('fichas oficiales de Maxus Argentina consultadas el 21/12/2026');

function pdf(id: string, titulo: string, url: string, nota: string) {
  return fuente(id, titulo, url, 'primaria', 'PDF oficial de Maxus Argentina', nota, C);
}

const t60max = pdf('maxus-t60-max-pdf', 'Ficha técnica Maxus T60 MAX', 'https://maxus.com.ar/documents/Maxus_FT_T60Max_OCT25.pdf', 'Elite y Luxury 4x4 AT8: SAIC D20 1.996 cc, 163 HP y 400 Nm, 5.365 × 1.990 × 1.809 mm.');
const t60cs = pdf('maxus-t60-cs-pdf', 'Ficha técnica Maxus T60 CS', 'https://maxus.com.ar/documents/Maxus_FT_T60_JUL27.pdf', 'Cabina simple, manual de 6 marchas, 163 HP y 400 Nm, 5.365 × 1.900 × 1.809 mm.');
const t60ma = pdf('maxus-t60-ma-pdf', 'Ficha técnica Maxus T60', 'https://maxus.com.ar/documents/t60ma_maxus_expoagro_mar25.pdf', '4x2 y 4x4 Confort MT6, 163 HP y 400 Nm, 5.365 × 1.900 × 1.809 mm.');
const eterron = pdf('maxus-eterron-pdf', 'Ficha técnica Maxus eTerron 9', 'https://maxus.com.ar/documents/Maxus_FT_eTerron9_OCT25.pdf', 'Flagship: 442 HP y 700 Nm, batería de 102,2 kWh y 430 km WLTP combinado.');
const ed5 = pdf('maxus-edeliver5-pdf', 'Ficha técnica Maxus eDeliver 5', 'https://maxus.com.ar/documents/Maxus_FT_eDeliver5_OCT25.pdf', 'L1H1 y L2H1, batería de 64 kWh, 120 kW y 240 Nm.');
const ed9 = pdf('maxus-edeliver9-pdf', 'Ficha técnica Maxus eDeliver 9', 'https://maxus.com.ar/documents/Maxus_FT_eDeliver9_OCT25.pdf', 'VAN N1 y Cab-Chass, batería LFP de 88,5 kWh y 315 km WLTP mixta.');
const d90 = pdf('maxus-d90-pdf', 'Ficha técnica Maxus D90', 'https://maxus.com.ar/documents/d90_maxus_expoagro_mar25.pdf', 'D90 Luxury: bi-turbo 2.0 + 48V, 218 HP y 500 Nm, 5.046 × 2.016 × 1.876 mm.');

export const maxusSheets = [
  ficha({
    id: 'maxus-t60-max-2026',
    cobertura: 'integrada',
    correspondencia: 'T60 MAX Elite y Luxury 4x4 AT8: SAIC D20 turbo diésel de 1.996 cc, 163 HP y 400 Nm, ZF de 8 marchas.',
    fuentes: [t60max],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'SAIC D20 turbo diésel, 1.996 cc, 163 HP y 400 Nm, Euro 6C', 'maxus-t60-max-pdf'),
      ]),
      seccion('transmision', 'Transmisión', [
        hecho('Caja', 'ZF automática de 8 velocidades', 'maxus-t60-max-pdf'),
        hecho('Tracción', '4x4', 'maxus-t60-max-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '5.365 × 1.990 × 1.809 mm', 'maxus-t60-max-pdf'),
        hecho('Distancia entre ejes', '3.155 mm', 'maxus-t60-max-pdf'),
        hecho('Carga', '1.020 kg', 'maxus-t60-max-pdf'),
        hecho('Peso bruto', '3.050 kg', 'maxus-t60-max-pdf'),
      ]),
      seccion('garantia', 'Garantía', [hecho('Vehículo', '5 años o 150.000 km', 'maxus-t60-max-pdf')]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'Pick-up diésel 4x4 de 163 HP y 400 Nm, con caja automática ZF de 8 marchas.',
      combustible: 'Diésel',
      transmision: 'Automática 8 velocidades',
      categoria: 'Pick-up mediana',
      precio: '',
      especificaciones: { motor: '2.0 turbo diésel SAIC D20', potencia: '163 HP y 400 Nm', traccion: '4x4', capacidad_tanque: '', peso: '' },
      caracteristicas: ['163 HP y 400 Nm', 'Caja ZF de 8 marchas', 'Medidas de 5.365 × 1.990 × 1.809 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'maxus-t60-cs-2026',
    cobertura: 'integrada',
    correspondencia: 'T60 CS: cabina simple, manual de 6 marchas, SAIC D20 de 163 HP y 400 Nm, 5.365 × 1.900 × 1.809 mm.',
    fuentes: [t60cs],
    secciones: [
      seccion('motor', 'Motor', [hecho('Motor', 'SAIC D20 turbo diésel, 1.996 cc, 163 HP y 400 Nm, Euro 6C', 'maxus-t60-cs-pdf')]),
      seccion('transmision', 'Transmisión', [
        hecho('Caja', 'Mecánica de 6 velocidades', 'maxus-t60-cs-pdf'),
        hecho('Tracción', '4x4 Confort, 4x2 Confort, 4x4 y 4x4 Minera', 'maxus-t60-cs-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '5.365 × 1.900 × 1.809 mm', 'maxus-t60-cs-pdf'),
        hecho('Distancia entre ejes', '3.155 mm', 'maxus-t60-cs-pdf'),
        hecho('Carga', '1.050 kg o 1.110 kg, según versión', 'maxus-t60-cs-pdf'),
      ]),
      seccion('garantia', 'Garantía', [hecho('Vehículo', '5 años o 150.000 km', 'maxus-t60-cs-pdf')]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'Pick-up diésel de cabina simple, 163 HP y 400 Nm, con caja manual de 6 marchas.',
      combustible: 'Diésel',
      transmision: 'Manual 6 velocidades',
      categoria: 'Pick-up mediana',
      precio: '',
      especificaciones: { motor: '2.0 turbo diésel SAIC D20', potencia: '163 HP y 400 Nm', traccion: '4x2 o 4x4', capacidad_tanque: '', peso: '' },
      caracteristicas: ['163 HP y 400 Nm', 'Cabina simple', 'Medidas de 5.365 × 1.900 × 1.809 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'maxus-t60-ma-2026',
    cobertura: 'integrada',
    correspondencia: 'T60 4x2 y 4x4 Confort MT6: SAIC D20 de 163 HP y 400 Nm, 5.365 × 1.900 × 1.809 mm.',
    fuentes: [t60ma],
    secciones: [
      seccion('motor', 'Motor', [hecho('Motor', 'SAIC D20 turbo diésel, 1.996 cc, 163 HP y 400 Nm, Euro 6C', 'maxus-t60-ma-pdf')]),
      seccion('transmision', 'Transmisión', [
        hecho('Caja', 'Mecánica de 6 velocidades', 'maxus-t60-ma-pdf'),
        hecho('Tracción', '4x2 o 4x4', 'maxus-t60-ma-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '5.365 × 1.900 × 1.809 mm', 'maxus-t60-ma-pdf'),
        hecho('Distancia entre ejes', '3.155 mm', 'maxus-t60-ma-pdf'),
        hecho('Carga', '1.110 kg en 4x2 y 1.050 kg en 4x4', 'maxus-t60-ma-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'Pick-up diésel de 163 HP y 400 Nm, con caja manual de 6 marchas y tracción 4x2 o 4x4.',
      combustible: 'Diésel',
      transmision: 'Manual 6 velocidades',
      categoria: 'Pick-up mediana',
      precio: '',
      especificaciones: { motor: '2.0 turbo diésel SAIC D20', potencia: '163 HP y 400 Nm', traccion: '4x2 o 4x4', capacidad_tanque: '', peso: '' },
      caracteristicas: ['163 HP y 400 Nm', 'Caja manual de 6 marchas', 'Medidas de 5.365 × 1.900 × 1.809 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'maxus-eterron-9-2026',
    cobertura: 'integrada',
    correspondencia: 'eTerron 9 Flagship: motores de 250 kW y 150 kW, 442 HP y 700 Nm, batería de 102,2 kWh y 430 km WLTP combinado.',
    fuentes: [eterron],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Motores eléctricos de 250 kW y 150 kW, 442 HP y 700 Nm', 'maxus-eterron-pdf'),
        hecho('Tracción', '4WD', 'maxus-eterron-pdf'),
      ]),
      seccion('ev', 'Batería y autonomía', [
        hecho('Batería', '102,2 kWh, conector CCS2', 'maxus-eterron-pdf'),
        hecho('Autonomía', '430 km WLTP combinado y 566 km WLTP urbano', 'maxus-eterron-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '5.500 × 1.997 × 1.874 mm', 'maxus-eterron-pdf'),
        hecho('Distancia entre ejes', '3.300 mm', 'maxus-eterron-pdf'),
        hecho('Carga', '620 kg', 'maxus-eterron-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '5 años o 150.000 km', 'maxus-eterron-pdf'),
        hecho('Batería', '8 años o 150.000 km', 'maxus-eterron-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'Pick-up 100 % eléctrica de 442 HP y 700 Nm, batería de 102,2 kWh y 430 km WLTP combinado.',
      combustible: '100% Eléctrico',
      transmision: 'Automática',
      categoria: 'Pick-up mediana eléctrica',
      precio: '',
      especificaciones: { motor: 'Eléctrico, 250 kW + 150 kW', potencia: '442 HP y 700 Nm', traccion: '4WD', capacidad_tanque: SIN_TANQUE, peso: '' },
      caracteristicas: ['430 km WLTP combinado', 'Batería de 102,2 kWh', 'Medidas de 5.500 × 1.997 × 1.874 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'maxus-edeliver-5-2026',
    cobertura: 'integrada',
    correspondencia: 'eDeliver 5: Panel Van L1H1 y L2H1, batería de 64 kWh, 120 kW y 240 Nm, tracción delantera.',
    fuentes: [ed5],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Eléctrico, 120 kW y 240 Nm, tracción delantera', 'maxus-edeliver5-pdf'),
      ]),
      seccion('ev', 'Batería y autonomía', [
        hecho('Batería', '64 kWh', 'maxus-edeliver5-pdf'),
        hecho('Autonomía', '335 km WLTP mixta en L1H1 y 321 km WLTP mixta en L2H1', 'maxus-edeliver5-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.800 × 1.874 × 1.960 mm en L1H1. L2H1 mide 5.250 × 1.874 × 1.960 mm', 'maxus-edeliver5-pdf'),
        hecho('Distancia entre ejes', '3.100 mm en L1H1 y 3.450 mm en L2H1', 'maxus-edeliver5-pdf'),
        hecho('Volumen', '6,6 m³ en L1H1 y 7,5 m³ en L2H1', 'maxus-edeliver5-pdf'),
        hecho('Plazas', '3', 'maxus-edeliver5-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '5 años o 150.000 km', 'maxus-edeliver5-pdf'),
        hecho('Batería', '8 años o 150.000 km', 'maxus-edeliver5-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'Furgón 100 % eléctrico de 120 kW y 240 Nm, batería de 64 kWh y hasta 335 km WLTP.',
      combustible: '100% Eléctrico',
      transmision: 'Eléctrica',
      categoria: 'Furgón eléctrico',
      precio: '',
      especificaciones: { motor: 'Eléctrico, 120 kW', potencia: '120 kW y 240 Nm', traccion: 'Delantera', capacidad_tanque: SIN_TANQUE, peso: '' },
      caracteristicas: ['335 km WLTP mixta en L1H1', 'Batería de 64 kWh', 'Volumen de 6,6 m³ o 7,5 m³'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'maxus-edeliver-9-2026',
    cobertura: 'integrada',
    correspondencia: 'eDeliver 9: VAN N1 L2H2 y L3H2, y Cab-Chass L3. Batería LFP CATL de 88,5 kWh y 315 km WLTP mixta.',
    fuentes: [ed9],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Síncrono de imán permanente, 94 HP nominales y 201 HP máximos, 160 Nm y 310 Nm', 'maxus-edeliver9-pdf'),
      ]),
      seccion('ev', 'Batería y autonomía', [
        hecho('Batería', 'LFP CATL de 88,5 kWh', 'maxus-edeliver9-pdf'),
        hecho('Autonomía', '315 km WLTP mixta', 'maxus-edeliver9-pdf'),
        hecho('Garantía de batería', '8 años o 160.000 km', 'maxus-edeliver9-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '5.546 × 2.062 × 2.525 mm en L2H2. L3H2 mide 5.940 × 2.062 × 2.525 mm', 'maxus-edeliver9-pdf'),
        hecho('Cab-Chass', '6.200 × 2.052 × 2.290 mm', 'maxus-edeliver9-pdf'),
        hecho('Carga', '1.200 kg en L2H2, 860 kg en L3H2 y 1.420 kg en Cab-Chass', 'maxus-edeliver9-pdf'),
        hecho('Plazas', '3', 'maxus-edeliver9-pdf'),
      ]),
      seccion('garantia', 'Garantía', [hecho('Vehículo', '5 años o 150.000 km', 'maxus-edeliver9-pdf')]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'Furgón 100 % eléctrico, batería LFP de 88,5 kWh y 315 km WLTP mixta.',
      combustible: '100% Eléctrico',
      transmision: 'Eléctrica',
      categoria: 'Furgón eléctrico',
      precio: '',
      especificaciones: { motor: 'Eléctrico PMSM', potencia: '201 HP y 310 Nm', traccion: '', capacidad_tanque: SIN_TANQUE, peso: '' },
      caracteristicas: ['315 km WLTP mixta', 'Batería LFP de 88,5 kWh', 'Versiones van y cabina con chasis'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'maxus-d90-2026',
    cobertura: 'integrada',
    correspondencia: 'D90 Luxury: 5.046 × 2.016 × 1.876 mm, 7 asientos, bi-turbo 2.0 + 48V, 218 HP y 500 Nm, 8AT y Super 4WD.',
    fuentes: [d90],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Bi-turbo 2.0 diésel + 48V, 218 HP y 500 Nm, Euro 6C', 'maxus-d90-pdf'),
      ]),
      seccion('transmision', 'Transmisión', [
        hecho('Caja', 'Automática de 8 marchas', 'maxus-d90-pdf'),
        hecho('Tracción', 'Super 4WD', 'maxus-d90-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '5.046 × 2.016 × 1.876 mm', 'maxus-d90-pdf'),
        hecho('Distancia entre ejes', '2.950 mm', 'maxus-d90-pdf'),
        hecho('Plazas', '7', 'maxus-d90-pdf'),
        hecho('Neumáticos', '265/50 R20', 'maxus-d90-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'SUV diésel mild hybrid de 7 asientos, 218 HP y 500 Nm, con caja automática de 8 marchas.',
      combustible: 'Mild hybrid (MHEV)',
      transmision: 'Automática 8 velocidades',
      categoria: 'SUV',
      precio: '',
      especificaciones: { motor: '2.0 bi-turbo diésel + 48V', potencia: '218 HP y 500 Nm', traccion: 'Super 4WD', capacidad_tanque: '', peso: '' },
      caracteristicas: ['218 HP y 500 Nm', '7 asientos', 'Medidas de 5.046 × 2.016 × 1.876 mm'],
      anioNota: anio,
    }),
  }),
];
