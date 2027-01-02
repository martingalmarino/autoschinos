import { CONSULTA_FECHA_ALTA_2612 } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, PEND, precio, seccion } from './helpers';

const C = CONSULTA_FECHA_ALTA_2612;
const anio = anioDe('documentación oficial consultada el 26/12/2026');

const exclusionesChery =
  'Excluye administrativos, patentamiento, seguro de transporte y flete. Pesos según tipo de cambio acordado al cierre.';

const arrizoWeb = fuente(
  'chery-arrizo8-web',
  'Página Chery Arrizo 8 CSH',
  'https://chery.com.ar/arrizo8csh',
  'primaria',
  'Consultado el 26/12/2026',
  'PHEV, batería de 18,6 kWh/350 V, hasta 101 km eléctricos, hasta 1.300 km combinados, 4,2 L/100 km CLTC y 8 airbags.',
  C
);
const arrizoPdf = fuente(
  'chery-arrizo8-pdf',
  'Ficha técnica Chery Arrizo 8 CSH',
  'https://chery.com.ar/ficha_tecnica/arrizo8csh',
  'primaria',
  'Ficha oficial de Chery Argentina',
  'Comfort y Luxury. Batería 18,4 kWh/350 V, autonomía combinada hasta 1.200 km y rango eléctrico 101 km WLTP.',
  C
);
const arrizoLista = fuente(
  'chery-lista-20261226',
  'Lista pública Chery Argentina N°16',
  'https://chery.com.ar/lista_de_precios',
  'primaria',
  '4/12/2026, lista N°16',
  'Precio público sugerido con impuestos. Arrizo 8 Hybrid Comfort U$D 34.600 y Luxury U$D 36.800. La lista publica batería de 18,6 kWh.',
  C
);

const js4Web = fuente(
  'jac-js4-web',
  'Página JAC JS4',
  'https://jacargentina.com.ar/modelos/jacjs4/',
  'primaria',
  'Consultado el 26/12/2026',
  'USD 27.900 sugerido. La página no nombra la versión de ese importe. Motor 1.5 turbo de 147 CV, CVT, 6 airbags y garantía de 7 años o 150.000 km.',
  C
);
const js4Pdf = fuente(
  'jac-js4-pdf',
  'Ficha técnica JAC JS4',
  'https://jacargentina.com.ar/wp-content/uploads/2025/01/JACJS4-Ficha-tecnica-2025.pdf',
  'primaria',
  'Ficha oficial JAC Argentina, columnas Luxury y Flagship',
  '4.410 × 1.800 × 1.660 mm, distancia entre ejes 2.620 mm, 1.499 cm³, 147 CV y 210 Nm, tanque 50 L.',
  C
);

const js8Web = fuente(
  'jac-js8-web',
  'Página JAC JS8 Pro',
  'https://jacargentina.com.ar/modelos/jacjs8-pro/',
  'primaria',
  'Consultado el 26/12/2026',
  'La página no publica un precio. Motor 1.5 turbo de 182 CV, 7DCT, 7 plazas, 6 airbags y garantía de 7 años o 150.000 km.',
  C
);
const js8Pdf = fuente(
  'jac-js8-pdf',
  'Ficha técnica JAC JS8 Pro',
  'https://jacargentina.com.ar/wp-content/uploads/2025/05/JAC-JS8-Pro-ficha-tecnica.pdf',
  'primaria',
  'Ficha oficial JAC Argentina, versión Flagship+',
  '4.825 × 1.870 × 1.758 mm, distancia entre ejes 2.830 mm, 182 CV y 300 Nm, tanque 58 L, peso en vacío 1.660/1.675 kg.',
  C
);

const mageWeb = fuente(
  'dongfeng-mage-web',
  'Página Dongfeng MAGE',
  'https://www.dongfengmotors.com.ar/mage/',
  'primaria',
  'Consultado el 26/12/2026',
  'USD 30.990 sugerido.',
  C
);
const magePdf = fuente(
  'dongfeng-mage-pdf',
  'Ficha técnica Dongfeng MAGE',
  'https://www.dongfengmotors.com.ar/wp-content/uploads/2026/06/Ficha-tecnica-Dongfeng-MAGE.pdf',
  'primaria',
  'PDF oficial de Dongfeng Argentina',
  '4.650 × 1.905 × 1.630 mm, 292 CV y 565 Nm, tanque 51 L, 1.582 kg y 4,97 L/100 km WLTC.',
  C
);
const hugeWeb = fuente(
  'dongfeng-huge-web',
  'Página Dongfeng HUGE',
  'https://www.dongfengmotors.com.ar/huge/',
  'primaria',
  'Consultado el 26/12/2026',
  'USD 33.990 sugerido.',
  C
);
const hugePdf = fuente(
  'dongfeng-huge-pdf',
  'Ficha técnica Dongfeng HUGE',
  'https://www.dongfengmotors.com.ar/wp-content/uploads/2026/04/Ficha-tecnica-Dongfeng-HUGE.pdf',
  'primaria',
  'PDF oficial de Dongfeng Argentina',
  '4.720 × 1.910 × 1.702 mm, 245 CV y 540 Nm, tanque 52 L, 1.697 kg y 5,8 L/100 km WLTC.',
  C
);
const dfLegales = fuente(
  'dongfeng-legales-20261226',
  'Legales de modelos Dongfeng Argentina',
  'https://www.dongfengmotors.com.ar/legales-modelos/',
  'primaria',
  'Consultado el 26/12/2026',
  'Lista sugerida válida hasta el 31/01/2027 inclusive. MAGE HEV USD 30.990 y HUGE HEV USD 33.990. Garantía de vehículo 5 años o 150.000 km y de tren de potencia 8 años o 200.000 km.',
  C
);

const h6Web = fuente(
  'gwm-h6-pro-web',
  'Página GWM Haval H6 PRO HEV',
  'https://gwm.com.ar/modelos/h6-pro-hev',
  'primaria',
  'Consultado el 26/12/2026',
  'u$s 35.500. 243 HP y 530 Nm combinados. La página habla de pantalla de hasta 12,3 pulgadas.',
  C
);
const h6Pdf = fuente(
  'gwm-h6-pro-pdf',
  'Ficha técnica Haval H6 PRO HEV',
  'https://gwm.com.ar/FT-H6-Pro-HEV.pdf?v=2026-11-06',
  'primaria',
  'PDF oficial GWM, v=2026-11-06',
  'HEV DHT, 243 CV y 530 Nm combinados, batería 1,76 kWh, 4.683 × 1.886 × 1.730 mm. Distinto del H6 HEV Deluxe/Supreme.',
  C
);

const publicado = 'Precio sugerido publicado por la marca, consultado el 26/12/2026.';

export const alta2612Sheets = [
  ficha({
    id: 'chery-arrizo-8-hybrid-2026',
    cobertura: 'integrada',
    correspondencia:
      'Chery publica el modelo como Arrizo 8 CSH y, en la lista N°16, como Arrizo 8 Hybrid. Comfort U$D 34.600 y Luxury U$D 36.800 con impuestos. La página y la lista dicen batería de 18,6 kWh; la ficha PDF dice 18,4 kWh. La página dice hasta 1.300 km combinados; la ficha PDF dice hasta 1.200 km.',
    fuentes: [arrizoWeb, arrizoPdf, arrizoLista],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Térmico', '1.499 cm³ turbo, 105 kW y 215 Nm', 'chery-arrizo8-pdf'),
        hecho('Eléctrico', '150 kW y 310 Nm', 'chery-arrizo8-pdf'),
        hecho('Potencia combinada', '278 CV y 365 Nm', 'chery-arrizo8-pdf'),
        hecho('Batería en la página y en la lista', '18,6 kWh / 350 V', 'chery-arrizo8-web'),
        hecho('Batería en la ficha PDF', '18,4 kWh / 350 V', 'chery-arrizo8-pdf'),
        hecho('Emisiones', 'Euro 6e-OBD', 'chery-arrizo8-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'DHT-150', 'chery-arrizo8-pdf'),
        hecho('Tracción', '4x2 delantera', 'chery-arrizo8-pdf'),
        hecho('Tanque', '60 L', 'chery-arrizo8-pdf'),
      ]),
      seccion('prestaciones', 'Prestaciones', [
        hecho('Rango eléctrico', '101 km WLTP', 'chery-arrizo8-pdf'),
        hecho('Autonomía combinada en la página', 'Hasta 1.300 km', 'chery-arrizo8-web'),
        hecho('Autonomía combinada en la ficha PDF', 'Hasta 1.200 km', 'chery-arrizo8-pdf'),
        hecho('Consumo', '4,2 L/100 km CLTC', 'chery-arrizo8-web'),
        hecho('0–100', '7,8 s', 'chery-arrizo8-pdf'),
        hecho('Velocidad máxima', '180 km/h', 'chery-arrizo8-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.757 × 1.832 × 1.489 mm', 'chery-arrizo8-pdf'),
        hecho('Distancia entre ejes', '2.770 mm', 'chery-arrizo8-pdf'),
        hecho('Baúl', '455 L', 'chery-arrizo8-pdf'),
        hecho('Peso en orden de marcha', '1.805 kg', 'chery-arrizo8-pdf'),
        hecho('Peso bruto total', '2.135 kg', 'chery-arrizo8-pdf'),
        hecho('Neumáticos', '235/45 R18', 'chery-arrizo8-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y garantía', [
        hecho('Airbags', '8: frontales, laterales delanteros, laterales traseros y de cortina', 'chery-arrizo8-pdf'),
        hecho('Garantía', '7 años o 150.000 km el vehículo, y 8 años o 150.000 km el tren motriz', 'chery-arrizo8-pdf'),
      ]),
    ],
    conflictos: [
      'La página y la lista N°16 publican batería de 18,6 kWh. La ficha PDF publica 18,4 kWh.',
      'La página publica hasta 1.300 km combinados. La ficha PDF publica hasta 1.200 km.',
    ],
    pendientes: [],
    precios: [
      precio({
        version: '1.5T PHEV Comfort',
        lista: 34600,
        fechaLista: '4/12/2026',
        vigencia: 'Desde el 4/12/2026 hasta el reemplazo de la lista.',
        exclusiones: exclusionesChery,
        fuenteId: 'chery-lista-20261226',
        estado: 'lista-fechada',
      }),
      precio({
        version: '1.5T PHEV Luxury',
        lista: 36800,
        fechaLista: '4/12/2026',
        vigencia: 'Desde el 4/12/2026 hasta el reemplazo de la lista.',
        exclusiones: exclusionesChery,
        fuenteId: 'chery-lista-20261226',
        estado: 'lista-fechada',
      }),
    ],
    public: basePublic({
      descripcion:
        'Sedán híbrido enchufable 1.5T de 278 CV combinados, caja DHT y 8 airbags. Comfort y Luxury.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: 'DHT-150',
      categoria: 'Sedán',
      precio: 'USD 34.600 — 1.5T PHEV Comfort, lista Chery 4/12/2026.',
      precioOrden: { moneda: 'USD', monto: 34600 },
      especificaciones: {
        motor: '1.5T PHEV, 278 CV combinados',
        potencia: '278 CV y 365 Nm combinados',
        traccion: '4x2 delantera',
        capacidad_tanque: '60 L',
        peso: '1.805 kg',
      },
      caracteristicas: [
        '101 km eléctricos WLTP',
        '8 airbags',
        'Baúl de 455 litros',
        'Garantía de 7 años o 150.000 km, y 8 años o 150.000 km para el tren motriz',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jac-js4-2026',
    cobertura: 'integrada',
    correspondencia:
      'La página publica USD 27.900 sin nombrar la versión. La ficha PDF distingue Luxury y Flagship y no publica un segundo precio.',
    fuentes: [js4Web, js4Pdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '1.499 cm³ turbo, 147 CV (110 kW) a 5.500 rpm', 'jac-js4-pdf'),
        hecho('Torque', '210 Nm entre 2.000 y 4.500 rpm', 'jac-js4-pdf'),
        hecho('Emisiones', 'Euro V', 'jac-js4-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'CVT', 'jac-js4-pdf'),
        hecho('Tanque', '50 L', 'jac-js4-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.410 × 1.800 × 1.660 mm', 'jac-js4-pdf'),
        hecho('Distancia entre ejes', '2.620 mm', 'jac-js4-pdf'),
        hecho('Baúl', '520 a 1.050 L', 'jac-js4-pdf'),
        hecho('Peso en vacío', '1.365 kg', 'jac-js4-pdf'),
        hecho('Peso bruto', '1.800 kg', 'jac-js4-pdf'),
        hecho('Despeje', '150 mm o más', 'jac-js4-pdf'),
        hecho('Neumáticos', '215/50 R17', 'jac-js4-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y garantía', [
        hecho('Airbags', '6', 'jac-js4-web'),
        hecho('Garantía', '7 años o 150.000 km', 'jac-js4-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'JS4',
        lista: 27900,
        fechaLista: 'no explicitada',
        vigencia: publicado,
        exclusiones: 'Precio sugerido en dólares. El concesionario pacta el precio final.',
        fuenteId: 'jac-js4-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion: 'SUV 1.5 turbo de 147 CV y 210 Nm, caja CVT, 6 airbags y baúl de 520 a 1.050 litros.',
      combustible: 'Nafta',
      transmision: 'CVT',
      categoria: 'SUV compacto',
      precio: 'USD 27.900 — precio sugerido publicado por JAC Argentina.',
      precioOrden: { moneda: 'USD', monto: 27900 },
      especificaciones: {
        motor: '1.499 cm³ turbo',
        potencia: '147 CV y 210 Nm',
        traccion: PEND,
        capacidad_tanque: '50 L',
        peso: '1.365 kg',
      },
      caracteristicas: [
        '147 CV y 210 Nm, caja CVT',
        '6 airbags',
        'Baúl de 520 a 1.050 litros',
        'Garantía de 7 años o 150.000 km',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jac-js8-pro-2026',
    cobertura: 'integrada',
    correspondencia:
      'La página del modelo no publica un precio. La ficha PDF corresponde a la versión Flagship+.',
    fuentes: [js8Web, js8Pdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '1.499 cm³ turbo de inyección directa, 182 CV (135 kW) a 5.500 rpm', 'jac-js8-pdf'),
        hecho('Torque', '300 Nm entre 1.800 y 3.500 rpm', 'jac-js8-pdf'),
        hecho('Emisiones', 'Euro V', 'jac-js8-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', '7DCT', 'jac-js8-pdf'),
        hecho('Tanque', '58 L', 'jac-js8-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.825 × 1.870 × 1.758 mm', 'jac-js8-pdf'),
        hecho('Distancia entre ejes', '2.830 mm', 'jac-js8-pdf'),
        hecho('Plazas', '7', 'jac-js8-pdf'),
        hecho('Baúl', '418, 1.253 o 2.153 L, según filas', 'jac-js8-pdf'),
        hecho('Peso en vacío', '1.660 kg o 1.675 kg', 'jac-js8-pdf'),
        hecho('Peso bruto', '2.215 kg', 'jac-js8-pdf'),
        hecho('Despeje', '160 mm', 'jac-js8-pdf'),
        hecho('Neumáticos', '235/50 R19', 'jac-js8-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y garantía', [
        hecho('Airbags', '6', 'jac-js8-web'),
        hecho('Asistencias', 'ACC, AEB, FCW, BSM, LCA y DOW', 'jac-js8-web'),
        hecho('Garantía', '7 años o 150.000 km', 'jac-js8-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion: 'SUV de 7 plazas con motor 1.5 turbo de 182 CV y 300 Nm, caja 7DCT y 6 airbags.',
      combustible: 'Nafta',
      transmision: '7DCT',
      categoria: 'SUV de 7 plazas',
      precio: '',
      precioOrden: null,
      especificaciones: {
        motor: '1.499 cm³ turbo',
        potencia: '182 CV y 300 Nm',
        traccion: PEND,
        capacidad_tanque: '58 L',
        peso: '1.660 kg o 1.675 kg',
      },
      caracteristicas: [
        '7 plazas',
        '182 CV y 300 Nm, caja 7DCT',
        '6 airbags y cámara 360°',
        'Garantía de 7 años o 150.000 km',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'dongfeng-mage-hev-2026',
    cobertura: 'integrada',
    correspondencia:
      'Precio sugerido USD 30.990, lista válida hasta el 31/01/2027. La ficha publica 292 CV y 565 Nm combinados.',
    fuentes: [mageWeb, magePdf, dfLegales],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Sistema', 'Híbrido 1.5T de inyección directa', 'dongfeng-mage-pdf'),
        hecho('Potencia combinada', '215 kW / 292 CV', 'dongfeng-mage-pdf'),
        hecho('Torque combinado', '565 Nm', 'dongfeng-mage-pdf'),
        hecho('Consumo', '4,97 L/100 km WLTC', 'dongfeng-mage-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'Transmisión híbrida inteligente de 4 velocidades', 'dongfeng-mage-pdf'),
        hecho('Tracción', 'Delantera', 'dongfeng-mage-pdf'),
        hecho('Tanque', '51 L', 'dongfeng-mage-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.650 × 1.905 × 1.630 mm', 'dongfeng-mage-pdf'),
        hecho('Distancia entre ejes', '2.775 mm', 'dongfeng-mage-pdf'),
        hecho('Peso en orden de marcha', '1.582 kg', 'dongfeng-mage-pdf'),
        hecho('Neumáticos', '235/55 R19', 'dongfeng-mage-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y garantía', [
        hecho('Airbags', 'Frontales, laterales delanteros y de cortina', 'dongfeng-mage-pdf'),
        hecho(
          'Garantía',
          '5 años o 150.000 km el vehículo, y 8 años o 200.000 km el tren de potencia',
          'dongfeng-legales-20261226'
        ),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'MAGE HEV',
        lista: 30990,
        fechaLista: 'no explicitada',
        vigencia: 'Lista sugerida válida hasta el 31/01/2027 inclusive.',
        exclusiones: 'Incluye IVA. No incluye flete, formularios ni patentamiento. Excepto Tierra del Fuego.',
        fuenteId: 'dongfeng-legales-20261226',
        estado: 'observado-sin-vencimiento',
        validoHasta: '2027-01-31',
      }),
    ],
    public: basePublic({
      descripcion: 'SUV híbrido 1.5T de 292 CV y 565 Nm combinados, con consumo WLTC de 4,97 L/100 km.',
      combustible: 'Híbrido (HEV)',
      transmision: 'Híbrida inteligente de 4 velocidades',
      categoria: 'SUV mediano',
      precio: 'USD 30.990 — precio sugerido, lista válida hasta el 31/01/2027.',
      precioOrden: { moneda: 'USD', monto: 30990 },
      especificaciones: {
        motor: 'Híbrido 1.5T',
        potencia: '292 CV y 565 Nm combinados',
        traccion: 'Delantera',
        capacidad_tanque: '51 L',
        peso: '1.582 kg',
      },
      caracteristicas: [
        '292 CV y 565 Nm combinados',
        '4,97 L/100 km WLTC',
        'Airbags frontales, laterales delanteros y de cortina',
        'Garantía de 5 años o 150.000 km, y 8 años o 200.000 km para el tren de potencia',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'dongfeng-huge-hev-2026',
    cobertura: 'integrada',
    correspondencia:
      'Precio sugerido USD 33.990, lista válida hasta el 31/01/2027. La ficha publica 245 CV y 540 Nm combinados.',
    fuentes: [hugeWeb, hugePdf, dfLegales],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Sistema', 'Mach Double Engine 1.5T', 'dongfeng-huge-pdf'),
        hecho('Potencia combinada', '180 kW / 245 CV', 'dongfeng-huge-pdf'),
        hecho('Torque combinado', '540 Nm', 'dongfeng-huge-pdf'),
        hecho('Consumo', '5,8 L/100 km WLTC', 'dongfeng-huge-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'Transmisión multimodo', 'dongfeng-huge-pdf'),
        hecho('Tanque', '52 L', 'dongfeng-huge-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.720 × 1.910 × 1.702 mm', 'dongfeng-huge-pdf'),
        hecho('Distancia entre ejes', '2.825 mm', 'dongfeng-huge-pdf'),
        hecho('Peso en orden de marcha', '1.697 kg', 'dongfeng-huge-pdf'),
        hecho('Neumáticos', '235/50 R19', 'dongfeng-huge-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y garantía', [
        hecho('Airbags', 'Frontales, laterales y de cortina', 'dongfeng-huge-pdf'),
        hecho(
          'Garantía',
          '5 años o 150.000 km el vehículo, y 8 años o 200.000 km el tren de potencia',
          'dongfeng-legales-20261226'
        ),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'HUGE HEV',
        lista: 33990,
        fechaLista: 'no explicitada',
        vigencia: 'Lista sugerida válida hasta el 31/01/2027 inclusive.',
        exclusiones: 'Incluye IVA. No incluye flete, formularios ni patentamiento. Excepto Tierra del Fuego.',
        fuenteId: 'dongfeng-legales-20261226',
        estado: 'observado-sin-vencimiento',
        validoHasta: '2027-01-31',
      }),
    ],
    public: basePublic({
      descripcion: 'SUV híbrido 1.5T de 245 CV y 540 Nm combinados, con consumo WLTC de 5,8 L/100 km.',
      combustible: 'Híbrido (HEV)',
      transmision: 'Multimodo',
      categoria: 'SUV mediano',
      precio: 'USD 33.990 — precio sugerido, lista válida hasta el 31/01/2027.',
      precioOrden: { moneda: 'USD', monto: 33990 },
      especificaciones: {
        motor: 'Híbrido 1.5T',
        potencia: '245 CV y 540 Nm combinados',
        traccion: PEND,
        capacidad_tanque: '52 L',
        peso: '1.697 kg',
      },
      caracteristicas: [
        '245 CV y 540 Nm combinados',
        '5,8 L/100 km WLTC',
        'Airbags frontales, laterales y de cortina',
        'Garantía de 5 años o 150.000 km, y 8 años o 200.000 km para el tren de potencia',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'haval-h6-pro-hev-2026',
    cobertura: 'integrada',
    correspondencia:
      'H6 PRO HEV, distinto del H6 HEV Deluxe/Supreme. Precio u$s 35.500 en la página. La ficha PDF publica pantalla de 14,6 pulgadas; la página habla de hasta 12,3 pulgadas.',
    fuentes: [h6Web, h6Pdf],
    secciones: [
      seccion('motor', 'Motores', [
        hecho('Térmico', '1.5 turbo, 150 CV y 230 Nm', 'gwm-h6-pro-pdf'),
        hecho('Eléctrico', '177 CV y 300 Nm', 'gwm-h6-pro-pdf'),
        hecho('Potencia combinada', '243 CV y 530 Nm', 'gwm-h6-pro-pdf'),
        hecho('Batería', '1,76 kWh', 'gwm-h6-pro-pdf'),
        hecho('Consumo mixto', '5,2 L/100 km', 'gwm-h6-pro-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'DHT', 'gwm-h6-pro-pdf'),
        hecho('Tracción', '2WD delantera', 'gwm-h6-pro-pdf'),
        hecho('Tanque', '61 L', 'gwm-h6-pro-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.683 × 1.886 × 1.730 mm', 'gwm-h6-pro-pdf'),
        hecho('Distancia entre ejes', '2.738 mm', 'gwm-h6-pro-pdf'),
        hecho('Peso bruto', '2.140 kg', 'gwm-h6-pro-pdf'),
        hecho('Plazas', '5', 'gwm-h6-pro-pdf'),
        hecho('Neumáticos', '225/55 R19', 'gwm-h6-pro-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y garantía', [
        hecho('Airbags', '6', 'gwm-h6-pro-pdf'),
        hecho('Garantía de batería', '8 años o 150.000 km', 'gwm-h6-pro-pdf'),
        hecho('Pantalla en la ficha PDF', '14,6 pulgadas', 'gwm-h6-pro-pdf'),
        hecho('Pantalla en la página', 'Hasta 12,3 pulgadas', 'gwm-h6-pro-web'),
      ]),
    ],
    conflictos: [
      'La ficha PDF publica una pantalla de 14,6 pulgadas. La página del modelo habla de hasta 12,3 pulgadas.',
    ],
    pendientes: [],
    precios: [
      precio({
        version: 'H6 PRO HEV',
        lista: 35500,
        fechaLista: 'no explicitada',
        vigencia: publicado,
        exclusiones: 'La página también publica US$ 29.338,84 sin impuestos nacionales.',
        fuenteId: 'gwm-h6-pro-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'SUV híbrido distinto del H6 HEV: 243 CV y 530 Nm combinados, caja DHT y tanque de 61 litros.',
      combustible: 'Híbrido (HEV)',
      transmision: 'DHT',
      categoria: 'SUV mediano',
      precio: 'USD 35.500 — precio sugerido publicado por GWM Argentina.',
      precioOrden: { moneda: 'USD', monto: 35500 },
      especificaciones: {
        motor: '1.5T 150 CV + eléctrico 177 CV',
        potencia: '243 CV y 530 Nm combinados',
        traccion: '2WD delantera',
        capacidad_tanque: '61 L',
        peso: PEND,
      },
      caracteristicas: [
        '243 CV y 530 Nm combinados',
        'Consumo mixto de 5,2 L/100 km',
        '6 airbags',
        'Garantía de batería de 8 años o 150.000 km',
      ],
      anioNota: anio,
    }),
  }),
];
