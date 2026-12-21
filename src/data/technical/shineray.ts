import { CONSULTA_FECHA_MARCAS } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, seccion } from './helpers';

const C = CONSULTA_FECHA_MARCAS;
const anio = anioDe('páginas oficiales de Shineray Argentina consultadas el 21/12/2026');

function web(id: string, titulo: string, url: string, nota: string) {
  return fuente(id, titulo, url, 'primaria', '21/12/2026', nota, C);
}

const t30 = web(
  'shineray-t30-web',
  'Shineray Argentina — T30',
  'https://shineray.com.ar/vehiculo-t30.html',
  'T30 cabina simple: nafta 1.6 de 115 hp y 155 Nm, carga de 1.485 kg.'
);
const t50 = web(
  'shineray-t50-web',
  'Shineray Argentina — T50',
  'https://shineray.com.ar/vehiculo-t50.html',
  'T50 cabina simple: nafta 1.6 de 115 hp y 156 Nm, carga de 1.825 kg.'
);
const t52 = web(
  'shineray-t52-web',
  'Shineray Argentina — T52',
  'https://shineray.com.ar/vehiculo-t52.html',
  'T52 doble cabina: nafta 1.6 de 115 hp y 156 Nm, carga de 1.550 kg.'
);
const t50box = web(
  'shineray-t50-box-web',
  'Shineray Argentina — T50 Box',
  'https://shineray.com.ar/vehiculo-t50box.html',
  'T50 Box: nafta 1.6 de 115 hp y 156 Nm, carga de 1.420 kg y 10,4 m³.'
);
const m7furgon = web(
  'shineray-m7-furgon-web',
  'Shineray Argentina — M7 Furgón',
  'https://shineray.com.ar/vehiculo-m7furgon.html',
  'M7 Furgón: nafta 2.0 de 136 hp y 194 Nm, 2 plazas y 650 kg.'
);
const m7van = web(
  'shineray-m7-van-web',
  'Shineray Argentina — M7 Van',
  'https://shineray.com.ar/vehiculo-m7familiar.html',
  'M7 Van: nafta 2.0 de 136 hp y 194 Nm, 7 plazas y caja manual de 5 marchas.'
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
  pagina: ReturnType<typeof fuente>,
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
    fuentes: [pagina, garantia],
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
    t30,
    [
      hecho('Motor', '1.6 nafta, 115 hp y 155 Nm', 'shineray-t30-web'),
      hecho('Configuración', 'Cabina simple, rueda simple', 'shineray-t30-web'),
    ],
    [
      hecho('Carga', '1.485 kg', 'shineray-t30-web'),
      hecho('Caja de carga', '3.050 × 1.640 mm', 'shineray-t30-web'),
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
    t50,
    [
      hecho('Motor', '1.6 nafta, 115 hp y 156 Nm', 'shineray-t50-web'),
      hecho('Configuración', 'Cabina simple, doble rueda trasera', 'shineray-t50-web'),
    ],
    [
      hecho('Carga', '1.825 kg', 'shineray-t50-web'),
      hecho('Caja de carga', '3.700 × 1.760 mm', 'shineray-t50-web'),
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
    t52,
    [
      hecho('Motor', '1.6 nafta, 115 hp y 156 Nm', 'shineray-t52-web'),
      hecho('Configuración', 'Doble cabina, doble rueda trasera', 'shineray-t52-web'),
    ],
    [
      hecho('Carga', '1.550 kg', 'shineray-t52-web'),
      hecho('Caja de carga', '3.000 × 1.760 mm', 'shineray-t52-web'),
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
    t50box,
    [hecho('Motor', '1.6 nafta, 115 hp y 156 Nm', 'shineray-t50-box-web')],
    [
      hecho('Carga', '1.420 kg', 'shineray-t50-box-web'),
      hecho('Volumen', '10,4 m³', 'shineray-t50-box-web'),
      hecho('Caja refrigerada', '3.700 × 1.760 × 1.600 mm, temperatura mínima de -18 °C', 'shineray-t50-box-web'),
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
    m7furgon,
    [
      hecho('Motor', '2.0 nafta, 136 hp y 194 Nm', 'shineray-m7-furgon-web'),
      hecho('Plazas', '2', 'shineray-m7-furgon-web'),
    ],
    [
      hecho('Carga', '650 kg', 'shineray-m7-furgon-web'),
      hecho('Caja de carga', '2.510 × 1.475 × 1.350 mm, 5,0 m³', 'shineray-m7-furgon-web'),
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
    m7van,
    [
      hecho('Motor', '2.0 nafta, 136 hp y 194 Nm', 'shineray-m7-van-web'),
      hecho('Plazas', '7', 'shineray-m7-van-web'),
      hecho('Equipaje', '5 valijas', 'shineray-m7-van-web'),
    ],
    [hecho('Transmisión', 'Manual de 5 velocidades', 'shineray-m7-van-web')],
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
