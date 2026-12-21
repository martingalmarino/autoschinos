import { CONSULTA_FECHA_MARCAS } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, seccion } from './helpers';

const C = CONSULTA_FECHA_MARCAS;
const anio = anioDe('datos oficiales de Shineray Argentina consultados el 21/12/2026');

const datos = fuente(
  'shineray-datos',
  'Shineray Argentina — datos de modelos',
  'https://shineray.com.ar/js/models.js',
  'primaria',
  '21/12/2026',
  'Archivo oficial que alimenta las fichas de T30, T50, T52, T50 Box, M7 Furgón y M7 Van.',
  C
);
const garantia = fuente(
  'shineray-garantia',
  'Shineray Argentina',
  'https://shineray.com.ar/',
  'primaria',
  '21/12/2026',
  'Garantía de 3 años o 60.000 km. Representación de Ralitor S.A.',
  C
);

function utilitario(
  id: string,
  correspondencia: string,
  hechosMotor: ReturnType<typeof hecho>[],
  hechosCarga: ReturnType<typeof hecho>[],
  pub: {
    descripcion: string;
    categoria: string;
    motor: string;
    potencia: string;
    transmision: string;
    caracteristicas: string[];
  }
) {
  return ficha({
    id,
    cobertura: 'integrada',
    correspondencia,
    fuentes: [datos, garantia],
    secciones: [
      seccion('motor', 'Motor', hechosMotor),
      seccion('carga', 'Carga y uso', hechosCarga),
      seccion('garantia', 'Garantía', [hecho('Vehículo', '3 años o 60.000 km', 'shineray-garantia')]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: pub.descripcion,
      combustible: 'Nafta',
      transmision: pub.transmision,
      categoria: pub.categoria,
      precio: '',
      especificaciones: {
        motor: pub.motor,
        potencia: pub.potencia,
        traccion: '',
        capacidad_tanque: '',
        peso: '',
      },
      caracteristicas: pub.caracteristicas,
      anioNota: anio,
    }),
  });
}

export const shineraySheets = [
  utilitario(
    'shineray-t30-2026',
    'T30 cabina simple: nafta 1.6 de 115 hp y 155 Nm, carga de 1.485 kg y caja de 3.050 × 1.640 mm.',
    [
      hecho('Motor', '1.6 nafta, 115 hp y 155 Nm', 'shineray-datos'),
      hecho('Configuración', 'Cabina simple, rueda simple', 'shineray-datos'),
    ],
    [
      hecho('Carga', '1.485 kg', 'shineray-datos'),
      hecho('Caja de carga', '3.050 × 1.640 mm', 'shineray-datos'),
    ],
    {
      descripcion: 'Minitruck naftero de cabina simple, 115 hp y 155 Nm, con 1.485 kg de carga.',
      categoria: 'Utilitario minitruck',
      motor: '1.6 nafta',
      potencia: '115 hp y 155 Nm',
      transmision: '',
      caracteristicas: ['115 hp y 155 Nm', 'Carga de 1.485 kg', 'Caja de 3.050 × 1.640 mm'],
    }
  ),
  utilitario(
    'shineray-t50-2026',
    'T50 cabina simple: nafta 1.6 de 115 hp y 156 Nm, carga de 1.825 kg y caja de 3.700 × 1.760 mm.',
    [
      hecho('Motor', '1.6 nafta, 115 hp y 156 Nm', 'shineray-datos'),
      hecho('Configuración', 'Cabina simple, doble rueda trasera', 'shineray-datos'),
    ],
    [
      hecho('Carga', '1.825 kg', 'shineray-datos'),
      hecho('Caja de carga', '3.700 × 1.760 mm', 'shineray-datos'),
    ],
    {
      descripcion: 'Minitruck naftero de cabina simple, 115 hp y 156 Nm, con 1.825 kg de carga.',
      categoria: 'Utilitario minitruck',
      motor: '1.6 nafta',
      potencia: '115 hp y 156 Nm',
      transmision: '',
      caracteristicas: ['115 hp y 156 Nm', 'Carga de 1.825 kg', 'Caja de 3.700 × 1.760 mm'],
    }
  ),
  utilitario(
    'shineray-t52-2026',
    'T52 doble cabina: nafta 1.6 de 115 hp y 156 Nm, carga de 1.550 kg y caja de 3.000 × 1.760 mm.',
    [
      hecho('Motor', '1.6 nafta, 115 hp y 156 Nm', 'shineray-datos'),
      hecho('Configuración', 'Doble cabina, doble rueda trasera', 'shineray-datos'),
    ],
    [
      hecho('Carga', '1.550 kg', 'shineray-datos'),
      hecho('Caja de carga', '3.000 × 1.760 mm', 'shineray-datos'),
    ],
    {
      descripcion: 'Minitruck naftero de doble cabina, 115 hp y 156 Nm, con 1.550 kg de carga.',
      categoria: 'Utilitario minitruck',
      motor: '1.6 nafta',
      potencia: '115 hp y 156 Nm',
      transmision: '',
      caracteristicas: ['115 hp y 156 Nm', 'Carga de 1.550 kg', 'Caja de 3.000 × 1.760 mm'],
    }
  ),
  utilitario(
    'shineray-t50-box-2026',
    'T50 Box: nafta 1.6 de 115 hp y 156 Nm, carga de 1.420 kg, 10,4 m³ y caja refrigerada de 3.700 × 1.760 × 1.600 mm.',
    [hecho('Motor', '1.6 nafta, 115 hp y 156 Nm', 'shineray-datos')],
    [
      hecho('Carga', '1.420 kg', 'shineray-datos'),
      hecho('Volumen', '10,4 m³', 'shineray-datos'),
      hecho('Caja refrigerada', '3.700 × 1.760 × 1.600 mm, temperatura mínima de -18 °C', 'shineray-datos'),
    ],
    {
      descripcion: 'Utilitario naftero con caja refrigerada, 115 hp y 156 Nm, 1.420 kg y 10,4 m³.',
      categoria: 'Utilitario furgón',
      motor: '1.6 nafta',
      potencia: '115 hp y 156 Nm',
      transmision: '',
      caracteristicas: ['Carga de 1.420 kg', 'Volumen de 10,4 m³', 'Caja refrigerada hasta -18 °C'],
    }
  ),
  utilitario(
    'shineray-m7-furgon-2026',
    'M7 Furgón: nafta 2.0 de 136 hp y 194 Nm, 2 plazas, 650 kg y caja de 2.510 × 1.475 × 1.350 mm.',
    [
      hecho('Motor', '2.0 nafta, 136 hp y 194 Nm', 'shineray-datos'),
      hecho('Plazas', '2', 'shineray-datos'),
    ],
    [
      hecho('Carga', '650 kg', 'shineray-datos'),
      hecho('Caja de carga', '2.510 × 1.475 × 1.350 mm, 5,0 m³', 'shineray-datos'),
    ],
    {
      descripcion: 'Furgón naftero 2.0 de 136 hp y 194 Nm, con 2 plazas, 650 kg y 5,0 m³.',
      categoria: 'Furgón',
      motor: '2.0 nafta',
      potencia: '136 hp y 194 Nm',
      transmision: '',
      caracteristicas: ['136 hp y 194 Nm', 'Carga de 650 kg', 'Volumen de 5,0 m³'],
    }
  ),
  utilitario(
    'shineray-m7-van-2026',
    'M7 Van: nafta 2.0 de 136 hp y 194 Nm, 7 plazas, espacio para 5 valijas y caja manual de 5 marchas.',
    [
      hecho('Motor', '2.0 nafta, 136 hp y 194 Nm', 'shineray-datos'),
      hecho('Plazas', '7', 'shineray-datos'),
      hecho('Equipaje', '5 valijas', 'shineray-datos'),
    ],
    [hecho('Transmisión', 'Manual de 5 velocidades', 'shineray-datos')],
    {
      descripcion: 'Van naftera 2.0 de 136 hp y 194 Nm, con 7 plazas y caja manual de 5 marchas.',
      categoria: 'Van',
      motor: '2.0 nafta',
      potencia: '136 hp y 194 Nm',
      transmision: 'Manual 5 velocidades',
      caracteristicas: ['136 hp y 194 Nm', '7 plazas', 'Caja manual de 5 marchas'],
    }
  ),
];
