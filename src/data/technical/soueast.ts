import { CONSULTA_FECHA_DIC } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, PEND, precio, seccion } from './helpers';

const dic = CONSULTA_FECHA_DIC;

const pdf = fuente(
  'soueast-s06-pdf',
  'Ficha técnica Soueast S06',
  'https://soueast.com.ar/pdfs/SOUEAST_S06_Ficha_Tecnica.pdf',
  'primaria',
  'Ficha oficial Comfort y Luxury',
  'Las cotas de la página comercial no coinciden con esta ficha y no se publican.',
  dic
);
const web = fuente(
  'soueast-s06-web',
  'Página Soueast S06',
  'https://soueast.com.ar/modelos/s06',
  'primaria',
  '16/12/2026',
  'Coincide en 147 CV, 201 CV y 265 CV combinados. No aporta una lista de precios.',
  dic
);
const prensa = fuente(
  'soueast-s06-prensa',
  'Lanzamiento Soueast S06',
  'https://autoblog.com.ar/lanzamiento-soueast-s06-2026/',
  'prensa',
  '2/10/2026',
  'Reproduce el comunicado del Grupo Antelo. El térmico de 184 CV no reemplaza la ficha oficial.',
  dic
);

export const soueastSheets = [
  ficha({
    id: 'soueast-s06-2026',
    cobertura: 'integrada',
    correspondencia:
      'Ficha oficial Comfort y Luxury del importador. Motor térmico 1.5 turbo de 147 CV y eléctrico de 201 CV, con 265 CV combinados. La página comercial repite esas potencias y muestra cotas de 3.000 x 1.000 mm, que no se publican. El comunicado de octubre habla de 184 CV térmicos: manda la ficha. El depósito imprime 57 L y 60 L sin una asignación de columna que se pueda leer sola, y no se publica.',
    fuentes: [pdf, web, prensa],
    secciones: [
      seccion('motor', 'Motorización', [
        hecho('Sistema', 'Híbrido enchufable', 'soueast-s06-pdf'),
        hecho('Nafta', '1.5 turbo, 1.499 cm³, 147 CV a 5.200 rpm y 220 Nm a 2.500 rpm', 'soueast-s06-pdf'),
        hecho('Eléctrico', 'Síncrono de imanes permanentes, 150 kW (201 CV) y 310 Nm', 'soueast-s06-pdf'),
        hecho('Generador', '60 kW (82 CV)', 'soueast-s06-pdf'),
        hecho('Combinado', '265 CV y 310 Nm', 'soueast-s06-pdf'),
        hecho('Caja', 'Automática 1-DHT', 'soueast-s06-pdf'),
        hecho('Tracción', 'Delantera', 'soueast-s06-pdf'),
        hecho('0-100 y máxima', '7,9 s y 190 km/h', 'soueast-s06-pdf'),
      ]),
      seccion('bateria', 'Batería y consumo', [
        hecho('Batería', 'LFP de 19,5 kWh y 480 V', 'soueast-s06-pdf'),
        hecho('Autonomía eléctrica', '120 km NEDC', 'soueast-s06-pdf'),
        hecho('Autonomía combinada', '1.300 km o más', 'soueast-s06-pdf'),
        hecho('Consumo combinado', '4,9 L/100 km', 'soueast-s06-pdf'),
        hecho('Carga', 'Hasta 6,6 kW en alterna y hasta 40 kW en continua', 'soueast-s06-pdf'),
        hecho('V2L', 'Con adaptador', 'soueast-s06-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.616 x 1.910 x 1.690 mm', 'soueast-s06-pdf'),
        hecho('Distancia entre ejes', '2.720 mm', 'soueast-s06-pdf'),
        hecho('Despeje', '160 mm', 'soueast-s06-pdf'),
        hecho('Plazas', '5', 'soueast-s06-pdf'),
        hecho('Baúl', '486 L, o 977 L con respaldos 60:40', 'soueast-s06-pdf'),
        hecho('Peso', '1.512 kg', 'soueast-s06-pdf'),
        hecho('Ruedas', 'Comfort: 255/60 R18. Luxury: 255/45 R20', 'soueast-s06-pdf'),
      ]),
      seccion('equipamiento', 'Equipamiento', [
        hecho('Pantallas', 'Tablero de 9,2 pulgadas. Multimedia de 12,8 pulgadas en Comfort y de 15,6 en Luxury', 'soueast-s06-pdf'),
        hecho('Conectividad', 'Apple CarPlay y Android Auto', 'soueast-s06-pdf'),
        hecho('Confort', 'Climatizador automático bizona y audio Sony de 9 parlantes', 'soueast-s06-pdf'),
        hecho('Garantía', '7 años o 200.000 km', 'soueast-s06-pdf'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags', 'Frontales, laterales y de cortina', 'soueast-s06-pdf'),
        hecho('Controles', 'ABS, EBD, ESC, TCS, HHC y HDC', 'soueast-s06-pdf'),
        hecho('ADAS', 'ACC, AEB, LKA, LDW, BSD y RCTA', 'soueast-s06-pdf'),
        hecho('Cámaras', '540°', 'soueast-s06-pdf'),
      ]),
    ],
    conflictos: [
      'La página comercial imprime 3.000 x 1.000 x 1.000 mm y 2.000 mm de distancia entre ejes. La ficha oficial imprime 4.616 x 1.910 x 1.690 mm y 2.720 mm. Se publica la ficha.',
      'Un comunicado de octubre reproducido por la prensa atribuye 184 CV al motor térmico y 204 CV al eléctrico. La ficha oficial y la página del modelo dicen 147 CV y 201 CV. Se publican estos últimos. Los 265 CV combinados coinciden.',
    ],
    pendientes: [
      'El depósito figura como 57 L y como 60 L. No queda una asignación de versión que se pueda leer sola.',
      'No hay lista de precios en soueast.com.ar. Los USD 30.900 y USD 33.900 del comunicado de octubre no tienen vigencia publicada.',
      'El S07 fue anunciado para más adelante y no tiene ficha en el sitio.',
    ],
    precios: [
      precio({
        version: 'S06 Comfort',
        lista: 30900,
        fechaLista: 'octubre 2026',
        vigencia: 'Comunicado de lanzamiento de octubre de 2026. No hay vigencia en el sitio oficial.',
        fuenteId: 'soueast-s06-prensa',
        estado: 'prensa-sin-condiciones',
      }),
      precio({
        version: 'S06 Luxury',
        lista: 33900,
        fechaLista: 'octubre 2026',
        vigencia: 'Comunicado de lanzamiento de octubre de 2026. No hay vigencia en el sitio oficial.',
        fuenteId: 'soueast-s06-prensa',
        estado: 'prensa-sin-condiciones',
      }),
    ],
    public: basePublic({
      descripcion:
        'SUV híbrido enchufable de cinco plazas. El naftero 1.5 turbo rinde 147 CV y el eléctrico 201 CV, con 265 CV combinados.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: 'Automática 1-DHT',
      categoria: 'SUV compacto',
      precio: 'Sin precio de lista en el sitio oficial.',
      especificaciones: {
        motor: '1.5 turbo y motor eléctrico',
        potencia: '265 CV combinados',
        traccion: 'Delantera',
        capacidad_tanque: PEND,
        peso: '1.512 kg',
      },
      caracteristicas: [
        'Batería LFP de 19,5 kWh y 120 km eléctricos NEDC',
        'Hasta 6,6 kW en alterna y hasta 40 kW en continua',
        'Comfort con llanta 18 y Luxury con llanta 20',
        'Garantía de 7 años o 200.000 km',
      ],
      anioNota: anioDe('ficha oficial Comfort y Luxury'),
    }),
  }),
];
