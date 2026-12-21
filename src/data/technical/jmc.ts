import { CONSULTA_FECHA_MARCAS } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, seccion } from './helpers';

const C = CONSULTA_FECHA_MARCAS;
const anio = anioDe('páginas oficiales de JMC Argentina consultadas el 21/12/2026');

function web(id: string, titulo: string, url: string, nota: string) {
  return fuente(id, titulo, url, 'primaria', '21/12/2026', nota, C);
}

const ga = web('jmc-grand-avenue-web', 'JMC Argentina — Grand Avenue GL/SLX', 'https://jmcargentina.com.ar/index.php/vehiculos/jmc-grand-avenue-gl-slx', '5,4 m de largo, nafta 2.3 de 241 HP y diésel 2.3 de 175 HP.');
const pro = web('jmc-grand-avenue-pro-web', 'JMC Argentina — Grand Avenue Pro', 'https://jmcargentina.com.ar/index.php/vehiculos/jmc-grand-avenue-pro', '5,5 m de largo, nafta GTDI 2.3 de 254 HP y 450 Nm, caja ZF de 8 marchas.');
const n900 = web('jmc-n900-web', 'JMC Argentina — N900', 'https://jmcargentina.com.ar/index.php/vehiculos/jmc-n900', 'Camión liviano diésel de 107 HP y 260 Nm, 4.650 × 1.695 × 1.998 mm.');

export const jmcSheets = [
  ficha({
    id: 'jmc-grand-avenue-gl-slx-2026',
    cobertura: 'integrada',
    correspondencia: 'Grand Avenue GL/SLX: 5,4 m de largo, 1,9 m de ancho, 1,8 m de alto y 3,2 m entre ejes. Nafta 2.3 de 241 HP o diésel 2.3 de 175 HP.',
    fuentes: [ga],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Nafta', 'FEU 2.3 GTDI, 241 HP y 400 Nm, 0 a 100 km/h en 8,8 s', 'jmc-grand-avenue-web'),
        hecho('Diésel', 'PUMA 2.3, 175 HP y 450 Nm, consumo de 7,8 L/100 km', 'jmc-grand-avenue-web'),
      ]),
      seccion('transmision', 'Transmisión', [
        hecho('Automática', 'ZF de 8 velocidades y 4WD BorgWarner, con modos Auto, 4H y 4L', 'jmc-grand-avenue-web'),
        hecho('Manual', '6 velocidades, en versiones 4x2 y 4x4', 'jmc-grand-avenue-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '5,4 m de largo, 1,9 m de ancho y 1,8 m de alto', 'jmc-grand-avenue-web'),
        hecho('Distancia entre ejes', '3,2 m', 'jmc-grand-avenue-web'),
        hecho('Caja', '1.367 L', 'jmc-grand-avenue-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'Pick-up de 5,4 m, con nafta 2.3 de 241 HP o diésel 2.3 de 175 HP.',
      combustible: 'Nafta / Diésel',
      transmision: 'Automática 8 velocidades o manual 6 velocidades',
      categoria: 'Pick-up mediana',
      precio: '',
      especificaciones: {
        motor: '2.3 nafta o 2.3 diésel',
        potencia: '241 HP y 400 Nm nafta; 175 HP y 450 Nm diésel',
        traccion: '4x2 o 4x4',
        capacidad_tanque: '',
        peso: '',
      },
      caracteristicas: ['5,4 m de largo', 'Caja de 1.367 L', 'Caja ZF de 8 marchas o manual de 6'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jmc-grand-avenue-pro-2026',
    cobertura: 'integrada',
    correspondencia: 'Grand Avenue Pro: 5,5 m de largo, 2,1 m de ancho y 1,9 m de alto. Nafta GTDI 2.3 de 254 HP y 450 Nm, caja ZF de 8 marchas.',
    fuentes: [pro],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Nafta GTDI 2.3 L, 254 HP y 450 Nm', 'jmc-grand-avenue-pro-web'),
      ]),
      seccion('transmision', 'Transmisión', [
        hecho('Caja', 'ZF automática de 8 velocidades', 'jmc-grand-avenue-pro-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '5,5 m de largo, 2,1 m de ancho y 1,9 m de alto', 'jmc-grand-avenue-pro-web'),
        hecho('Caja', '1,35 m³', 'jmc-grand-avenue-pro-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'Pick-up naftera de 5,5 m, motor 2.3 de 254 HP y 450 Nm, con caja ZF de 8 marchas.',
      combustible: 'Nafta',
      transmision: 'Automática 8 velocidades',
      categoria: 'Pick-up mediana',
      precio: '',
      especificaciones: {
        motor: '2.3 GTDI nafta',
        potencia: '254 HP y 450 Nm',
        traccion: '',
        capacidad_tanque: '',
        peso: '',
      },
      caracteristicas: ['254 HP y 450 Nm', 'Caja ZF de 8 marchas', '5,5 m de largo'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jmc-n900-2026',
    cobertura: 'integrada',
    correspondencia: 'N900: diésel common rail de 2.771 cc, 107 HP y 260 Nm, manual de 5 marchas, 2WD y 4.650 × 1.695 × 1.998 mm.',
    fuentes: [n900],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'JMC common rail turbo diésel intercooler, 2.771 cc, Euro V, 4 cilindros', 'jmc-n900-web'),
        hecho('Potencia', '107 HP a 3.400 rpm', 'jmc-n900-web'),
        hecho('Torque', '260 Nm a 2.000 rpm', 'jmc-n900-web'),
      ]),
      seccion('transmision', 'Transmisión', [
        hecho('Caja', 'Mecánica de 5 velocidades, modelo MSB-5M', 'jmc-n900-web'),
        hecho('Tracción', '2WD', 'jmc-n900-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.650 × 1.695 × 1.998 mm', 'jmc-n900-web'),
        hecho('Distancia entre ejes', '2.490 mm', 'jmc-n900-web'),
        hecho('Plazas', '3', 'jmc-n900-web'),
        hecho('Peso bruto', '4.800 kg', 'jmc-n900-web'),
        hecho('Caja', '3.170 × 1.880 × 460 mm', 'jmc-n900-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'Camión liviano diésel de 107 HP y 260 Nm, caja manual de 5 marchas y tracción 2WD.',
      combustible: 'Diésel',
      transmision: 'Manual 5 velocidades',
      categoria: 'Camión liviano',
      precio: '',
      especificaciones: {
        motor: '2.771 cc turbo diésel',
        potencia: '107 HP y 260 Nm',
        traccion: '2WD',
        capacidad_tanque: '',
        peso: '',
      },
      caracteristicas: ['107 HP y 260 Nm', 'Peso bruto de 4.800 kg', 'Medidas de 4.650 × 1.695 × 1.998 mm'],
      anioNota: anio,
    }),
  }),
];
