import { CONSULTA_FECHA_MARCAS } from '@/lib/technical/types';
import { SIN_TANQUE, anioDe, basePublic, ficha, fuente, hecho, seccion } from './helpers';

const C = CONSULTA_FECHA_MARCAS;
const anio = anioDe('especificaciones oficiales de Arcfox Argentina consultadas el 21/12/2026');

function web(id: string, titulo: string, url: string, nota: string) {
  return fuente(id, titulo, url, 'primaria', '21/12/2026', nota, C);
}

const t1 = web('arcfox-t1-web', 'Arcfox Argentina — especificaciones T1', 'https://arcfox.com.ar/especificaciones-tecnicas-arcfox-t1/', 'T1 MAX: 4.337 × 1.860 × 1.572 mm, 70 kW / 95 CV y hasta 375 km NEDC.');
const s5 = web('arcfox-s5-web', 'Arcfox Argentina — especificaciones S5', 'https://arcfox.com.ar/especificaciones-tecnicas-arcfox-s5/', 'S5 560 MAX: 4.820 × 1.930 × 1.480 mm, 185 kW / 250 CV y batería LFP de 65 kWh.');
const t5 = web('arcfox-t5-web', 'Arcfox Argentina — especificaciones T5', 'https://arcfox.com.ar/especificaciones-tecnicas-arcfox-t5/', 'T5 PRO: 4.690 × 1.936 × 1.650 mm, 185 kW / 250 CV y batería LFP de 65 kWh.');
const kaola = web('arcfox-kaola-web', 'Arcfox Argentina — especificaciones Kaola S', 'https://arcfox.com.ar/especificaciones-tecnicas-arcfox-kaola-s/', 'Kaola S 500 PRO: 4.500 × 1.870 × 1.655 mm, batería LFP de 58,8 kWh y 500 km CLTC.');

export const arcfoxSheets = [
  ficha({
    id: 'arcfox-t1-2026',
    cobertura: 'integrada',
    correspondencia: 'T1 MAX: 4.337 × 1.860 × 1.572 mm, 70 kW / 95 CV, 176 Nm y autonomía de hasta 375 km NEDC o 310 km WLTC.',
    fuentes: [t1],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Síncrono de imanes permanentes, 70 kW / 95 CV y 176 Nm', 'arcfox-t1-web'),
        hecho('Velocidad máxima', 'Al menos 140 km/h', 'arcfox-t1-web'),
      ]),
      seccion('ev', 'Batería y carga', [
        hecho('Batería', 'LFP', 'arcfox-t1-web'),
        hecho('Autonomía', 'Hasta 375 km NEDC y hasta 310 km WLTC', 'arcfox-t1-web'),
        hecho('Carga', 'DC del 30 % al 80 % en hasta 25 minutos. AC de 7 kW en hasta 8 horas', 'arcfox-t1-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.337 × 1.860 × 1.572 mm', 'arcfox-t1-web'),
        hecho('Distancia entre ejes', '2.770 mm', 'arcfox-t1-web'),
        hecho('Peso', '1.420 kg en vacío', 'arcfox-t1-web'),
        hecho('Neumáticos', '215/55 R18', 'arcfox-t1-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'Hatchback 100 % eléctrico de 95 CV, con batería LFP y hasta 375 km NEDC.',
      combustible: '100% Eléctrico',
      transmision: 'Una marcha',
      categoria: 'Hatchback eléctrico',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico, 70 kW / 95 CV',
        potencia: '95 CV y 176 Nm',
        traccion: '',
        capacidad_tanque: SIN_TANQUE,
        peso: '1.420 kg',
      },
      caracteristicas: ['Hasta 375 km NEDC', 'Batería LFP', 'Medidas de 4.337 × 1.860 × 1.572 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'arcfox-s5-2026',
    cobertura: 'integrada',
    correspondencia: 'S5 560 MAX: 4.820 × 1.930 × 1.480 mm, 2WD, 185 kW / 250 CV, 360 Nm y batería LFP de 65 kWh.',
    fuentes: [s5],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Imán permanente, 185 kW / 250 CV y 360 Nm', 'arcfox-s5-web'),
        hecho('Tracción', '2WD', 'arcfox-s5-web'),
      ]),
      seccion('ev', 'Batería y carga', [
        hecho('Batería', 'LFP de 65 kWh, plataforma de 400 V', 'arcfox-s5-web'),
        hecho('Autonomía', '560 km CLTC, 530 km NEDC y 420 km WLTC', 'arcfox-s5-web'),
        hecho('Carga', 'DC del 30 % al 80 % en hasta 30 minutos. AC de 7 kW en 11,5 horas', 'arcfox-s5-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.820 × 1.930 × 1.480 mm', 'arcfox-s5-web'),
        hecho('Distancia entre ejes', '2.900 mm', 'arcfox-s5-web'),
        hecho('Peso', '1.920 kg en vacío', 'arcfox-s5-web'),
        hecho('Neumáticos', '245/45 R19', 'arcfox-s5-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'Sedán 100 % eléctrico de 250 CV, batería LFP de 65 kWh y 530 km NEDC.',
      combustible: '100% Eléctrico',
      transmision: 'Eléctrica',
      categoria: 'Sedán eléctrico',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico, 185 kW / 250 CV',
        potencia: '250 CV y 360 Nm',
        traccion: '2WD',
        capacidad_tanque: SIN_TANQUE,
        peso: '1.920 kg',
      },
      caracteristicas: ['530 km NEDC', 'Batería LFP de 65 kWh', 'Medidas de 4.820 × 1.930 × 1.480 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'arcfox-t5-2026',
    cobertura: 'integrada',
    correspondencia: 'T5 PRO: 4.690 × 1.936 × 1.650 mm, 2WD, 185 kW / 250 CV, 360 Nm y batería LFP de 65 kWh.',
    fuentes: [t5],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Síncrono de imanes permanentes, 185 kW / 250 CV y 360 Nm', 'arcfox-t5-web'),
        hecho('Tracción', '2WD', 'arcfox-t5-web'),
      ]),
      seccion('ev', 'Batería y carga', [
        hecho('Batería', 'LFP de 65 kWh, plataforma de 400 V', 'arcfox-t5-web'),
        hecho('Autonomía', '520 km CLTC, 475 km NEDC y 405 km WLTC', 'arcfox-t5-web'),
        hecho('Carga', 'DC del 30 % al 80 % en hasta 30 minutos. AC de 7 kW en 11,5 horas', 'arcfox-t5-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.690 × 1.936 × 1.650 mm', 'arcfox-t5-web'),
        hecho('Distancia entre ejes', '2.845 mm', 'arcfox-t5-web'),
        hecho('Peso', '1.974 kg en orden de marcha', 'arcfox-t5-web'),
        hecho('Neumáticos', '235/50 R19', 'arcfox-t5-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'SUV 100 % eléctrico de 250 CV, batería LFP de 65 kWh y 475 km NEDC.',
      combustible: '100% Eléctrico',
      transmision: 'Eléctrica',
      categoria: 'SUV eléctrico',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico, 185 kW / 250 CV',
        potencia: '250 CV y 360 Nm',
        traccion: '2WD',
        capacidad_tanque: SIN_TANQUE,
        peso: '1.974 kg',
      },
      caracteristicas: ['475 km NEDC', 'Batería LFP de 65 kWh', 'Medidas de 4.690 × 1.936 × 1.650 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'arcfox-kaola-s-2026',
    cobertura: 'integrada',
    correspondencia: 'Kaola S 500 PRO: 4.500 × 1.870 × 1.655 mm, 5 plazas, FWD, potencia máxima 160, 240 Nm y batería LFP de 58,8 kWh.',
    fuentes: [kaola],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Imán permanente. Potencia máxima 160 y 240 Nm', 'arcfox-kaola-web'),
        hecho('Tracción', 'FWD', 'arcfox-kaola-web'),
        hecho('Velocidad máxima', '160 km/h', 'arcfox-kaola-web'),
      ]),
      seccion('ev', 'Batería y carga', [
        hecho('Batería', 'LFP de 58,8 kWh', 'arcfox-kaola-web'),
        hecho('Autonomía', '500 km CLTC, 470 km NEDC y 370 km WLTC', 'arcfox-kaola-web'),
        hecho('Carga', 'DC del 30 % al 80 % en 26 minutos. Carga AC de 6,6 kW', 'arcfox-kaola-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.500 × 1.870 × 1.655 mm', 'arcfox-kaola-web'),
        hecho('Distancia entre ejes', '2.820 mm', 'arcfox-kaola-web'),
        hecho('Plazas', '5', 'arcfox-kaola-web'),
        hecho('Peso', '1.830 kg en vacío', 'arcfox-kaola-web'),
        hecho('Neumáticos', '215/50 R17', 'arcfox-kaola-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'Monovolumen 100 % eléctrico de 5 plazas, batería LFP de 58,8 kWh y 470 km NEDC.',
      combustible: '100% Eléctrico',
      transmision: 'Eléctrica',
      categoria: 'Monovolumen eléctrico',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico de imán permanente',
        potencia: 'Potencia máxima 160 y 240 Nm',
        traccion: 'FWD',
        capacidad_tanque: SIN_TANQUE,
        peso: '1.830 kg',
      },
      caracteristicas: ['470 km NEDC', 'Batería LFP de 58,8 kWh', 'Medidas de 4.500 × 1.870 × 1.655 mm'],
      anioNota: anio,
    }),
  }),
];
