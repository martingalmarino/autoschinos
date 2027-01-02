import { CONSULTA_FECHA_ALTA } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, PEND, precio, seccion, SIN_TANQUE } from './helpers';

const C = CONSULTA_FECHA_ALTA;
const anio = anioDe('documentación oficial consultada el 20/12/2026');

const mg3HevPdf = fuente(
  'mg-3-hev-pdf',
  'Ficha técnica MG3 Hybrid+',
  'https://d32t3vbefah0xk.cloudfront.net/AR/brochure/mg-3-hev.pdf',
  'primaria',
  'PDF oficial enlazado desde MG Motor Argentina',
  'Nafta 1.495 cm³ de 100 HP, combinado 191 HP, caja AT3, tanque de 36 L y batería de 1,83 kWh. El folleto publica las potencias en HP y kW.',
  C
);
const mg3HevWeb = fuente(
  'mg-3-hev-web',
  'MG Motor Argentina — MG 3 Hybrid',
  'https://www.mgargentina.ar/modelo/mg3',
  'primaria',
  '02/01/2027',
  'Desde USD 25.900. La página lista la versión Luxury y publica 7 airbags y 425 Nm combinados.',
  C
);
const mgHsPdf = fuente(
  'mg-hs-hev-pdf',
  'Ficha técnica MG HS Hybrid+',
  'https://d32t3vbefah0xk.cloudfront.net/AR/brochure/mg-hs-hev.pdf',
  'primaria',
  'PDF oficial enlazado desde MG Motor Argentina',
  '1.496 cm³ turbo de 140 HP, combinado 221 HP y 340 Nm, tanque de 55 L y batería de 1,8 kWh. El folleto publica garantía de 6 años o 120.000 km y de batería HEV de 7 años o 140.000 km.',
  C
);
const mgHsWeb = fuente(
  'mg-hs-hev-web',
  'MG Motor Argentina — MG HS Hybrid',
  'https://www.mgargentina.ar/modelo/mg-hs',
  'primaria',
  '20/12/2026',
  'Precio desde USD 33.900. La página nombra al modelo MG HS Hybrid+.',
  C
);
const boxWeb = fuente(
  'dongfeng-box-web',
  'Dongfeng Argentina — BOX',
  'https://www.dongfengmotors.com.ar/box/',
  'primaria',
  '20/12/2026',
  'Precio sugerido USD 24.990, 310 km WLTC y carga del 30 % al 80 % en 30 minutos.',
  C
);
const boxPdf = fuente(
  'dongfeng-box-pdf',
  'Ficha técnica Dongfeng BOX',
  'https://www.dongfengmotors.com.ar/wp-content/uploads/2026/04/Ficha-te%CC%81cnica-Dongfeng-BOX.pdf',
  'primaria',
  'PDF oficial de Dongfeng Argentina',
  '4.020 × 1.810 × 1.570 mm, 70 kW / 95 CV, batería LFP de 43,9 kWh y 310 km WLTC.',
  C
);
const boxLegales = fuente(
  'dongfeng-box-legales',
  'Legales de modelos Dongfeng Argentina',
  'https://www.dongfengmotors.com.ar/legales-modelos/',
  'primaria',
  '20/12/2026',
  'Lista sugerida válida hasta el 31/01/2027 inclusive. BOX 430 USD 24.990. Garantía de tren de potencia 8 años o 200.000 km y de vehículo 5 años o 150.000 km.',
  C
);
const ora5Web = fuente(
  'ora-5-web',
  'GWM Argentina — ORA 5',
  'https://gwm.com.ar/modelos/ora-5',
  'primaria',
  '20/12/2026',
  'Precio USD 30.990. Garantía de 8 años o 150.000 km.',
  C
);
const ora5Pdf = fuente(
  'ora-5-pdf',
  'Ficha técnica ORA 5 HEV',
  'https://gwm.com.ar/FT-ORA-05.pdf',
  'primaria',
  'PDF oficial de GWM Argentina',
  'Híbrido autorrecargable, 223 CV y 476 Nm combinados, 4.471 × 1.833 × 1.641 mm.',
  C
);
const jacWeb = fuente(
  'jac-e30x-web',
  'JAC Argentina — EV 30X',
  'https://jacargentina.com.ar/modelos/jacev-30x/',
  'primaria',
  '20/12/2026',
  'La página nombra EV 30X. No publica un precio de lista. Garantía de 6 años o 150.000 km y batería de 8 años o 150.000 km.',
  C
);
const jacPdf = fuente(
  'jac-e30x-pdf',
  'Ficha técnica JAC EV 30X',
  'https://jacargentina.com.ar/wp-content/uploads/2025/11/20250922_jac_ev30x_fichatecnica.pdf',
  'primaria',
  'PDF oficial de JAC Argentina',
  '4.025 × 1.770 × 1.560 mm, 100 kW / 135 CV, batería LFP de 41 kWh.',
  C
);
const jmevWeb = fuente(
  'jmev-easy-3-web',
  'JMEV Argentina — Easy 3',
  'https://jmevargentina.com.ar/modelos/easy-3',
  'primaria',
  '20/12/2026',
  'Precio sugerido USD 17.900.',
  C
);
const jmevPdf = fuente(
  'jmev-easy-3-pdf',
  'Ficha técnica JMEV Easy 3',
  'https://jmevargentina.com.ar/FT-Easy-3.pdf',
  'primaria',
  'PDF oficial de JMEV Argentina',
  '3.720 × 1.640 × 1.535 mm, 50 kW / 68 CV, batería de 30,24 kWh y 330 km CLTC.',
  C
);

const publicado = 'Consultado el 20 de diciembre de 2026. Precio publicado por la marca, en dólares.';
const publicadoMg3Hev = 'Consultado el 2 de enero de 2027. Precio publicado por la marca, en dólares.';

export const altaDiciembreSheets = [
  ficha({
    id: 'mg-3-hybrid-2026',
    cobertura: 'integrada',
    correspondencia:
      'PDF oficial MG3 Hybrid+: nafta 1.495 cm³ de 100 HP y 128 Nm, eléctrico de 134 kW y 250 Nm, combinado 191 HP, AT3, tanque de 36 L y batería de 1,83 kWh. La página publica Luxury USD 25.900.',
    fuentes: [mg3HevPdf, mg3HevWeb],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Nafta', '1.495 cm³, 4 cilindros, 100 HP / 75 kW y 128 Nm', 'mg-3-hev-pdf'),
        hecho('Eléctrico', '134 kW y 250 Nm', 'mg-3-hev-pdf'),
        hecho('Combinado', '191 HP', 'mg-3-hev-pdf'),
        hecho('Torque combinado', '425 Nm', 'mg-3-hev-web'),
        hecho('Batería', '1,83 kWh', 'mg-3-hev-pdf'),
        hecho('Tanque', '36 L', 'mg-3-hev-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'AT3', 'mg-3-hev-pdf'),
        hecho('Tracción', 'Delantera', 'mg-3-hev-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.113 × 1.797 × 1.502 mm', 'mg-3-hev-pdf'),
        hecho('Distancia entre ejes', '2.570 mm', 'mg-3-hev-pdf'),
        hecho('Baúl', '293 L', 'mg-3-hev-pdf'),
        hecho('Peso', '1.298 kg Comfort y 1.308 kg Luxury', 'mg-3-hev-pdf'),
        hecho('Neumáticos', '195/55 R16', 'mg-3-hev-pdf'),
      ]),
      seccion('consumo', 'Consumo y prestaciones', [
        hecho('Consumo combinado', '4,4 L/100 km', 'mg-3-hev-pdf'),
        hecho('0-100 km/h', '8 s', 'mg-3-hev-pdf'),
        hecho('Velocidad máxima', '170 km/h', 'mg-3-hev-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '6 en la ficha técnica; la página del modelo publica 7', 'mg-3-hev-pdf'),
        hecho('Asistencias', 'ESP, AEB, FCW, ACC, LKA, LDWS, ELK, TJA y SAS; LCA, RCTA y BLIS en Luxury', 'mg-3-hev-pdf'),
        hecho('Pantallas', 'Instrumental de 7 pulgadas y multimedia de 10,25 con Android Auto y Apple CarPlay', 'mg-3-hev-pdf'),
        hecho('Cámara', 'Trasera en Comfort y 360° en Luxury', 'mg-3-hev-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '6 años o 120.000 km', 'mg-3-hev-pdf'),
        hecho('Batería', '7 años o 150.000 km', 'mg-3-hev-pdf'),
      ]),
    ],
    conflictos: ['La ficha técnica publica 6 airbags y la página del modelo publica 7.'],
    pendientes: [],
    precios: [
      precio({
        version: 'Comfort',
        lista: 23500,
        fechaLista: '20/12/2026',
        vigencia: 'Consultado el 20 de diciembre de 2026. Precio publicado por la marca, en dólares.',
        exclusiones: 'Consultado el 20 de diciembre de 2026. Precio publicado por la marca, en dólares.',
        fuenteId: 'mg-3-hev-web',
        estado: 'historico',
      }),
      precio({
        version: 'Luxury',
        lista: 25900,
        fechaLista: 'no explicitada',
        vigencia: publicadoMg3Hev,
        exclusiones: publicadoMg3Hev,
        fuenteId: 'mg-3-hev-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'Hatchback híbrido: 191 HP combinados, caja AT3, batería de 1,83 kWh y baúl de 293 litros.',
      combustible: 'Híbrido (HEV)',
      transmision: 'AT3',
      categoria: 'Hatchback compacto',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 25900 },
      especificaciones: {
        motor: '1.495 cm³ nafta e híbrido',
        potencia: '191 HP combinados',
        traccion: 'Delantera',
        capacidad_tanque: '36 L',
        peso: '1.298 kg Comfort y 1.308 kg Luxury',
      },
      caracteristicas: [
        'Híbrido de 191 HP combinados y caja AT3',
        'Batería de 1,83 kWh y tanque de 36 L',
        'Baúl de 293 litros y garantía de 6 años o 120.000 km',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'mg-hs-hybrid-2026',
    cobertura: 'integrada',
    correspondencia:
      'PDF oficial MG HS Hybrid+: 1.496 cm³ turbo de 140 HP y 230 Nm, eléctrico de 135 kW, combinado 221 HP y 340 Nm, tanque de 55 L y batería de 1,8 kWh. La página publica desde USD 33.900.',
    fuentes: [mgHsPdf, mgHsWeb],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Nafta', '1.496 cm³ turbo, 4 cilindros, 140 HP y 230 Nm', 'mg-hs-hev-pdf'),
        hecho('Eléctrico', '135 kW', 'mg-hs-hev-pdf'),
        hecho('Combinado', '221 HP y 340 Nm', 'mg-hs-hev-pdf'),
        hecho('Batería', '1,8 kWh', 'mg-hs-hev-pdf'),
        hecho('Tanque', '55 L', 'mg-hs-hev-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'Automática', 'mg-hs-hev-pdf'),
        hecho('Tracción', 'Delantera', 'mg-hs-hev-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.670 × 1.890 × 1.663 mm', 'mg-hs-hev-pdf'),
        hecho('Distancia entre ejes', '2.765 mm', 'mg-hs-hev-pdf'),
        hecho('Baúl', '441 L', 'mg-hs-hev-pdf'),
        hecho('Peso', '1.690 kg', 'mg-hs-hev-pdf'),
        hecho('Llantas', '19 pulgadas', 'mg-hs-hev-pdf'),
      ]),
      seccion('consumo', 'Consumo y prestaciones', [
        hecho('Consumo combinado', '5,5 L/100 km', 'mg-hs-hev-pdf'),
        hecho('0-100 km/h', '7,9 s', 'mg-hs-hev-pdf'),
        hecho('Velocidad máxima', '190 km/h', 'mg-hs-hev-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '6: 2 frontales, 2 laterales y 2 de cortina', 'mg-hs-hev-pdf'),
        hecho('Asistencias', 'MG Pilot: FCW, RCW, LDWS, BLIS, TJA, ACC con Stop & Go, IHC, AEB, ELKA, SAS y LKA', 'mg-hs-hev-pdf'),
        hecho('Pantallas', 'Instrumental y multimedia de 12,3 pulgadas, con Android Auto y Apple CarPlay inalámbricos', 'mg-hs-hev-pdf'),
        hecho('Otros', 'Cámara 360°, techo panorámico, portón trasero eléctrico y cargador inalámbrico', 'mg-hs-hev-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '6 años o 120.000 km', 'mg-hs-hev-pdf'),
        hecho('Batería HEV', '7 años o 140.000 km', 'mg-hs-hev-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'MG HS Hybrid',
        lista: 33900,
        fechaLista: 'no explicitada',
        vigencia: publicado,
        exclusiones: publicado,
        fuenteId: 'mg-hs-hev-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'SUV híbrido: 221 HP y 340 Nm combinados, batería de 1,8 kWh, tanque de 55 L y baúl de 441 litros.',
      combustible: 'Híbrido (HEV)',
      transmision: 'Automática',
      categoria: 'SUV mediano',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 33900 },
      especificaciones: {
        motor: '1.496 cm³ turbo e híbrido',
        potencia: '221 HP y 340 Nm combinados',
        traccion: 'Delantera',
        capacidad_tanque: '55 L',
        peso: '1.690 kg',
      },
      caracteristicas: [
        'Híbrido de 221 HP y 340 Nm combinados',
        'Batería de 1,8 kWh y consumo combinado de 5,5 L/100 km',
        '6 airbags, pantallas de 12,3 pulgadas y baúl de 441 litros',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'dongfeng-box-430-2026',
    cobertura: 'integrada',
    correspondencia:
      'Ficha oficial del BOX: 4.020 × 1.810 × 1.570 mm, 70 kW / 95 CV, batería LFP de 43,9 kWh y 310 km WLTC. La lista sugerida publica USD 24.990 hasta el 31/01/2027.',
    fuentes: [boxPdf, boxWeb, boxLegales],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Sincrónico de imanes permanentes, delantero, 70 kW / 95 CV', 'dongfeng-box-pdf'),
        hecho('Tracción', 'Delantera', 'dongfeng-box-pdf'),
        hecho('Modos de conducción', 'Sport, Economy y Comfort', 'dongfeng-box-pdf'),
      ]),
      seccion('ev', 'Batería y carga', [
        hecho('Batería', 'LFP de 43,9 kWh, refrigerada por aire', 'dongfeng-box-pdf'),
        hecho('Autonomía', '310 km WLTC', 'dongfeng-box-pdf'),
        hecho('Carga alterna', '6,6 kW, toma Type 2', 'dongfeng-box-pdf'),
        hecho('Carga continua', 'Conector CCS2, de 30 a 80 % en 30 min', 'dongfeng-box-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.020 × 1.810 × 1.570 mm', 'dongfeng-box-pdf'),
        hecho('Distancia entre ejes', '2.663 mm', 'dongfeng-box-pdf'),
        hecho('Peso', '1.582 kg', 'dongfeng-box-pdf'),
        hecho('Neumáticos', '215/55 R17', 'dongfeng-box-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', 'Frontales, laterales delanteros y de cortina', 'dongfeng-box-pdf'),
        hecho('Asistencias', 'FCW, AEB, ACC, LDW, LKA, TJA, HWA, DMS e IHBC', 'dongfeng-box-pdf'),
        hecho('Cámaras', 'Vista panorámica 360° y radar trasero', 'dongfeng-box-pdf'),
        hecho('Pantallas', 'Multimedia de 12 pulgadas y cuadro digital de 5 pulgadas', 'dongfeng-box-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '5 años o 150.000 km', 'dongfeng-box-legales'),
        hecho('Tren de potencia', '8 años o 200.000 km', 'dongfeng-box-legales'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'BOX 430',
        lista: 24990,
        fechaLista: 'no explicitada',
        vigencia: 'Lista sugerida válida hasta el 31/01/2027 inclusive.',
        exclusiones:
          'IVA incluido. No incluye flete, formularios ni patentamiento. La lista rige en todo el país, excepto Tierra del Fuego.',
        fuenteId: 'dongfeng-box-legales',
        estado: 'observado-sin-vencimiento',
        validoHasta: '2027-01-31',
      }),
    ],
    public: basePublic({
      descripcion:
        'Hatchback eléctrico: 95 CV, batería LFP de 43,9 kWh, 310 km WLTC y carga alterna de 6,6 kW.',
      combustible: '100% Eléctrico',
      transmision: 'Relación del motor eléctrico',
      categoria: 'Hatchback eléctrico',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 24990 },
      especificaciones: {
        motor: 'Eléctrico, 70 kW / 95 CV',
        potencia: '70 kW / 95 CV',
        traccion: 'Delantera',
        capacidad_tanque: SIN_TANQUE,
        peso: '1.582 kg',
      },
      caracteristicas: [
        '310 km WLTC y batería LFP de 43,9 kWh',
        'Carga alterna de 6,6 kW, Type 2 y CCS2',
        'Medidas de 4.020 × 1.810 × 1.570 mm',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'ora-5-hev-2026',
    cobertura: 'integrada',
    correspondencia:
      'Ficha oficial ORA 5 HEV: híbrido autorrecargable, 1.5 turbo, 223 CV y 476 Nm combinados, 4.471 × 1.833 × 1.641 mm. La página publica USD 30.990.',
    fuentes: [ora5Pdf, ora5Web],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Sistema', 'Híbrido autorrecargable (HEV)', 'ora-5-pdf'),
        hecho('Nafta', '1.5 turbo, 150 CV y 240 Nm', 'ora-5-pdf'),
        hecho('Eléctrico', '190 CV y 236 Nm', 'ora-5-pdf'),
        hecho('Combinado', '223 CV y 476 Nm', 'ora-5-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'Automática híbrida', 'ora-5-pdf'),
        hecho('Tracción', 'Delantera', 'ora-5-pdf'),
        hecho('Modos de conducción', 'Eco, City, Standard y Sport', 'ora-5-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.471 × 1.833 × 1.641 mm', 'ora-5-pdf'),
        hecho('Distancia entre ejes', '2.720 mm', 'ora-5-pdf'),
        hecho('Baúl', '272 L', 'ora-5-pdf'),
        hecho('Neumáticos', '225/60 R18, con auxilio temporal', 'ora-5-pdf'),
        hecho('Plazas', '5', 'ora-5-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '7 de serie', 'ora-5-pdf'),
        hecho('Asistencias', 'ACC, FCW, AEB, LKA, LDW, LKC, BSD, LCA, RCTA con frenado, RCW y DOW', 'ora-5-pdf'),
        hecho('Cámaras', 'Visión periférica 360° y sensores traseros', 'ora-5-pdf'),
        hecho('Pantallas', 'Instrumental de 10,25 pulgadas y multimedia de 14,6, con Apple CarPlay y Android Auto inalámbricos', 'ora-5-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '8 años o 150.000 km', 'ora-5-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'ORA 5 HEV',
        lista: 30990,
        fechaLista: 'no explicitada',
        vigencia: publicado,
        exclusiones: 'Precio en dólares según cotización oficial del BNA.',
        fuenteId: 'ora-5-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'SUV híbrido autorrecargable: 223 CV y 476 Nm combinados, caja automática híbrida y baúl de 272 litros.',
      combustible: 'Híbrido (HEV)',
      transmision: 'Automática híbrida',
      categoria: 'SUV compacto',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 30990 },
      especificaciones: {
        motor: '1.5 turbo nafta e híbrido',
        potencia: '223 CV y 476 Nm combinados',
        traccion: 'Delantera',
        capacidad_tanque: PEND,
        peso: PEND,
      },
      caracteristicas: [
        'Híbrido autorrecargable de 223 CV y 476 Nm',
        '1.5 turbo de 150 CV y motor eléctrico de 190 CV',
        '7 airbags y baúl de 272 litros',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jac-e30x-2026',
    cobertura: 'integrada',
    correspondencia:
      'La página oficial nombra EV 30X y no publica un precio de lista. La ficha PDF da 4.025 × 1.770 × 1.560 mm, 100 kW / 135 CV y batería LFP de 41 kWh.',
    fuentes: [jacPdf, jacWeb],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Sincrónico de imanes permanentes, 100 kW / 135 CV y 175 Nm', 'jac-e30x-pdf'),
      ]),
      seccion('ev', 'Batería y carga', [
        hecho('Batería', 'LFP de 41 kWh, refrigerada por líquido', 'jac-e30x-pdf'),
        hecho('Autonomía', '405 km CLTC, 356 km NEDC o 293 km WLTP', 'jac-e30x-pdf'),
        hecho('Carga alterna', '6,6 kW, de 0 a 100 % en 7,5 h', 'jac-e30x-pdf'),
        hecho('Carga continua', '41 kW, de 30 a 80 % en 30 min, conector CCS combo 2', 'jac-e30x-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.025 × 1.770 × 1.560 mm', 'jac-e30x-pdf'),
        hecho('Distancia entre ejes', '2.620 mm', 'jac-e30x-pdf'),
        hecho('Peso', '1.365 kg en vacío y 1.740 kg bruto', 'jac-e30x-pdf'),
        hecho('Neumáticos', '205/50 R17', 'jac-e30x-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', 'Conductor, acompañante, laterales delanteros y de cortina', 'jac-e30x-pdf'),
        hecho('Asistencias', 'ACC, AEB, FCW, BSD, DOW, CTA y LDW/LKA', 'jac-e30x-pdf'),
        hecho('Cámaras', 'Imágenes panorámicas de 360° y 540°, y sensores traseros', 'jac-e30x-pdf'),
        hecho('Pantallas', 'Multimedia de 15,6 pulgadas con Apple CarPlay y Android Auto inalámbricos, y tablero de 6,2 pulgadas', 'jac-e30x-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '6 años o 150.000 km', 'jac-e30x-web'),
        hecho('Batería', '8 años o 150.000 km', 'jac-e30x-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion:
        'Hatchback eléctrico: 135 CV y 175 Nm, batería LFP de 41 kWh y hasta 405 km CLTC, 356 km NEDC o 293 km WLTP.',
      combustible: '100% Eléctrico',
      transmision: 'Relación del motor eléctrico',
      categoria: 'Hatchback eléctrico',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico, 100 kW / 135 CV',
        potencia: '100 kW / 135 CV y 175 Nm',
        traccion: PEND,
        capacidad_tanque: SIN_TANQUE,
        peso: '1.365 kg',
      },
      caracteristicas: [
        'Batería LFP de 41 kWh',
        '405 km CLTC, 356 km NEDC o 293 km WLTP',
        'Carga alterna de 6,6 kW y carga continua de 41 kW',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jmev-easy-3-2026',
    cobertura: 'integrada',
    correspondencia:
      'Ficha oficial Easy 3: 3.720 × 1.640 × 1.535 mm, 50 kW / 68 CV, batería de 30,24 kWh y 330 km CLTC. La página publica precio sugerido USD 17.900.',
    fuentes: [jmevPdf, jmevWeb],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Eléctrico con componentes IGBT, refrigeración líquida, 50 kW / 68 CV y 125 Nm', 'jmev-easy-3-pdf'),
      ]),
      seccion('ev', 'Batería y carga', [
        hecho('Batería', 'Litio de 30,24 kWh, con optimización de temperatura', 'jmev-easy-3-pdf'),
        hecho('Autonomía', '330 km CLTC', 'jmev-easy-3-pdf'),
        hecho('Carga', 'AC y DC, conector CCS2', 'jmev-easy-3-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '3.720 × 1.640 × 1.535 mm', 'jmev-easy-3-pdf'),
        hecho('Distancia entre ejes', '2.390 mm', 'jmev-easy-3-pdf'),
        hecho('Peso', '1.060 kg', 'jmev-easy-3-pdf'),
        hecho('Neumáticos', '165/65 R15', 'jmev-easy-3-pdf'),
      ]),
      seccion('prestaciones', 'Prestaciones', [
        hecho('0-50 km/h', '4,5 s', 'jmev-easy-3-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', 'Conductor y acompañante', 'jmev-easy-3-pdf'),
        hecho('Seguridad', 'ABS+EBD, ESC, HSA, TPMS, ISOFIX y alerta acústica para peatones', 'jmev-easy-3-pdf'),
        hecho('Cámaras', 'Cámara 360° y radar trasero', 'jmev-easy-3-pdf'),
        hecho('Pantalla', 'Táctil de 10,1 pulgadas con Mirror Link inalámbrico', 'jmev-easy-3-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '3 años o 100.000 km', 'jmev-easy-3-pdf'),
        hecho('Batería', '8 años o 120.000 km', 'jmev-easy-3-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'Easy 3',
        lista: 17900,
        fechaLista: 'no explicitada',
        vigencia: publicado,
        exclusiones: 'Precio sugerido de venta al público, en dólares.',
        fuenteId: 'jmev-easy-3-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'Hatchback eléctrico: 68 CV y 125 Nm, batería de litio de 30,24 kWh y 330 km CLTC.',
      combustible: '100% Eléctrico',
      transmision: 'Relación del motor eléctrico',
      categoria: 'Hatchback eléctrico',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 17900 },
      especificaciones: {
        motor: 'Eléctrico, 50 kW / 68 CV',
        potencia: '50 kW / 68 CV y 125 Nm',
        traccion: PEND,
        capacidad_tanque: SIN_TANQUE,
        peso: '1.060 kg',
      },
      caracteristicas: [
        'Batería de litio de 30,24 kWh y 330 km CLTC',
        'Carga AC y DC con conector CCS2',
        'Medidas de 3.720 × 1.640 × 1.535 mm',
      ],
      anioNota: anio,
    }),
  }),
];
