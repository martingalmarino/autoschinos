import { CONSULTA_FECHA_DIC } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, PEND, precio, seccion } from './helpers';

const s2 = fuente(
  'jac-s2',
  'Folleto JAC S2',
  'https://jacargentina.com.ar/wp-content/uploads/2025/01/JACS2-FL-Folleto-digital-2025.pdf',
  'primaria',
  'El documento declara características de agosto de 2025; la ruta dice 2025/01',
  'Intelligent MT y Luxury CVT. Potencia en conflicto interno.'
);
const t8 = fuente(
  'jac-t8',
  'Folleto JAC T8 Intelligent',
  'https://jacargentina.com.ar/wp-content/uploads/2023/07/Folleto-digital-JACT8-Intelligent_opt.pdf',
  'primaria',
  'Marzo de 2023',
  'El sitio oficial sigue ofreciendo el folleto y la ficha técnica. No certifica un MY2024.'
);
const t8web = fuente(
  'jac-t8-web',
  'JAC Motors Argentina — JAC T8',
  'https://jacargentina.com.ar/modelos/jact8/',
  'primaria',
  'Consultado el 20/12/2026',
  'La página publica la JACT8 Intelligent 4x4 MT, USD 37.900 sugerido y USD 34.400 con bonificación rotulada agosto. El precio de lista es el sugerido, sin la bonificación.',
  '2026-12-20'
);
const x200 = fuente(
  'jac-x200',
  'Ficha técnica JAC X200',
  'https://jacargentina.com.ar/wp-content/uploads/2018/08/20251203_jacx200_fichatecnica.pdf',
  'primaria',
  'Archivo 20251203. La carpeta 2018/08 no es la fecha del contenido.',
  'Separa diésel Luxury y nafteras. No se mezclan.'
);
const x200web = fuente(
  'jac-x200-web',
  'Página oficial JAC X200',
  'https://jacargentina.com.ar/modelos/jacx200/',
  'primaria',
  'Página oficial vigente en la consulta',
  'Publica garantía de 5 años o 150.000 km.'
);
const lista = fuente(
  'jac-lista-mayo-2026',
  'Lista JAC reproducida por prensa',
  'https://autofans.com.ar/wp-content/uploads/2026/05/Lista-de-precios-JAC-P-MAYO.pdf',
  'secundaria',
  'Vigencia 1/5/2026',
  'Histórica respecto de noviembre 2026. IVA incluido excepto Tierra del Fuego. No incluye flete, seguro de transporte ni patentamiento. Aunque la tabla imprime $, el pie declara dólares.'
);

const jacWeb = fuente(
  'jac-modelos-20261216',
  'JAC Motors Argentina — Modelos',
  'https://jacargentina.com.ar/modelos/',
  'primaria',
  'Consultado el 16/12/2026',
  'Precio sugerido en dólares para la red de concesionarios.',
  CONSULTA_FECHA_DIC
);

const jacPrecioNota =
  'Lista con vigencia 1/5/2026. No está vigente por el solo hecho de consultar el 8/11/2026.';

const jacSugerido =
  'Consultado el 16 de diciembre de 2026. Precio sugerido en dólares para la red de concesionarios, que pacta el precio final con el cliente.';

export const jacSheets = [
  ficha({
    id: 'jac-s2-2025',
    cobertura: 'integrada',
    correspondencia:
      'Intelligent MT y Luxury CVT. La tabla dice 111 CV/83 kW y la portada 105 CV: no se publica el rango 105–113. Las llantas del folleto son 205/55 R16, no 17 pulgadas. El precio es la lista de mayo 2026, histórica.',
    fuentes: [s2, lista, jacWeb],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Cilindrada', '1.499 cm³', 'jac-s2'),
        hecho('Torque', '146 Nm entre 3.500 y 4.500 rpm', 'jac-s2'),
        hecho('Combustible', 'Nafta', 'jac-s2'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Cajas', 'Manual en Intelligent y CVT en Luxury', 'jac-s2'),
        hecho('Tracción', 'Delantera', 'jac-s2'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.153 × 1.750 × 1.568 mm', 'jac-s2'),
        hecho('Distancia entre ejes', '2.490 mm', 'jac-s2'),
        hecho('Baúl', '450 L', 'jac-s2'),
        hecho('Tanque', '42 L', 'jac-s2'),
        hecho('Peso', '1.155 kg', 'jac-s2'),
        hecho('Neumáticos', '205/55 R16', 'jac-s2'),
      ]),
      seccion('chasis', 'Suspensión y frenos', [
        hecho('Suspensión', 'McPherson y eje torsional', 'jac-s2'),
        hecho('Frenos', 'Discos ventilados y discos', 'jac-s2'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags', '2', 'jac-s2'),
        hecho('Estabilidad', 'ESP, HBA y HAC', 'jac-s2'),
      ]),
      seccion('confort', 'Confort', [
        hecho('Multimedia', 'Pantalla de 9 pulgadas, Android Auto y Apple CarPlay', 'jac-s2'),
        hecho('Conducción', 'Cámara, sensores, control de crucero y aire acondicionado', 'jac-s2'),
      ]),
    ],
    conflictos: [
      'Potencia: la tabla indica 111 CV / 83 kW a 6.000 rpm y la portada dice 105 CV. No se usa un rango.',
    ],
    pendientes: ['Garantía de esta edición: no está en el extracto del folleto.'],
    precios: [
      precio({
        version: 'S2 Intelligent MT',
        lista: 20900,
        fechaLista: '1/5/2026',
        vigencia: jacPrecioNota,
        exclusiones: 'IVA incluido excepto Tierra del Fuego. Sin flete, seguro de transporte ni patentamiento.',
        fuenteId: 'jac-lista-mayo-2026',
        estado: 'historico',
      }),
      precio({
        version: 'S2 Luxury CVT',
        lista: 22900,
        fechaLista: '1/5/2026',
        vigencia: jacPrecioNota,
        exclusiones: 'IVA incluido excepto Tierra del Fuego. Sin flete, seguro de transporte ni patentamiento.',
        fuenteId: 'jac-lista-mayo-2026',
        estado: 'historico',
      }),
      precio({
        version: 'S2',
        lista: 23900,
        fechaLista: 'no explicitada',
        vigencia: jacSugerido,
        exclusiones: jacSugerido,
        fuenteId: 'jac-modelos-20261216',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'SUV 1.5 con versión Intelligent manual y Luxury CVT.',
      combustible: 'Nafta',
      transmision: 'Manual (Intelligent) o CVT (Luxury)',
      precio:
        'USD 23.900 sugerido, fichas de JAC Motors Argentina consultadas el 16/12/2026. La lista del 1/5/2026 (Intelligent MT USD 20.900 y Luxury CVT USD 22.900) queda histórica.',
      precioOrden: { moneda: 'USD', monto: 23900 },
      especificaciones: {
        motor: '1.499 cm³',
        potencia: 'Sin cifra única',
        traccion: 'Delantera',
        capacidad_tanque: '42 L',
        peso: '1.155 kg',
      },
      caracteristicas: [
        '2 airbags, ESP, HBA y HAC',
        'Pantalla de 9 pulgadas con Android Auto y Apple CarPlay',
        'Cámara, sensores, crucero y aire acondicionado',
        'Neumáticos 205/55 R16',
      ],
      anioNota: anioDe('folleto que declara características de agosto de 2025'),
      avisoCorto: 'Potencia en conflicto dentro del folleto.',
    }),
  }),
  ficha({
    id: 'jac-t8-2024',
    cobertura: 'integrada',
    correspondencia:
      'El 20/12/2026 la página oficial de JAC Motors Argentina publica la JACT8 Intelligent 4x4 MT a USD 37.900 sugerido. El folleto y la ficha técnica siguen enlazados desde esa página. La potencia del folleto es 136 CV; la página dice 139 CV y no se publica un rango. El precio de mayo 2026 queda histórico.',
    fuentes: [t8, t8web, lista],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '2.0 diésel common rail, turbo, intercooler y DPF', 'jac-t8'),
        hecho('Potencia', '136 CV / 100 kW a 3.600 rpm', 'jac-t8'),
        hecho('Torque', '320 Nm entre 1.600 y 2.600 rpm', 'jac-t8'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'Manual de 6 marchas', 'jac-t8'),
        hecho('Tracción', '4x4', 'jac-t8-web'),
      ]),
      seccion('dimensiones', 'Dimensiones y caja', [
        hecho('Medidas', '5.325 × 1.880 × 1.830 mm', 'jac-t8'),
        hecho('Distancia entre ejes', '3.090 mm', 'jac-t8'),
        hecho('Tanque', '76 L', 'jac-t8'),
        hecho('Caja', '1.520 × 1.520 × 470 mm', 'jac-t8'),
        hecho('Carga', '900 kg', 'jac-t8-web'),
        hecho('Peso en vacío', '1.970 kg', 'jac-t8'),
        hecho('Neumáticos', '265/60 R18', 'jac-t8'),
      ]),
      seccion('chasis', 'Suspensión y frenos', [
        hecho('Suspensión', 'Doble horquilla y ballestas', 'jac-t8'),
        hecho('Frenos', 'Discos ventilados en ambos ejes', 'jac-t8'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags', '2', 'jac-t8'),
        hecho('Controles', 'ESC, ABS, HBA, BOS, EBD, HHC, TCS y VDC', 'jac-t8-web'),
      ]),
      seccion('confort', 'Confort', [
        hecho('Multimedia', 'Pantalla de 9 pulgadas, Android Auto, Apple CarPlay y cámara', 'jac-t8-web'),
        hecho('Acceso', 'Arranque sin llave y aire acondicionado', 'jac-t8'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '5 años o 150.000 km', 'jac-t8-web'),
      ]),
    ],
    conflictos: [
      'Potencia: el folleto indica 136 CV / 100 kW a 3.600 rpm y la página oficial dice 139 CV. Se publica la cifra del folleto, sin rango.',
    ],
    pendientes: ['Correspondencia de este folleto de 2023 con una unidad MY2024.'],
    precios: [
      precio({
        version: 'T8 Intelligent 4x4 MT',
        lista: 34900,
        fechaLista: '1/5/2026',
        vigencia: jacPrecioNota,
        exclusiones: 'IVA incluido excepto Tierra del Fuego. Sin flete, seguro de transporte ni patentamiento.',
        fuenteId: 'jac-lista-mayo-2026',
        estado: 'historico',
        nota: 'La lista es posterior al folleto de marzo 2023. No unifica año-modelo.',
      }),
      precio({
        version: 'T8 Intelligent 4x4 MT',
        lista: 37900,
        fechaLista: 'no explicitada',
        vigencia:
          'Consultado el 20 de diciembre de 2026. Precio sugerido en dólares para la red de concesionarios, que pacta el precio final con el cliente.',
        exclusiones:
          'Consultado el 20 de diciembre de 2026. Precio sugerido en dólares para la red de concesionarios, que pacta el precio final con el cliente.',
        fuenteId: 'jac-t8-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'Pick-up 4x4: 2.0 diésel de 136 CV y caja manual de 6 marchas.',
      combustible: 'Diésel',
      transmision: 'Manual 6 velocidades',
      precio:
        'USD 37.900 sugerido, página oficial de JAC Motors Argentina consultada el 20/12/2026. La lista del 1/5/2026 (Intelligent 4x4 MT USD 34.900) queda histórica.',
      precioOrden: { moneda: 'USD', monto: 37900 },
      especificaciones: {
        motor: '2.0 diésel turbo',
        potencia: '136 CV / 100 kW a 3.600 rpm',
        traccion: '4x4',
        capacidad_tanque: '76 L',
        peso: '1.970 kg en vacío',
      },
      caracteristicas: [
        '2 airbags y controles ESC, ABS, HBA, BOS, EBD, HHC, TCS y VDC',
        'Pantalla de 9 pulgadas, Android Auto, Apple CarPlay y cámara',
        'Garantía: 5 años o 150.000 km',
      ],
      anioNota: anioDe('folleto de marzo de 2023, que no certifica la etiqueta 2024'),
      avisoCorto: 'Potencia del folleto: 136 CV. La página oficial dice 139 CV.',
    }),
  }),
  ficha({
    id: 'jac-x200-2025',
    cobertura: 'integrada',
    correspondencia:
      'El documento separa diésel Luxury y nafteras nuevas. No se mezclan ni se mantiene un 2.8 ni 134 HP ni normas Euro de otro país. Las cabinas tienen medidas distintas. La lista de mayo queda por versión; el sugerido de diciembre 2026 es un solo USD 31.900.',
    fuentes: [x200, x200web, lista, jacWeb],
    secciones: [
      seccion('motor', 'Motores', [
        hecho('Diésel', '2.0, 136 CV / 100 kW, 285 Nm entre 2.200 y 2.600 rpm, manual de 6 marchas', 'jac-x200'),
        hecho('Nafta', '2.0, 150 CV / 110 kW, 196 Nm entre 3.000 y 4.500 rpm, manual de 5 marchas', 'jac-x200'),
      ]),
      seccion('dimensiones', 'Dimensiones y capacidades', [
        hecho('Cabina simple caja standard', '5.235 mm de largo, distancia entre ejes 2.640 mm', 'jac-x200'),
        hecho('Cabina simple caja larga', '5.700 mm de largo', 'jac-x200'),
        hecho('Cabina doble', 'Largo de chasis 5.605 mm, distancia entre ejes 3.000 mm', 'jac-x200'),
        hecho('Ancho y alto', '1.750 mm de ancho y 1.955 mm de alto total sin carga', 'jac-x200'),
        hecho('Tanque', '65 L', 'jac-x200'),
        hecho('Carga', '1.500 kg', 'jac-x200'),
      ]),
      seccion('chasis', 'Frenos y neumáticos', [
        hecho('Frenos', 'Discos delanteros y tambores traseros', 'jac-x200'),
        hecho('Neumáticos', '195/70 R15C delante y 155R13C atrás', 'jac-x200'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags', '2', 'jac-x200'),
        hecho('Frenos', 'ABS', 'jac-x200'),
        hecho('Estacionamiento', 'Sensores', 'jac-x200'),
      ]),
      seccion('confort', 'Confort', [
        hecho('Habitáculo', 'Aire acondicionado, Bluetooth, control de crucero y conductor calefaccionado', 'jac-x200'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '5 años o 150.000 km en la web oficial', 'jac-x200-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'X200 cabina simple nafta',
        lista: 24700,
        fechaLista: '1/5/2026',
        vigencia: jacPrecioNota,
        exclusiones: 'IVA incluido excepto Tierra del Fuego. Sin flete, seguro de transporte ni patentamiento.',
        fuenteId: 'jac-lista-mayo-2026',
        estado: 'historico',
      }),
      precio({
        version: 'X200 cabina doble nafta',
        lista: 25500,
        fechaLista: '1/5/2026',
        vigencia: jacPrecioNota,
        exclusiones: 'IVA incluido excepto Tierra del Fuego. Sin flete, seguro de transporte ni patentamiento.',
        fuenteId: 'jac-lista-mayo-2026',
        estado: 'historico',
      }),
      precio({
        version: 'X200 cabina simple diésel',
        lista: 31500,
        fechaLista: '1/5/2026',
        vigencia: jacPrecioNota,
        exclusiones: 'IVA incluido excepto Tierra del Fuego. Sin flete, seguro de transporte ni patentamiento.',
        fuenteId: 'jac-lista-mayo-2026',
        estado: 'historico',
      }),
      precio({
        version: 'X200',
        lista: 31900,
        fechaLista: 'no explicitada',
        vigencia: jacSugerido,
        exclusiones: jacSugerido,
        fuenteId: 'jac-modelos-20261216',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'Utilitario con dos mecánicas: diésel 2.0 de 136 CV y manual de 6 marchas, o nafta 2.0 de 150 CV y manual de 5 marchas.',
      combustible: 'Nafta / Diésel',
      transmision: 'MT6 diésel o MT5 nafta, según versión',
      precio:
        'USD 31.900 sugerido, fichas de JAC Motors Argentina consultadas el 16/12/2026. La lista del 1/5/2026 queda histórica.',
      precioOrden: { moneda: 'USD', monto: 31900 },
      especificaciones: {
        motor: 'Diésel 2.0 o nafta 2.0, según versión',
        potencia: '136 CV diésel / 150 CV nafta',
        traccion: PEND,
        capacidad_tanque: '65 L',
        peso: PEND,
      },
      caracteristicas: [
        'Carga de 1.500 kg',
        '2 airbags, ABS y sensores',
        'Aire acondicionado, Bluetooth, crucero y asiento del conductor calefaccionado',
        'Garantía publicada en la web: 5 años o 150.000 km',
      ],
      anioNota: anioDe('ficha cuyo archivo se llama 20251203; la carpeta 2018 no fecha el contenido'),
      avisoCorto: 'Hay versión nafta y diésel.',
    }),
  }),
];
