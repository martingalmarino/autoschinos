import { CONSULTA_FECHA_ALTA_2612 } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, PEND, precio, seccion } from './helpers';

const x70 = fuente('lifan-x70', 'Novedad del importador: X70', 'https://www.famly.com.ar/site/novedad/35', 'historica', '5/7/2018', 'No acredita airbags laterales ni MY2025.');
const my1 = fuente('lifan-myway-17', 'Novedad del importador: Myway', 'https://www.famly.com.ar/site/novedad/29', 'historica', '2017');
const my2 = fuente('lifan-myway-18', 'Novedad del importador: Myway AT', 'https://www.famly.com.ar/site/novedad/39', 'historica', '2018', 'Agrega AT5. La garantía cambió entre comunicaciones y no se unifica.');
const mamut = fuente('kyc-mamut', 'Novedad del importador: Mamut', 'https://www.famly.com.ar/site/novedad/54', 'historica', '5/11/2019', 'Marca KYC. No respalda el diésel de 190 HP ni la tracción 4x4.');
const consultar = 'Consultar precio. Sin precio actual trazable.';
const mamutPdf = fuente(
  'kyc-mamut-pdf',
  'Ficha técnica KYC Mamut',
  'https://kyc.com.ar/wp-content/uploads/2026/10/KYC-Mamut-Ficha-Tecnica.pdf',
  'primaria',
  'PDF oficial KYC, octubre 2026',
  'Motor nafta 1.6 de 122 CV, caja manual de 5 marchas. Medidas y peso bruto por versión.',
  CONSULTA_FECHA_ALTA_2612
);
const mamutCs = fuente(
  'kyc-mamut-cs',
  'KYC Mamut Cabina Simple Dual',
  'https://kyc.com.ar/modelos/mamut-cabina-simple-dual/',
  'primaria',
  'Consultado el 26/12/2026',
  'Precio sugerido $36.600.000.',
  CONSULTA_FECHA_ALTA_2612
);
const mamutCd = fuente(
  'kyc-mamut-cd',
  'KYC Mamut Cabina Doble',
  'https://kyc.com.ar/modelos/mamut-cabina-doble/',
  'primaria',
  'Consultado el 26/12/2026',
  'Precio sugerido $38.200.000. La página dice 4 pasajeros; la ficha PDF dice 5.',
  CONSULTA_FECHA_ALTA_2612
);
const mamutBox = fuente(
  'kyc-mamut-box',
  'KYC Mamut Box Refrigerado Dual',
  'https://kyc.com.ar/modelos/mamut-box-refrigerado-dual/',
  'primaria',
  'Consultado el 26/12/2026',
  'Precio sugerido $52.700.000.',
  CONSULTA_FECHA_ALTA_2612
);

export const lifanSheets = [
  ficha({
    id: 'lifan-x70-2025',
    cobertura: 'historica',
    correspondencia:
      'Comunicación del importador del 5/7/2018: 2.0 de 140 CV, tracción delantera, MT5 o CVT. Dos airbags. No acredita laterales ni un MY2025. Se retiran tanque de 55 L y peso.',
    fuentes: [x70],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '2.0, 140 CV', 'lifan-x70', 'historico'),
        hecho('Tracción', 'Delantera', 'lifan-x70', 'historico'),
        hecho('Caja', 'Manual de 5 marchas o CVT', 'lifan-x70', 'historico'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Distancia entre ejes', '2.620 mm', 'lifan-x70', 'historico'),
        hecho('Neumáticos', '225/55 R18', 'lifan-x70', 'historico'),
      ]),
      seccion('chasis', 'Suspensión y frenos', [
        hecho('Suspensión', 'McPherson y trasera independiente de tres brazos', 'lifan-x70', 'historico'),
        hecho('Frenos', 'Discos en las cuatro ruedas', 'lifan-x70', 'historico'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags', '2', 'lifan-x70', 'historico'),
        hecho('Controles', 'ESP, ABS, EBD, TPMS e ISOFIX', 'lifan-x70', 'historico'),
      ]),
      seccion('confort', 'Confort', [
        hecho('Habitáculo', 'Cámara, sensores, MirrorLink, Bluetooth, crucero y ecocuero', 'lifan-x70', 'historico'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('De esa comunicación', '3 años o 100.000 km', 'lifan-x70', 'historico'),
      ]),
    ],
    conflictos: [],
    pendientes: ['Airbags laterales: la fuente no los acredita y no se niegan.', 'Tanque, peso y precio actual.'],
    precios: [],
    public: basePublic({
      descripcion:
        'SUV con motor 2.0 de 140 CV, caja manual o CVT y dos airbags.',
      combustible: 'Nafta',
      transmision: 'MT5 o CVT',
      precio: consultar,
      especificaciones: {
        motor: '2.0 nafta',
        potencia: '140 CV',
        traccion: 'Delantera',
        capacidad_tanque: PEND,
        peso: PEND,
      },
      caracteristicas: [
        'Fuente histórica del 5/7/2018',
        '2 airbags, ESP, ABS, EBD, TPMS e ISOFIX',
        'Garantía: 3 años o 100.000 km',
      ],
      anioNota: anioDe('comunicación del 5/7/2018'),
      avisoCorto: 'Dato de 2018. No se confirman airbags laterales.',
    }),
  }),
  ficha({
    id: 'lifan-myway-2025',
    cobertura: 'historica',
    correspondencia:
      'Fuentes de 2017 y 2018: 1.794 cm³, 132 CV a 6.000 rpm, nafta, manual de 5 marchas y tracción trasera. En 2018 se agrega automática de 5 marchas. Siete plazas y dos airbags. El climatizador bizona no está confirmado. La garantía no se unifica.',
    fuentes: [my1, my2],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Cilindrada', '1.794 cm³', 'lifan-myway-17', 'historico'),
        hecho('Potencia', '132 CV a 6.000 rpm', 'lifan-myway-17', 'historico'),
        hecho('Cajas', 'Manual de 5 marchas; automática de 5 desde la comunicación de 2018', 'lifan-myway-18', 'historico'),
        hecho('Tracción', 'Trasera', 'lifan-myway-17', 'historico'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Largo y ancho', '4.400 mm de largo y 1.760 mm de ancho', 'lifan-myway-17', 'historico'),
        hecho('Distancia entre ejes', '2.720 mm', 'lifan-myway-17', 'historico'),
        hecho('Baúl', '210 L con tres filas o 703 L con la tercera rebatida', 'lifan-myway-17', 'historico'),
        hecho('Neumáticos', '215/55 R17', 'lifan-myway-17', 'historico'),
        hecho('Plazas', '7', 'lifan-myway-17', 'historico'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags y controles', '2 airbags, ESP, ABS, EBD e ISOFIX', 'lifan-myway-17', 'historico'),
      ]),
    ],
    conflictos: [],
    pendientes: [
      'Alto, tanque y peso.',
      'Climatizador bizona: no confirmado.',
      'Garantía: cambió entre comunicaciones y no se asigna una sola.',
      'Precio actual.',
    ],
    precios: [],
    public: basePublic({
      descripcion:
        'SUV de siete plazas: motor de 1.794 cm³ y 132 CV, con tracción trasera. También hay caja automática de 5 marchas.',
      combustible: 'Nafta',
      transmision: 'MT5 o AT5 (AT desde 2018)',
      precio: consultar,
      especificaciones: {
        motor: '1.794 cm³',
        potencia: '132 CV a 6.000 rpm',
        traccion: 'Trasera',
        capacidad_tanque: PEND,
        peso: PEND,
      },
      caracteristicas: [
        '7 plazas, 2 airbags, ESP, ABS, EBD e ISOFIX',
        'Baúl de 210 L con tres filas o 703 L con la tercera rebatida',
      ],
      anioNota: anioDe('comunicaciones de 2017 y 2018'),
      avisoCorto: 'Dato histórico. El aire bizona no está confirmado.',
    }),
  }),
  ficha({
    id: 'lifan-mamut-2025',
    cobertura: 'integrada',
    correspondencia:
      'Las páginas y la ficha PDF vigentes de KYC publican un utilitario naftero 1.6 de 122 CV, caja manual de 5 marchas. La comunicación de 2019 decía 1.5 y 108 CV. No es una pickup Lifan diésel 4x4. La página de cabina simple llama peso en orden de marcha a 3.345 kg; la ficha PDF llama a esa cifra peso bruto. La cabina doble figura con 4 pasajeros en la página y con 5 en la ficha PDF.',
    fuentes: [mamutPdf, mamutCs, mamutCd, mamutBox, mamut],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Marca', 'KYC', 'kyc-mamut-pdf'),
        hecho('Motor', 'Nafta 1.6, 92 octanos', 'kyc-mamut-pdf'),
        hecho('Potencia', '122 CV', 'kyc-mamut-pdf'),
        hecho('Caja', 'Manual de 5 marchas + reversa', 'kyc-mamut-pdf'),
        hecho('Tanque', '45 L', 'kyc-mamut-pdf'),
      ]),
      seccion('dimensiones', 'Medidas por versión', [
        hecho('Cabina simple dual', '5.280 × 1.780 × 2.070 mm, distancia entre ejes 3.190 mm', 'kyc-mamut-pdf'),
        hecho('Cabina doble', '5.475 × 1.780 × 2.080 mm, distancia entre ejes 3.400 mm', 'kyc-mamut-pdf'),
        hecho('Box refrigerado dual', '5.280 × 1.780 × 2.660 mm, distancia entre ejes 3.190 mm', 'kyc-mamut-pdf'),
      ]),
      seccion('carga', 'Pesos y carga', [
        hecho('Peso bruto cabina simple dual', '3.345 kg', 'kyc-mamut-pdf'),
        hecho('Peso bruto cabina doble', '3.170 kg', 'kyc-mamut-pdf'),
        hecho('Peso bruto box refrigerado', '3.345 kg', 'kyc-mamut-pdf'),
        hecho('Carga cabina simple dual', '1.800 kg', 'kyc-mamut-pdf'),
        hecho('Carga cabina doble', '1.300 kg', 'kyc-mamut-pdf'),
        hecho('Carga box refrigerado', '1.500 kg y 9,5 m³', 'kyc-mamut-pdf'),
      ]),
      seccion('chasis', 'Chasis', [
        hecho('Frenos', 'Disco adelante y campana atrás', 'kyc-mamut-pdf'),
        hecho('Suspensión cabina simple y box', 'Eje rígido adelante y ballestas atrás', 'kyc-mamut-pdf'),
        hecho('Suspensión cabina doble', 'McPherson adelante y ballestas atrás', 'kyc-mamut-pdf'),
        hecho('Neumáticos', '185R14LT', 'kyc-mamut-pdf'),
      ]),
    ],
    conflictos: [
      'La comunicación de 2019 publicaba motor 1.5 de 108 CV. La ficha y las páginas vigentes publican 1.6 de 122 CV.',
      'La página de cabina simple llama peso en orden de marcha a 3.345 kg. La ficha PDF llama a esa cifra peso bruto.',
      'La página de cabina doble publica 4 pasajeros. La ficha PDF publica 5.',
    ],
    pendientes: [],
    precios: [
      precio({
        version: 'Cabina simple dual',
        moneda: 'ARS',
        lista: 36600000,
        fechaLista: 'no explicitada',
        vigencia: 'Precio sugerido publicado por KYC, consultado el 26/12/2026.',
        exclusiones: 'Precio sugerido no vinculante. El concesionario fija el precio final.',
        fuenteId: 'kyc-mamut-cs',
        estado: 'observado-sin-vencimiento',
      }),
      precio({
        version: 'Cabina doble',
        moneda: 'ARS',
        lista: 38200000,
        fechaLista: 'no explicitada',
        vigencia: 'Precio sugerido publicado por KYC, consultado el 26/12/2026.',
        exclusiones: 'Precio sugerido no vinculante. El concesionario fija el precio final.',
        fuenteId: 'kyc-mamut-cd',
        estado: 'observado-sin-vencimiento',
      }),
      precio({
        version: 'Box refrigerado dual',
        moneda: 'ARS',
        lista: 52700000,
        fechaLista: 'no explicitada',
        vigencia: 'Precio sugerido publicado por KYC, consultado el 26/12/2026.',
        exclusiones: 'Precio sugerido no vinculante. El concesionario fija el precio final.',
        fuenteId: 'kyc-mamut-box',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'Utilitario KYC con motor naftero 1.6 de 122 CV y caja manual de 5 marchas. Cabina simple dual, cabina doble y box refrigerado.',
      combustible: 'Nafta',
      transmision: 'Manual 5 velocidades',
      categoria: 'Utilitario',
      precio: 'ARS 36.600.000 — cabina simple dual, precio sugerido publicado por KYC.',
      precioOrden: { moneda: 'ARS', monto: 36600000 },
      especificaciones: {
        motor: '1.6 nafta',
        potencia: '122 CV',
        traccion: PEND,
        capacidad_tanque: '45 L',
        peso: '3.345 kg de peso bruto en cabina simple dual',
      },
      caracteristicas: [
        'Cabina simple dual 1.800 kg; doble 1.300 kg; box refrigerado 1.500 kg',
        'Tanque de 45 litros',
        'Frenos de disco adelante y campana atrás',
      ],
      anioNota: anioDe('ficha técnica KYC de octubre 2026 y páginas de modelo consultadas el 26/12/2026'),
    }),
  }),
];
