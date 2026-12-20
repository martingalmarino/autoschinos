import { CONSULTA_FECHA_DIC } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, PEND, precio, seccion, SIN_TANQUE } from './helpers';

const mg3 = fuente(
  'mg3-ice',
  'Ficha técnica New MG 3',
  'https://d32t3vbefah0xk.cloudfront.net/AR/brochure/new-mg-3_2025.pdf',
  'primaria',
  'PDF oficial enlazado desde MG Motor Argentina, consultado el 20/12/2026',
  'Luxury naftera: 1.498 cm³, 114 HP, CVT y 4.120 × 1.799 × 1.501 mm. El diagrama rotula mal ancho y alto: se usa la tabla.',
  '2026-12-20'
);
const zs = fuente(
  'mg-zs-prensa',
  'Cobertura Expo Auto Chino',
  'https://automundo.com.ar/expo-auto-chino-2026-autos-lanzamientos-novedades/',
  'prensa',
  '2/10/2026',
  'Distingue Comfort ICE y Luxury ICE. No autoriza a completar el naftero con el PDF del ZS Hybrid+.'
);
const cyber = fuente(
  'mg-cyber',
  'Ficha Cyberster de concesionario',
  'https://www.mgdrive.com.ar/wp-content/uploads/2026/01/mg-cyberster.pdf',
  'secundaria',
  'PDF de ruta enero 2026, GT AWD',
  'mgargentina.ar devolvió 403. No se extrajeron potencia ni tiempos de carga.'
);

const mgWeb = fuente(
  'mg-oficial',
  'MG Motor Argentina',
  'https://www.mgargentina.ar/',
  'primaria',
  'Consultado el 16/12/2026',
  'Precios desde, en dólares.',
  CONSULTA_FECHA_DIC
);

const zsPdf = fuente(
  'mg-zs-pdf',
  'Ficha técnica New MG ZS',
  'https://d32t3vbefah0xk.cloudfront.net/AR/brochure/new-mg-zs.pdf',
  'primaria',
  '25/11/2026',
  'PDF oficial del 25/11/2026. Comfort 114 HP y Luxury 168 HP, caja CVT, tracción delantera y tanque de 55 L.',
  CONSULTA_FECHA_DIC
);

const zsWeb = fuente(
  'mg-zs-web',
  'MG Motor Argentina',
  'https://www.mgargentina.ar/model/NEW-MG-ZS',
  'primaria',
  '18/12/2026',
  'La página publica el precio desde, en dólares.',
  CONSULTA_FECHA_DIC
);

const zsHevPdf = fuente(
  'mg-zs-hev-pdf',
  'Ficha técnica MG ZS Hybrid+',
  'https://d32t3vbefah0xk.cloudfront.net/AR/brochure/mg-zs-hev.pdf',
  'primaria',
  '25/11/2026',
  'PDF oficial del 25/11/2026. Sistema de 191 HP, caja AT3, tanque de 41 L y batería de 1,83 kWh.',
  CONSULTA_FECHA_DIC
);

const zsHevWeb = fuente(
  'mg-zs-hev-web',
  'MG Motor Argentina',
  'https://www.mgargentina.ar/model/MG-ZS-HEV',
  'primaria',
  '18/12/2026',
  'Comfort USD 27.500 y Luxury USD 29.900. Precios de lista, en dólares.',
  CONSULTA_FECHA_DIC
);

const zsHevAutocosmos = fuente(
  'mg-zs-hev-autocosmos',
  'Autocosmos',
  'https://www.autocosmos.com.ar/catalogo/vigente/mg/zs-hev',
  'secundaria',
  '18/12/2026',
  'Catálogo vigente: Comfort u$s 27.500 y Luxury u$s 29.900.',
  CONSULTA_FECHA_DIC
);

const condiciones = 'Sin condiciones comerciales completas. No es un presupuesto cerrado.';
const mgDesde =
  'Consultado el 16 de diciembre de 2026. Precio desde, en dólares.';

export const mgSheets = [
  ficha({
    id: 'mg-3-2025',
    cobertura: 'integrada',
    correspondencia:
      'PDF oficial de MG Motor Argentina, Luxury naftera: 1.498 cm³, 114 HP, 142 Nm, CVT y 4.120 × 1.799 × 1.501 mm. No es el MG 3 Hybrid.',
    fuentes: [mg3, zs, mgWeb],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Cilindrada', '1.498 cm³', 'mg3-ice'),
        hecho('Potencia', '114 HP', 'mg3-ice'),
        hecho('Torque', '142 Nm', 'mg3-ice'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'CVT', 'mg3-ice'),
        hecho('Tracción', 'Delantera', 'mg3-ice'),
        hecho('Tanque', '45 L', 'mg3-ice'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.120 × 1.799 × 1.501 mm', 'mg3-ice'),
        hecho('Distancia entre ejes', '2.570 mm', 'mg3-ice'),
        hecho('Baúl', '241 L', 'mg3-ice'),
        hecho('Peso', '1.237 kg', 'mg3-ice'),
        hecho('Neumáticos', '195/55 R16', 'mg3-ice'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags y ESP', '6 airbags y ESP', 'mg3-ice'),
        hecho('ADAS', 'ACC, LDWS, FCW y LKA', 'mg3-ice'),
      ]),
      seccion('confort', 'Confort', [
        hecho('Pantallas', 'Multimedia 10,25 pulgadas e instrumental de 7', 'mg3-ice'),
        hecho('Otros', 'Cámara 360° y techo solar', 'mg3-ice'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '6 años o 120.000 km', 'mg3-ice'),
      ]),
    ],
    conflictos: [],
    pendientes: ['Otras cajas distintas de la CVT de esta ficha Luxury.'],
    precios: [
      precio({
        version: 'MG3 ICE',
        lista: 21900,
        fechaLista: '2/10/2026',
        vigencia: 'Precio de prensa de esa fecha. ' + condiciones,
        fuenteId: 'mg-zs-prensa',
        estado: 'prensa-sin-condiciones',
      }),
      precio({
        version: 'MG 3',
        lista: 21900,
        fechaLista: 'no explicitada',
        vigencia: mgDesde,
        exclusiones: mgDesde,
        fuenteId: 'mg-oficial',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'Hatchback naftero Luxury: 1.498 cm³, 114 HP y CVT.',
      combustible: 'Nafta',
      transmision: 'CVT',
      precio:
        'USD 21.900 desde, MG Motor Argentina, consultado el 16/12/2026.',
      precioOrden: { moneda: 'USD', monto: 21900 },
      especificaciones: {
        motor: '1.498 cm³ (Luxury ICE 2026)',
        potencia: '114 HP',
        traccion: 'Delantera',
        capacidad_tanque: '45 L',
        peso: '1.237 kg',
      },
      caracteristicas: [
        '6 airbags, ESP, ACC, LDWS, FCW y LKA',
        'Pantalla de 10,25 pulgadas, cámara 360° y techo solar',
        'Garantía: 6 años o 120.000 km',
      ],
      anioNota: anioDe('PDF oficial New MG 3, Luxury naftera'),
      avisoCorto: 'Naftero Luxury. No usar datos del MG 3 Hybrid.',
    }),
  }),
  ficha({
    id: 'mg-zs-2025',
    cobertura: 'integrada',
    correspondencia:
      'PDF oficial del 25/11/2026: Comfort 1.498 cm³, 114 HP, 148 Nm y 1.295 kg; Luxury 1.498 cm³ turbo, 168 HP, 275 Nm y 1.390 kg. Las dos, nafta, CVT, tracción delantera y tanque de 55 L. El precio desde es el de la página del modelo.',
    fuentes: [zsPdf, zsWeb],
    secciones: [
      seccion('motor', 'Motores', [
        hecho('Comfort', '4 cilindros, 1.498 cm³, 114 HP y 148 Nm', 'mg-zs-pdf'),
        hecho('Luxury', '4 cilindros turbo, 1.498 cm³, 168 HP y 275 Nm', 'mg-zs-pdf'),
        hecho('Combustible', 'Nafta', 'mg-zs-pdf'),
        hecho('Tanque', '55 L', 'mg-zs-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'CVT', 'mg-zs-pdf'),
        hecho('Tracción', 'Delantera', 'mg-zs-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.430 × 1.818 × 1.635 mm', 'mg-zs-pdf'),
        hecho('Distancia entre ejes', '2.610 mm', 'mg-zs-pdf'),
        hecho('Baúl', '443 L', 'mg-zs-pdf'),
        hecho('Peso', '1.295 kg Comfort y 1.390 kg Luxury', 'mg-zs-pdf'),
        hecho('Neumáticos', '215/55 R17 Comfort y 215/50 R18 Luxury', 'mg-zs-pdf'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags', '4 en Comfort y 6 en Luxury', 'mg-zs-pdf'),
      ]),
      seccion('confort', 'Confort', [
        hecho('Pantallas', 'Comfort: multimedia de 10,25 pulgadas. Luxury: 12,3 pulgadas', 'mg-zs-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '6 años o 120.000 km', 'mg-zs-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'MG ZS',
        lista: 24900,
        fechaLista: 'no explicitada',
        vigencia: 'Consultado el 18 de diciembre de 2026. Precio desde, en dólares.',
        exclusiones: 'Consultado el 18 de diciembre de 2026. Precio desde, en dólares.',
        fuenteId: 'mg-zs-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'SUV naftero con caja CVT: Comfort de 1.498 cm³ y 114 HP, y Luxury turbo de 168 HP.',
      combustible: 'Nafta',
      transmision: 'CVT',
      categoria: 'SUV compacto',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 24900 },
      especificaciones: {
        motor: 'Comfort 1.498 cm³ de 114 HP o Luxury turbo de 168 HP',
        potencia: '114 HP Comfort y 168 HP Luxury',
        traccion: 'Delantera',
        capacidad_tanque: '55 L',
        peso: '1.295 kg Comfort y 1.390 kg Luxury',
      },
      caracteristicas: [
        'Caja CVT, tracción delantera y tanque de 55 L',
        '4 airbags en Comfort y 6 en Luxury',
        'Garantía de 6 años o 120.000 km',
      ],
      aviso: 'Comfort ICE y Luxury ICE no se mezclan con el ZS Hybrid+.',
      anioNota: anioDe('PDF oficial del 25/11/2026'),
      avisoCorto: 'Comfort 114 HP y Luxury 168 HP, caja CVT.',
    }),
  }),
  ficha({
    id: 'mg-zs-hybrid-2026',
    cobertura: 'integrada',
    correspondencia:
      'PDF oficial del 25/11/2026: naftero 1.498 cm³ de 100 HP, eléctrico de 134 HP, 191 HP combinados, caja AT3, tanque de 41 L, batería de 1,83 kWh y peso de 1.420 kg. Precios de lista de la página del modelo, contrastados con Autocosmos.',
    fuentes: [zsHevPdf, zsHevWeb, zsHevAutocosmos],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Nafta', '4 cilindros, 1.498 cm³, 100 HP y 128 Nm', 'mg-zs-hev-pdf'),
        hecho('Eléctrico', '134 HP y 250 Nm', 'mg-zs-hev-pdf'),
        hecho('Combinado', '191 HP', 'mg-zs-hev-pdf'),
        hecho('Batería', '1,83 kWh', 'mg-zs-hev-pdf'),
        hecho('Tanque', '41 L', 'mg-zs-hev-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'AT3', 'mg-zs-hev-pdf'),
        hecho('Tracción', 'Delantera', 'mg-zs-hev-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.430 × 1.818 × 1.635 mm', 'mg-zs-hev-pdf'),
        hecho('Distancia entre ejes', '2.610 mm', 'mg-zs-hev-pdf'),
        hecho('Baúl', '443 L', 'mg-zs-hev-pdf'),
        hecho('Peso', '1.420 kg', 'mg-zs-hev-pdf'),
        hecho('Neumáticos', '215/55 R17 Comfort y 215/50 R18 Luxury', 'mg-zs-hev-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '6', 'mg-zs-hev-pdf'),
        hecho('Pantallas', 'Comfort: multimedia de 10,25 pulgadas. Luxury: 12,3 pulgadas y cámara 360°', 'mg-zs-hev-pdf'),
      ]),
      seccion('consumo', 'Consumo y prestaciones', [
        hecho('Consumo combinado', '4,9 L/100 km', 'mg-zs-hev-pdf'),
        hecho('0-100 km/h', '8,7 s', 'mg-zs-hev-pdf'),
        hecho('Velocidad máxima', '170 km/h', 'mg-zs-hev-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '6 años o 120.000 km', 'mg-zs-hev-pdf'),
        hecho('Batería', '7 años o 150.000 km', 'mg-zs-hev-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'Comfort',
        lista: 27500,
        fechaLista: 'no explicitada',
        vigencia: 'Consultado el 18 de diciembre de 2026. Precio de lista, en dólares.',
        exclusiones: 'Consultado el 18 de diciembre de 2026. Precio de lista, en dólares.',
        fuenteId: 'mg-zs-hev-web',
        estado: 'observado-sin-vencimiento',
      }),
      precio({
        version: 'Luxury',
        lista: 29900,
        fechaLista: 'no explicitada',
        vigencia: 'Consultado el 18 de diciembre de 2026. Precio de lista, en dólares.',
        exclusiones: 'Consultado el 18 de diciembre de 2026. Precio de lista, en dólares.',
        fuenteId: 'mg-zs-hev-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'SUV híbrido de 191 HP combinados, con naftero de 100 HP, motor eléctrico de 134 HP, caja AT3 y batería de 1,83 kWh.',
      combustible: 'Híbrido (HEV)',
      transmision: 'AT3',
      categoria: 'SUV compacto',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 27500 },
      especificaciones: {
        motor: '1.498 cm³ nafta de 100 HP y eléctrico de 134 HP',
        potencia: '191 HP combinados',
        traccion: 'Delantera',
        capacidad_tanque: '41 L',
        peso: '1.420 kg',
      },
      caracteristicas: [
        '191 HP combinados: naftero de 100 HP y eléctrico de 134 HP',
        'Caja AT3, tracción delantera y tanque de 41 L',
        'Batería de 1,83 kWh y consumo combinado de 4,9 L/100 km',
        '6 airbags y garantía de 6 años o 120.000 km',
      ],
      anioNota: anioDe('PDF oficial del 25/11/2026'),
    }),
  }),
  ficha({
    id: 'mg-4-2025',
    cobertura: 'pendiente',
    correspondencia:
      'No se confirmó ficha argentina de la variante publicada (tracción trasera, 170–204 HP, batería de 51–64 kWh). La cobertura local de octubre habla de un MG4 Urban como anticipo 2027, que no es ese producto. No se rellena con ficha europea. Esas cifras se retiran.',
    fuentes: [],
    secciones: [],
    conflictos: [],
    pendientes: [
      'Identificar la variante argentina y su ficha.',
      'El MG4 Urban anticipado para 2027 no se usa como sustituto.',
      'Precio.',
    ],
    precios: [],
    public: basePublic({
      descripcion:
        'Eléctrico publicado en el catálogo sin ficha argentina confirmada para la variante que mostraba la página. No se completó con datos europeos ni con el MG4 Urban.',
      combustible: 'Sin confirmar',
      transmision: 'Sin confirmar',
      precio: 'Consultar precio. Sin ficha local confirmada.',
      especificaciones: {
        motor: PEND,
        potencia: PEND,
        traccion: PEND,
        capacidad_tanque: SIN_TANQUE,
        peso: PEND,
      },
      caracteristicas: [],
      anioNota: anioDe('variante local sin ficha; no es el MG4 Urban anticipado para 2027'),
      avisoCorto: 'Sin ficha argentina. Se retiraron autonomía, batería y potencia.',
      aviso:
        'Se retiraron 170–204 HP, batería de 51–64 kWh, 450 km y tracción trasera porque no hay ficha argentina que los confirme. El MG4 Urban mencionado para 2027 es otro producto.',
    }),
  }),
  ficha({
    id: 'mg-cyberster-2025',
    cobertura: 'integrada',
    correspondencia:
      'PDF local GT AWD de concesionario: 375 kW, 725 Nm, batería de 77 kWh, 446 km WLTP y 0–100 en 3,7 s. Se retiran 536 HP, 500 km y 3,2 s. No hay tiempos de carga extraídos.',
    fuentes: [cyber, mgWeb],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Potencia', '375 kW', 'mg-cyber'),
        hecho('Torque', '725 Nm', 'mg-cyber'),
        hecho('Prestación', '0–100 km/h en 3,7 s', 'mg-cyber'),
      ]),
      seccion('ev', 'Batería', [
        hecho('Capacidad', '77 kWh', 'mg-cyber'),
        hecho('Autonomía', '446 km WLTP', 'mg-cyber'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.535 × 1.913 × 1.329 mm', 'mg-cyber'),
        hecho('Distancia entre ejes', '2.690 mm', 'mg-cyber'),
        hecho('Baúl', '249 L', 'mg-cyber'),
        hecho('Peso', '1.885 kg', 'mg-cyber'),
        hecho('Neumáticos', '245/40 R20 delante y 275/35 R20 detrás', 'mg-cyber'),
      ]),
      seccion('chasis', 'Frenos', [
        hecho('Frenos', 'Brembo delanteros y discos en las cuatro ruedas', 'mg-cyber'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags y ayudas', '6 airbags, ESP y ADAS', 'mg-cyber'),
      ]),
      seccion('confort', 'Confort', [
        hecho('Audio y visión', 'BOSE de 8 parlantes, cámara 360° y pantallas múltiples', 'mg-cyber'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '6 años o 120.000 km', 'mg-cyber'),
        hecho('Batería', '7 años o 150.000 km', 'mg-cyber'),
      ]),
    ],
    conflictos: [],
    pendientes: ['Potencia de carga y tiempos. El sitio del importador no pudo usarse (403).'],
    precios: [
      precio({
        version: 'MG Cyberster',
        lista: 130000,
        fechaLista: 'no explicitada',
        vigencia: mgDesde,
        exclusiones: mgDesde,
        fuenteId: 'mg-oficial',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'Roadster eléctrico GT de tracción integral: 375 kW, batería de 77 kWh, 446 km WLTP y 0 a 100 km/h en 3,7 segundos.',
      combustible: '100% Eléctrico',
      transmision: 'AWD',
      precio:
        'USD 130.000 desde, MG Motor Argentina, consultado el 16/12/2026.',
      precioOrden: { moneda: 'USD', monto: 130000 },
      especificaciones: {
        motor: 'Eléctrico, GT AWD',
        potencia: '375 kW',
        traccion: 'AWD',
        capacidad_tanque: SIN_TANQUE,
        peso: '1.885 kg',
      },
      caracteristicas: [
        '446 km WLTP y 0–100 en 3,7 s',
        '6 airbags, ESP, ADAS, Brembo y audio BOSE',
        'Garantía 6 años/120.000 km y batería 7 años/150.000 km',
      ],
      anioNota: anioDe('PDF GT AWD de enero 2026'),
      avisoCorto: '375 kW, 446 km WLTP y 3,7 s. Se retiraron 536 HP y 3,2 s.',
    }),
  }),
];
