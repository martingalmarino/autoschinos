import { CONSULTA_FECHA_DIC } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, PEND, precio, seccion, SIN_TANQUE } from './helpers';

const C = CONSULTA_FECHA_DIC;
const anio = anioDe('documentación oficial consultada el 18/12/2026');

const listaTiggo4 = fuente(
  'chery-tiggo4-hybrid-lista',
  'Lista pública Chery Argentina N°16',
  'https://chery.com.ar/lista_de_precios',
  'primaria',
  '4/12/2026, lista N°16',
  'Con impuestos. La lista no publica una fecha de vencimiento.',
  C
);
const tiggo4Pdf = fuente(
  'chery-tiggo4-hybrid-pdf',
  'Ficha técnica Tiggo 4 CSH',
  'https://chery.com.ar/storage/uploads/version/ygnxPkcLQYNbUzVDbdIUoo4T0hZtgObuQaXK2LYt.pdf',
  'primaria',
  'Noviembre 2026',
  undefined,
  C
);

const h7Web = fuente(
  'haval-h7-web',
  'Página Haval H7',
  'https://gwm.com.ar/modelos/h7',
  'primaria',
  '18/12/2026',
  'Publica un solo importe, USD 37.900.',
  C
);
const h7Pdf = fuente(
  'haval-h7-pdf',
  'Ficha técnica Haval H7 4WD',
  'https://gwm.com.ar/FT-Haval-H7-4WD.pdf?v=2026-11-06',
  'primaria',
  '6/11/2026',
  undefined,
  C
);
const h7hevWeb = fuente(
  'haval-h7-hev-web',
  'Página Haval H7 HEV',
  'https://gwm.com.ar/modelos/h7-hev',
  'primaria',
  '18/12/2026',
  'Publica un solo importe, USD 37.900.',
  C
);
const h7hevPdf = fuente(
  'haval-h7-hev-pdf',
  'Ficha técnica Haval H7 HEV',
  'https://gwm.com.ar/FT-Haval-H7-HEV.pdf?v=2026-11-06',
  'primaria',
  '6/11/2026',
  undefined,
  C
);
const jolionHevWeb = fuente(
  'haval-jolion-hev-web',
  'Página Haval Jolion HEV',
  'https://gwm.com.ar/modelos/jolion-hev',
  'primaria',
  '18/12/2026',
  'La página nombra la versión Supreme y publica USD 28.990.',
  C
);
const jolionHevPdf = fuente(
  'haval-jolion-hev-pdf',
  'Ficha técnica Jolion HEV',
  'https://gwm.com.ar/FT-Jolion-HEV.pdf?v=2026-11-06',
  'primaria',
  '6/11/2026',
  undefined,
  C
);

const deepalWeb = fuente(
  'deepal-s05-web',
  'Página Deepal S05',
  'https://deepal.com.ar/s05',
  'primaria',
  '18/12/2026',
  'Precio de lanzamiento USD 33.990, sin nombre de versión.',
  C
);
const deepalPdf = fuente(
  'deepal-s05-pdf',
  'Ficha técnica Deepal S05',
  'https://deepal.com.ar/s05/DEEPAL-FT.pdf',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);

const b10Pdf = fuente(
  'leapmotor-b10-pdf',
  'Ficha técnica Leapmotor B10',
  'https://www.leapmotor.com.ar/content/dam/leapmotor/argentina/fichas-tecnicas/b10/ftb10oct26.pdf',
  'primaria',
  'Octubre 2026',
  'El sitio argentino no publica un precio en dólares.',
  C
);
const c10Pdf = fuente(
  'leapmotor-c10-pdf',
  'Ficha técnica Leapmotor C10',
  'https://www.leapmotor.com.ar/content/dam/leapmotor/argentina/fichas-tecnicas/c10/ftc10oct26.pdf',
  'primaria',
  'Octubre 2026',
  'El sitio argentino no publica un precio en dólares.',
  C
);

const tankWeb = fuente(
  'tank-300-web',
  'Página Tank 300',
  'https://gwm.com.ar/modelos/tank',
  'primaria',
  '18/12/2026',
  'Publica USD 51.900 y una bonificación de USD 49.900.',
  C
);
const tankPdf = fuente(
  'tank-300-pdf',
  'Ficha técnica Tank 300',
  'https://gwm.com.ar/FT-TANK-300.pdf',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);

const iconWeb = fuente(
  'geely-icon-web',
  'Página Geely ICON',
  'https://geelyargentina.com.ar/modelos/icon/',
  'primaria',
  '18/12/2026',
  undefined,
  C
);
const iconShop = fuente(
  'geely-icon-shop',
  'Página comercial Geely ICON',
  'https://icon.geelyargentina.com.ar/',
  'primaria',
  '18/12/2026',
  'El hero publica USD 30.800.',
  C
);
const ex5Web = fuente(
  'geely-ex5-web',
  'Página Geely EX5',
  'https://geelyargentina.com.ar/modelos/ex5',
  'primaria',
  '18/12/2026',
  'La página del modelo no publica un precio.',
  C
);

const lynkWeb = fuente(
  'lynk-06-web',
  'Página Lynk & Co 06',
  'https://lynkcoar.com.ar/modelos/lynk-co-06.html',
  'primaria',
  '18/12/2026',
  'No publica un precio.',
  C
);
const lynkPdf = fuente(
  'lynk-06-pdf',
  'Ficha técnica Lynk & Co 06',
  'https://lynkcoar.com.ar/fichas/ficha-lynk-co-06.pdf',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);

const ti7Web = fuente(
  'byd-ti7-web',
  'Comunicado de lanzamiento del BYD Ti7',
  'https://www.byd.com/ar/news-list/byd-lanzo-Ti7-en-la-argentina',
  'primaria',
  '16/10/2026',
  'Precio de lanzamiento desde USD 59.990 hasta USD 62.990. El comunicado sigue online el 18/12/2026.',
  C
);

const gwmNota = 'Precio sugerido al público en dólares, según cotización oficial del BNA.';

export const diciembreSheets = [
  ficha({
    id: 'chery-tiggo-4-hybrid-2026',
    cobertura: 'integrada',
    correspondencia: 'Lista N°16 del 4/12/2026, versión 1.5L DHT HEV Premium, con impuestos. La ficha PDF de noviembre cubre el 1.5 HEV Premium.',
    fuentes: [listaTiggo4, tiggo4Pdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Térmico', '4 cilindros, 1.498 cm³, 75 kW y 125 Nm', 'chery-tiggo4-hybrid-pdf'),
        hecho('Eléctrico', '70 kW y 310 Nm', 'chery-tiggo4-hybrid-pdf'),
        hecho('Combinado', '160 CV y 260 Nm', 'chery-tiggo4-hybrid-pdf'),
        hecho('Batería', '5,2 Ah y 350 V', 'chery-tiggo4-hybrid-pdf'),
        hecho('Combustible', 'Nafta RON 92, Euro 6c', 'chery-tiggo4-hybrid-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'DHT automática', 'chery-tiggo4-hybrid-pdf'),
        hecho('Tracción', '4x2 delantera', 'chery-tiggo4-hybrid-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.320 × 1.831 × 1.652 mm', 'chery-tiggo4-hybrid-pdf'),
        hecho('Distancia entre ejes', '2.610 mm', 'chery-tiggo4-hybrid-pdf'),
        hecho('Peso en orden de marcha', '1.565 kg', 'chery-tiggo4-hybrid-pdf'),
        hecho('Peso bruto', '1.905 kg', 'chery-tiggo4-hybrid-pdf'),
        hecho('Baúl', '460 L', 'chery-tiggo4-hybrid-pdf'),
        hecho('Tanque', '51 L', 'chery-tiggo4-hybrid-pdf'),
        hecho('Neumáticos', '215/60 R17', 'chery-tiggo4-hybrid-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '7: 2 frontales, 2 laterales, 2 de cortina y 1 central', 'chery-tiggo4-hybrid-pdf'),
        hecho('Asistencias', 'FCW, AEB, LDW, RCA, ACC y limitador', 'chery-tiggo4-hybrid-pdf'),
        hecho('Pantallas', 'Cuadro y multimedia LED de 10,25 pulgadas', 'chery-tiggo4-hybrid-pdf'),
        hecho('Conectividad', 'Apple CarPlay, Android Auto, cámara 360 HD y cargador inalámbrico', 'chery-tiggo4-hybrid-pdf'),
        hecho('Prestaciones', '0-100 km/h en 8,9 s y máxima de 143 km/h', 'chery-tiggo4-hybrid-pdf'),
      ]),
    ],
    conflictos: [
      'La meta de la página habla de 1.5 turbo y 5,4 L/100 km. Ni la ficha ni la lista publican consumo ni dicen turbo: la lista dice 1.5 DHT de 160 CV.',
    ],
    pendientes: [],
    precios: [
      precio({
        version: '1.5L DHT HEV Premium',
        lista: 32500,
        fechaLista: 'no explicitada',
        vigencia: 'Lista N°16 del 4/12/2026, con impuestos, hasta que la marca la reemplace. No se publica el importe sin impuestos.',
        exclusiones: 'Excluye administrativos, patentamiento, seguro de transporte y flete.',
        fuenteId: 'chery-tiggo4-hybrid-lista',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion: 'SUV híbrido 1.5 DHT de 160 CV combinados, con batería de 5,2 Ah y 7 airbags.',
      combustible: 'Híbrido (HEV)',
      transmision: 'DHT automática',
      categoria: 'SUV compacto',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 32500 },
      especificaciones: {
        motor: '1.5 DHT, 1.498 cm³',
        potencia: '160 CV y 260 Nm combinados',
        traccion: 'Delantera',
        capacidad_tanque: '51 L',
        peso: '1.565 kg',
      },
      caracteristicas: [
        'Híbrido 1.5 DHT de 160 CV combinados y batería de 5,2 Ah',
        '7 airbags, cámara 360 y pantallas de 10,25 pulgadas',
        'Baúl de 460 litros',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'haval-h7-2026',
    cobertura: 'integrada',
    correspondencia: 'La página publica un solo importe, USD 37.900. La ficha PDF es la del H7 4WD.',
    fuentes: [h7Web, h7Pdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '2.0 turbo, 4 cilindros', 'haval-h7-pdf'),
        hecho('Potencia', '231 CV y 380 Nm', 'haval-h7-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'Automática de doble embrague, 9DCT', 'haval-h7-pdf'),
        hecho('Tracción', '4WD inteligente, con bloqueo electrónico del eje trasero', 'haval-h7-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.800 × 1.950 × 1.843 mm', 'haval-h7-pdf'),
        hecho('Distancia entre ejes', '2.738 mm', 'haval-h7-pdf'),
        hecho('Plazas', '5', 'haval-h7-pdf'),
        hecho('Neumáticos', '255/60 R19, con auxilio completo', 'haval-h7-pdf'),
        hecho('Suspensión', 'McPherson adelante y multibrazo atrás', 'haval-h7-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '6', 'haval-h7-pdf'),
        hecho('Pantallas', 'Multimedia de 15,6 pulgadas, tablero de 12,3 y HUD de 9', 'haval-h7-pdf'),
        hecho('Techo', 'Panorámico', 'haval-h7-pdf'),
      ]),
      seccion('consumo', 'Consumo', [
        hecho('Ciudad', '11,1 L/100 km', 'haval-h7-pdf'),
        hecho('Extraurbano', '7,5 L/100 km', 'haval-h7-pdf'),
        hecho('Mixto', '8,8 L/100 km', 'haval-h7-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'H7',
        lista: 37900,
        fechaLista: 'no explicitada',
        vigencia: 'Publicado en gwm.com.ar/modelos/h7 el 18/12/2026. La página no imprime un vencimiento.',
        exclusiones: gwmNota,
        fuenteId: 'haval-h7-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion: 'SUV 4WD con motor 2.0 turbo de 231 CV y 380 Nm, caja 9DCT y pantalla de 15,6 pulgadas.',
      combustible: 'Nafta',
      transmision: '9DCT',
      categoria: 'SUV mediano',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 37900 },
      especificaciones: {
        motor: '2.0 turbo',
        potencia: '231 CV y 380 Nm',
        traccion: '4WD',
        capacidad_tanque: PEND,
        peso: PEND,
      },
      caracteristicas: [
        '2.0 turbo de 231 CV y 380 Nm, con caja 9DCT',
        '4WD inteligente y bloqueo electrónico del eje trasero',
        '6 airbags y pantalla de 15,6 pulgadas',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'haval-h7-hev-2026',
    cobertura: 'integrada',
    correspondencia: 'La página publica un solo importe, USD 37.900. La ficha PDF es la del H7 HEV y etiqueta los modos como HEV 2WD.',
    fuentes: [h7hevWeb, h7hevPdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Térmico', '1.5 turbo, 150 CV y 240 Nm', 'haval-h7-hev-pdf'),
        hecho('Eléctrico', '177 CV y 300 Nm', 'haval-h7-hev-pdf'),
        hecho('Combinado', '247 CV y 540 Nm', 'haval-h7-hev-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'DHT', 'haval-h7-hev-pdf'),
        hecho('Tracción', '2WD, según los modos HEV de la ficha', 'haval-h7-hev-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.800 × 1.950 × 1.843 mm', 'haval-h7-hev-pdf'),
        hecho('Distancia entre ejes', '2.738 mm', 'haval-h7-hev-pdf'),
        hecho('Plazas', '5', 'haval-h7-hev-pdf'),
        hecho('Neumáticos', '255/60 R19', 'haval-h7-hev-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '6', 'haval-h7-hev-pdf'),
        hecho('Pantallas', 'Multimedia de 15,6 pulgadas, tablero de 12,3 y HUD', 'haval-h7-hev-pdf'),
      ]),
      seccion('consumo', 'Consumo', [
        hecho('Ciudad', '4,6 L/100 km', 'haval-h7-hev-pdf'),
        hecho('Extraurbano', '5,7 L/100 km', 'haval-h7-hev-pdf'),
        hecho('Mixto', '5,3 L/100 km', 'haval-h7-hev-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'H7 HEV',
        lista: 37900,
        fechaLista: 'no explicitada',
        vigencia: 'Publicado en gwm.com.ar/modelos/h7-hev el 18/12/2026. La página no imprime un vencimiento.',
        exclusiones: gwmNota,
        fuenteId: 'haval-h7-hev-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion: 'SUV híbrido 1.5 turbo con 247 CV y 540 Nm combinados, caja DHT y consumo mixto de 5,3 L/100 km.',
      combustible: 'Híbrido (HEV)',
      transmision: 'DHT',
      categoria: 'SUV mediano',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 37900 },
      especificaciones: {
        motor: '1.5 turbo híbrido',
        potencia: '247 CV y 540 Nm combinados',
        traccion: '2WD',
        capacidad_tanque: PEND,
        peso: PEND,
      },
      caracteristicas: [
        'Híbrido 1.5 turbo de 247 CV y 540 Nm combinados',
        'Caja DHT y consumo mixto de 5,3 L/100 km',
        '6 airbags y pantalla de 15,6 pulgadas',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'haval-jolion-hev-2026',
    cobertura: 'integrada',
    correspondencia: 'Página y ficha de la versión Supreme. El importe es USD 28.990. No corresponde al Jolion nafta ni al Jolion PRO HEV.',
    fuentes: [jolionHevWeb, jolionHevPdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Térmico', '1.5 atmosférico 4G15H, 94 HP y 125 Nm', 'haval-jolion-hev-pdf'),
        hecho('Eléctrico', '154 HP y 250 Nm', 'haval-jolion-hev-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'DHT', 'haval-jolion-hev-pdf'),
        hecho('Tracción', '2WD', 'haval-jolion-hev-pdf'),
        hecho('Versión', 'Supreme', 'haval-jolion-hev-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.470 × 1.898 × 1.625 mm', 'haval-jolion-hev-pdf'),
        hecho('Distancia entre ejes', '2.700 mm', 'haval-jolion-hev-pdf'),
        hecho('Despeje', '163 mm', 'haval-jolion-hev-pdf'),
        hecho('Peso bruto', '1.940 kg', 'haval-jolion-hev-pdf'),
        hecho('Tanque', '55 L', 'haval-jolion-hev-pdf'),
        hecho('Neumáticos', '225/55 R18', 'haval-jolion-hev-pdf'),
        hecho('Suspensión', 'McPherson adelante y eje semirrígido atrás', 'haval-jolion-hev-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '6', 'haval-jolion-hev-pdf'),
        hecho('Pantalla', '12,3 pulgadas, con Android Auto y Apple CarPlay inalámbricos', 'haval-jolion-hev-pdf'),
        hecho('Asistencias', 'Cámara 360 y control crucero adaptativo', 'haval-jolion-hev-pdf'),
      ]),
      seccion('consumo', 'Consumo', [
        hecho('Ciudad', '6,3 L/100 km', 'haval-jolion-hev-pdf'),
        hecho('Extraurbano', '5,2 L/100 km', 'haval-jolion-hev-pdf'),
        hecho('Mixto', '6,3 L/100 km', 'haval-jolion-hev-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'Supreme',
        lista: 28990,
        fechaLista: 'no explicitada',
        vigencia: 'Publicado en gwm.com.ar/modelos/jolion-hev el 18/12/2026. La página no imprime un vencimiento. No se publica el importe sin impuestos.',
        exclusiones: gwmNota,
        fuenteId: 'haval-jolion-hev-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion: 'SUV híbrido Supreme, con naftero 1.5 de 94 HP, motor eléctrico de 154 HP, caja DHT y tanque de 55 L.',
      combustible: 'Híbrido (HEV)',
      transmision: 'DHT',
      categoria: 'SUV compacto',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 28990 },
      especificaciones: {
        motor: '1.5 atmosférico y motor eléctrico',
        potencia: '94 HP térmicos y 154 HP eléctricos',
        traccion: '2WD',
        capacidad_tanque: '55 L',
        peso: PEND,
      },
      caracteristicas: [
        'Versión Supreme, con caja DHT y tracción 2WD',
        '6 airbags, cámara 360 y pantalla de 12,3 pulgadas',
        'Tanque de 55 litros',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'deepal-s05-2026',
    cobertura: 'integrada',
    correspondencia: 'La página publica un precio de lanzamiento de USD 33.990, sin nombre de versión. La ficha PDF es la del S05 híbrido enchufable.',
    fuentes: [deepalWeb, deepalPdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Térmico', '1.5 atmosférico, 1.497 cm³, 63 kW (86 CV) y 122 Nm', 'deepal-s05-pdf'),
        hecho('Eléctrico', 'Síncrono delantero, 160 kW (218 CV) y 320 Nm', 'deepal-s05-pdf'),
        hecho('Caja', 'Automática de una relación', 'deepal-s05-pdf'),
        hecho('Tracción', '2WD delantera', 'deepal-s05-pdf'),
        hecho('Emisiones', 'Euro 5', 'deepal-s05-pdf'),
        hecho('Velocidad máxima', '180 km/h', 'deepal-s05-pdf'),
      ]),
      seccion('bateria', 'Batería y carga', [
        hecho('Batería', 'LFP de 18,4 kWh', 'deepal-s05-pdf'),
        hecho('Autonomía eléctrica', '100 km o más, ciclo LEV2', 'deepal-s05-pdf'),
        hecho('Carga alterna', '6,6 kW, 6 horas o menos, puerto Tipo 2', 'deepal-s05-pdf'),
        hecho('Garantía de la batería', '8 años o 150.000 km', 'deepal-s05-pdf'),
        hecho('Garantía', '7 años o 200.000 km', 'deepal-s05-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.620 × 1.900 × 1.600 mm', 'deepal-s05-pdf'),
        hecho('Distancia entre ejes', '2.880 mm', 'deepal-s05-pdf'),
        hecho('Plazas', '5', 'deepal-s05-pdf'),
        hecho('Neumáticos', '245/45 R20', 'deepal-s05-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '6', 'deepal-s05-pdf'),
        hecho('Pantalla', '15,4 pulgadas, 2.5K, con Apple CarPlay y Android Auto', 'deepal-s05-pdf'),
      ]),
    ],
    conflictos: ['La ficha deja la autonomía combinada sin una cifra publicable. No se copia esa celda.'],
    pendientes: [],
    precios: [
      precio({
        version: 'S05',
        lista: 33990,
        fechaLista: 'no explicitada',
        vigencia: 'Precio de lanzamiento publicado en deepal.com.ar/s05 el 19/12/2026. La página no imprime un vencimiento.',
        exclusiones: 'Precio de lanzamiento sugerido al público.',
        fuenteId: 'deepal-s05-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion: 'SUV híbrido enchufable, con motor eléctrico de 218 CV, batería LFP de 18,4 kWh y pantalla de 15,4 pulgadas.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: 'Automática de una relación',
      categoria: 'SUV mediano',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 33990 },
      especificaciones: {
        motor: '1.5 atmosférico y eléctrico de 218 CV',
        potencia: '218 CV y 320 Nm eléctricos',
        traccion: 'Delantera',
        capacidad_tanque: PEND,
        peso: PEND,
      },
      caracteristicas: [
        'Híbrido enchufable con eléctrico de 218 CV',
        'Batería LFP de 18,4 kWh y carga alterna de 6,6 kW',
        '6 airbags y pantalla de 15,4 pulgadas',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'leapmotor-b10-2026',
    cobertura: 'integrada',
    correspondencia: 'Ficha argentina de octubre 2026. El sitio no publica un precio en dólares.',
    fuentes: [b10Pdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Sistema', 'REEV ultra híbrido', 'leapmotor-b10-pdf'),
        hecho('Eléctrico', '215 CV y 240 Nm', 'leapmotor-b10-pdf'),
        hecho('Generador', '1.5 nafta', 'leapmotor-b10-pdf'),
        hecho('Tracción', 'Trasera', 'leapmotor-b10-pdf'),
        hecho('Velocidad máxima', '170 km/h', 'leapmotor-b10-pdf'),
      ]),
      seccion('bateria', 'Batería y autonomía', [
        hecho('Batería', 'LFP de 18,8 kWh', 'leapmotor-b10-pdf'),
        hecho('Autonomía eléctrica', '95 km NEDC', 'leapmotor-b10-pdf'),
        hecho('Autonomía combinada', '900 km NEDC', 'leapmotor-b10-pdf'),
        hecho('Carga alterna', '6,6 kW, 3 horas del 30 al 80 %', 'leapmotor-b10-pdf'),
        hecho('Carga continua', '46 kW, 19 minutos del 30 al 80 %', 'leapmotor-b10-pdf'),
        hecho('Tanque', '50 L', 'leapmotor-b10-pdf'),
        hecho('Garantía', '6 años o 150.000 km el auto, y 8 años o 160.000 km la batería', 'leapmotor-b10-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.530 × 1.885 × 1.655 mm', 'leapmotor-b10-pdf'),
        hecho('Distancia entre ejes', '2.735 mm', 'leapmotor-b10-pdf'),
        hecho('Baúl', '350 L, y 1.420 L con los asientos rebatidos', 'leapmotor-b10-pdf'),
        hecho('Neumáticos', '225/50 R18 adelante y 235/50 R18 atrás', 'leapmotor-b10-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '7', 'leapmotor-b10-pdf'),
        hecho('Pantallas', 'Leap One de 14,6 pulgadas y tablero de 8,8', 'leapmotor-b10-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'SUV ultra híbrido con motor eléctrico de 215 CV y 240 Nm, batería de 18,8 kWh y 900 km de autonomía NEDC.',
      combustible: 'Híbrido enchufable (REEV)',
      transmision: 'Motor eléctrico, tracción trasera',
      categoria: 'SUV compacto',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico de 215 CV y generador 1.5',
        potencia: '215 CV y 240 Nm',
        traccion: 'Trasera',
        capacidad_tanque: '50 L',
        peso: PEND,
      },
      caracteristicas: [
        'Motor eléctrico de 215 CV y batería LFP de 18,8 kWh',
        '900 km de autonomía combinada NEDC',
        '7 airbags y pantalla de 14,6 pulgadas',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'leapmotor-c10-2026',
    cobertura: 'integrada',
    correspondencia: 'Ficha argentina de octubre 2026. El sitio no publica un precio en dólares. La batería de esta ficha es de 28,4 kWh.',
    fuentes: [c10Pdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Eléctrico', '215 CV y 320 Nm', 'leapmotor-c10-pdf'),
        hecho('Generador', '1.5 nafta de inyección directa', 'leapmotor-c10-pdf'),
        hecho('Tracción', 'Trasera', 'leapmotor-c10-pdf'),
        hecho('Velocidad máxima', '170 km/h', 'leapmotor-c10-pdf'),
      ]),
      seccion('bateria', 'Batería y autonomía', [
        hecho('Batería', 'LFP de 28,4 kWh', 'leapmotor-c10-pdf'),
        hecho('Autonomía eléctrica', '170 km NEDC', 'leapmotor-c10-pdf'),
        hecho('Autonomía combinada', '1.150 km NEDC', 'leapmotor-c10-pdf'),
        hecho('Carga alterna', '6,6 kW', 'leapmotor-c10-pdf'),
        hecho('Carga continua', '65 kW, 18 minutos del 30 al 80 %', 'leapmotor-c10-pdf'),
        hecho('Tanque', '50 L', 'leapmotor-c10-pdf'),
        hecho('V2L', '220 V y 3.300 W', 'leapmotor-c10-pdf'),
        hecho('Garantía', '6 años o 150.000 km el auto, y 8 años o 160.000 km la batería', 'leapmotor-c10-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.739 × 1.900 × 1.680 mm', 'leapmotor-c10-pdf'),
        hecho('Distancia entre ejes', '2.825 mm', 'leapmotor-c10-pdf'),
        hecho('Despeje', '180 mm', 'leapmotor-c10-pdf'),
        hecho('Baúl', '435 L, 618 L y 1.563 L según la medición de la ficha', 'leapmotor-c10-pdf'),
        hecho('Neumáticos', '245/45 R20', 'leapmotor-c10-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '7: 2 frontales, 2 laterales, 2 de cortina y 1 central', 'leapmotor-c10-pdf'),
        hecho('Pantallas', 'Leap One de 14,6 pulgadas y tablero de 10,25', 'leapmotor-c10-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'SUV ultra híbrido de 215 CV y 320 Nm, con batería de 28,4 kWh, 7 airbags y 1.150 km de autonomía NEDC.',
      combustible: 'Híbrido enchufable (REEV)',
      transmision: 'Motor eléctrico, tracción trasera',
      categoria: 'SUV mediano',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico de 215 CV y generador 1.5',
        potencia: '215 CV y 320 Nm',
        traccion: 'Trasera',
        capacidad_tanque: '50 L',
        peso: PEND,
      },
      caracteristicas: [
        'Motor eléctrico de 215 CV y 320 Nm',
        'Batería LFP de 28,4 kWh y 1.150 km combinados NEDC',
        '7 airbags y pantalla de 14,6 pulgadas',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'tank-300-2026',
    cobertura: 'integrada',
    correspondencia: 'La página de GWM publica USD 51.900 y una bonificación de USD 49.900. La ficha PDF es la del Tank 300.',
    fuentes: [tankWeb, tankPdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '2.0 turbo de inyección directa', 'tank-300-pdf'),
        hecho('Potencia', '217 HP a 5.500 rpm y 380 Nm entre 1.800 y 3.600 rpm', 'tank-300-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'Automática de 8 marchas', 'tank-300-pdf'),
        hecho('Tracción', '4x4, con bloqueos delantero, trasero y central', 'tank-300-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.760 × 1.930 × 1.903 mm', 'tank-300-pdf'),
        hecho('Distancia entre ejes', '2.750 mm', 'tank-300-pdf'),
        hecho('Plazas', '5', 'tank-300-pdf'),
        hecho('Peso bruto', '2.552 kg', 'tank-300-pdf'),
        hecho('Baúl', '400 L y 1.635 L', 'tank-300-pdf'),
        hecho('Tanque', '70 L', 'tank-300-pdf'),
        hecho('Neumáticos', '265/65 R17', 'tank-300-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '6', 'tank-300-pdf'),
        hecho('Pantalla', '12,3 pulgadas', 'tank-300-pdf'),
        hecho('Audio', 'Infinity, 8 parlantes y subwoofer', 'tank-300-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: ['No se publica el importe sin impuestos de la página.'],
    precios: [
      precio({
        version: 'Tank 300',
        lista: 51900,
        bonificado: 49900,
        fechaLista: 'no explicitada',
        vigencia: 'Publicado en gwm.com.ar/modelos/tank el 18/12/2026. La página no imprime un vencimiento.',
        exclusiones: gwmNota,
        fuenteId: 'tank-300-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion: 'SUV 4x4 con motor 2.0 turbo de 217 HP y 380 Nm, caja automática de 8 marchas y tanque de 70 L.',
      combustible: 'Nafta',
      transmision: 'Automática de 8 marchas',
      categoria: 'SUV',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 51900 },
      especificaciones: {
        motor: '2.0 turbo',
        potencia: '217 HP y 380 Nm',
        traccion: '4x4',
        capacidad_tanque: '70 L',
        peso: PEND,
      },
      caracteristicas: [
        '2.0 turbo de 217 HP y caja automática de 8 marchas',
        '4x4 con bloqueos delantero, trasero y central',
        '6 airbags y tanque de 70 litros',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'geely-icon-2026',
    cobertura: 'integrada',
    correspondencia: 'La página del modelo publica motor, medidas y peso. El sitio comercial publica USD 30.800 en el hero.',
    fuentes: [iconWeb, iconShop],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Turbo 1.5TD', 'geely-icon-web'),
        hecho('Potencia', '181 CV (133 kW) y 290 Nm', 'geely-icon-web'),
        hecho('Par', 'Desde las 2.000 rpm', 'geely-icon-web'),
      ]),
      seccion('transmision', 'Transmisión', [
        hecho('Caja', 'Doble embrague húmedo de 7 marchas, 7-DCT', 'geely-icon-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.350 × 1.815 × 1.620 mm', 'geely-icon-web'),
        hecho('Distancia entre ejes', '2.640 mm', 'geely-icon-web'),
        hecho('Peso en vacío', '1.415 kg', 'geely-icon-web'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', 'Frontales y laterales delanteros', 'geely-icon-web'),
        hecho('Asistencias', 'ESC, ABS, EBD, HBA, TCS y cámara 540°', 'geely-icon-web'),
      ]),
      seccion('consumo', 'Consumo', [
        hecho('WLTC', '6,3 L/100 km', 'geely-icon-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'ICON',
        lista: 30800,
        fechaLista: 'no explicitada',
        vigencia: 'Publicado en el hero de icon.geelyargentina.com.ar el 18/12/2026. La página no imprime un vencimiento.',
        fuenteId: 'geely-icon-shop',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion: 'SUV con motor turbo 1.5 de 181 CV y 290 Nm, caja 7-DCT y consumo de 6,3 L/100 km en ciclo WLTC.',
      combustible: 'Nafta',
      transmision: '7-DCT',
      categoria: 'SUV compacto',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 30800 },
      especificaciones: {
        motor: 'Turbo 1.5TD',
        potencia: '181 CV y 290 Nm',
        traccion: PEND,
        capacidad_tanque: PEND,
        peso: '1.415 kg',
      },
      caracteristicas: [
        'Turbo 1.5 de 181 CV y 290 Nm',
        'Caja 7-DCT y consumo de 6,3 L/100 km WLTC',
        'Airbags frontales y laterales delanteros',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'geely-ex5-2026',
    cobertura: 'integrada',
    correspondencia: 'Página del modelo en geelyargentina.com.ar. No publica un precio de lista.',
    fuentes: [ex5Web],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motorización', 'Eléctrica', 'geely-ex5-web'),
        hecho('Potencia', '214 HP (160 kW)', 'geely-ex5-web'),
        hecho('Aceleración', '0-100 km/h en 6,9 s', 'geely-ex5-web'),
      ]),
      seccion('bateria', 'Batería', [
        hecho('Batería', '60,2 kWh, Short Blade', 'geely-ex5-web'),
        hecho('Autonomía', '430 km combinados WLTP', 'geely-ex5-web'),
        hecho('Carga rápida', '135 km en 15 minutos, ciclo CLTC', 'geely-ex5-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.615 × 1.901 × 1.670 mm', 'geely-ex5-web'),
        hecho('Distancia entre ejes', '2.750 mm', 'geely-ex5-web'),
        hecho('Despeje', '20 cm', 'geely-ex5-web'),
        hecho('Tanque', SIN_TANQUE, 'geely-ex5-web'),
        hecho('Suspensión', 'McPherson adelante y multibrazo atrás', 'geely-ex5-web'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags', '6', 'geely-ex5-web'),
        hecho('Calificación', '5 estrellas Euro NCAP y ANCAP', 'geely-ex5-web'),
      ]),
    ],
    conflictos: [],
    pendientes: ['La página del modelo no publica un precio. No se usa una cifra de financiación de otra plantilla.'],
    precios: [],
    public: basePublic({
      descripcion: 'SUV eléctrico de 214 HP, con batería de 60,2 kWh y 430 km de autonomía combinada WLTP.',
      combustible: 'Eléctrico',
      transmision: 'Unidad de tracción eléctrica',
      categoria: 'SUV mediano',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico de 214 HP',
        potencia: '214 HP (160 kW)',
        traccion: PEND,
        capacidad_tanque: SIN_TANQUE,
        peso: PEND,
      },
      caracteristicas: [
        'Eléctrico de 214 HP y batería de 60,2 kWh',
        '430 km de autonomía combinada WLTP',
        '6 airbags y 5 estrellas Euro NCAP y ANCAP',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'lynk-co-06-2026',
    cobertura: 'integrada',
    correspondencia: 'La página argentina no publica un precio. Potencia y par coinciden con la ficha PDF. La autonomía que se publica es la del PDF.',
    fuentes: [lynkWeb, lynkPdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '1.5 BHE15, 1.499 cm³', 'lynk-06-pdf'),
        hecho('Combinado', '220 kW (299 CV) y 445 Nm', 'lynk-06-pdf'),
        hecho('Caja', '3DHT Evo', 'lynk-06-pdf'),
        hecho('Aceleración', '0-100 km/h en 5,9 s', 'lynk-06-pdf'),
      ]),
      seccion('bateria', 'Batería y consumo', [
        hecho('Batería', 'LFP de 19,09 kWh', 'lynk-06-pdf'),
        hecho('Autonomía eléctrica', '105 km NEDC', 'lynk-06-pdf'),
        hecho('Autonomía combinada', '925 km NEDC', 'lynk-06-pdf'),
        hecho('Carga alterna', '6,6 kW', 'lynk-06-pdf'),
        hecho('Carga continua', '30 a 80 % en 28 minutos', 'lynk-06-pdf'),
        hecho('Consumo', '1,11 L/100 km con la batería cargada y 4,8 L/100 km con la batería descargada', 'lynk-06-pdf'),
        hecho('Tanque', '51 L', 'lynk-06-pdf'),
        hecho('V2L', '3,3 kW', 'lynk-06-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.350 × 1.820 × 1.625 mm', 'lynk-06-web'),
        hecho('Distancia entre ejes', '2.640 mm', 'lynk-06-web'),
        hecho('Suspensión', 'McPherson adelante y multibrazo atrás', 'lynk-06-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '6', 'lynk-06-pdf'),
        hecho('Pantallas', 'Central de 14,6 pulgadas e instrumentos de 10,2', 'lynk-06-web'),
        hecho('Llantas', '18 pulgadas', 'lynk-06-web'),
        hecho('Conectividad', 'Apple CarPlay. Android Auto mediante adaptador', 'lynk-06-pdf'),
      ]),
    ],
    conflictos: [
      'La página redondea la autonomía a 126 km eléctricos y más de 1.000 km combinados. Se publican los 105 km y 925 km NEDC de la ficha.',
      'La ficha también imprime 4.340 × 1.820 × 1.625 mm y 2.624 mm de ejes. Se publican 4.350 mm y 2.640 mm, que coinciden con la página.',
    ],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'SUV híbrido enchufable de 299 CV y 445 Nm, con batería de 19,09 kWh y pantalla de 14,6 pulgadas.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: '3DHT Evo',
      categoria: 'SUV compacto',
      precio: '',
      especificaciones: {
        motor: '1.5 híbrido enchufable',
        potencia: '299 CV y 445 Nm',
        traccion: PEND,
        capacidad_tanque: '51 L',
        peso: PEND,
      },
      caracteristicas: [
        'Híbrido enchufable de 299 CV y 445 Nm',
        'Batería de 19,09 kWh y 105 km eléctricos NEDC',
        '6 airbags y pantalla de 14,6 pulgadas',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'byd-ti7-2026',
    cobertura: 'integrada',
    correspondencia: 'Comunicado de lanzamiento del 16/10/2026, todavía online el 18/12/2026. Precio de lanzamiento desde USD 59.990 hasta USD 62.990. Las dos versiones comparten la arquitectura DM-p.',
    fuentes: [ti7Web],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Sistema', 'DM-p, naftero 1.5 turbo y dos motores eléctricos', 'byd-ti7-web'),
        hecho('Potencia', '354 CV y 630 Nm', 'byd-ti7-web'),
        hecho('Tracción', 'Integral AWD', 'byd-ti7-web'),
        hecho('Aceleración', '0-100 km/h en 5,3 s', 'byd-ti7-web'),
      ]),
      seccion('bateria', 'Batería', [
        hecho('Batería', '26,6 kWh', 'byd-ti7-web'),
        hecho('Autonomía eléctrica', '115 km NEDC', 'byd-ti7-web'),
        hecho('Autonomía combinada', '1.015 km NEDC', 'byd-ti7-web'),
        hecho('Consumo', '5,9 L/100 km', 'byd-ti7-web'),
        hecho('Carga', 'VTOL de 6,6 kW y cargador de pared de serie', 'byd-ti7-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '5.016 × 1.995 × 1.865 mm', 'byd-ti7-web'),
        hecho('Distancia entre ejes', '2.920 mm', 'byd-ti7-web'),
        hecho('Despeje', '190 mm', 'byd-ti7-web'),
        hecho('Baúl', '890 L y 1.813 L', 'byd-ti7-web'),
        hecho('Suspensión', 'Doble horquilla adelante y multibrazo atrás, con DiSus-C', 'byd-ti7-web'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '7', 'byd-ti7-web'),
        hecho('Pantallas', '15,6 y 10,25 pulgadas', 'byd-ti7-web'),
        hecho('Audio', '14 parlantes y carga inalámbrica de 50 W', 'byd-ti7-web'),
        hecho('Asistencias', 'DiPilot 5', 'byd-ti7-web'),
      ]),
    ],
    conflictos: [],
    pendientes: ['El comunicado no pone nombre comercial a cada versión. Se publican los dos extremos del rango.'],
    precios: [
      precio({
        version: 'DM-p',
        lista: 59990,
        fechaLista: 'no explicitada',
        vigencia: 'Precio de lanzamiento publicado el 16/10/2026. El comunicado seguía online el 18/12/2026 y no imprime un vencimiento.',
        fuenteId: 'byd-ti7-web',
        estado: 'observado-sin-vencimiento',
      }),
      precio({
        version: 'DM-p con más equipamiento',
        lista: 62990,
        fechaLista: 'no explicitada',
        vigencia: 'Tope del rango de lanzamiento publicado el 16/10/2026.',
        fuenteId: 'byd-ti7-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion: 'SUV híbrido enchufable DM-p, con 354 CV, tracción integral y batería de 26,6 kWh.',
      combustible: 'Híbrido enchufable (DM-p)',
      transmision: 'Híbrida DM-p',
      categoria: 'SUV grande',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 59990 },
      especificaciones: {
        motor: '1.5 turbo y dos motores eléctricos',
        potencia: '354 CV y 630 Nm',
        traccion: 'Integral',
        capacidad_tanque: PEND,
        peso: PEND,
      },
      caracteristicas: [
        'DM-p de 354 CV y 630 Nm, con tracción integral',
        'Batería de 26,6 kWh y 115 km eléctricos NEDC',
        '7 airbags y pantallas de 15,6 y 10,25 pulgadas',
      ],
      anioNota: anio,
    }),
  }),
];
