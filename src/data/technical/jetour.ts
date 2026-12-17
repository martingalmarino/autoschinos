import { CONSULTA_FECHA_DIC } from '@/lib/technical/types';
import type { ModelSheet, PriceQuote } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, PEND, precio, seccion } from './helpers';

const dic = CONSULTA_FECHA_DIC;

const precios = fuente(
  'jetour-precios',
  'Legales de precios Jetour',
  'https://jetour.com.ar/legales-modelos/',
  'primaria',
  'Vigente hasta el 31/12/2026',
  'Precio sugerido de Lifcar S.A. Incluye IVA. No rige en Tierra del Fuego.',
  dic
);

const vigencia =
  'Lista sugerida publicada en jetour.com.ar, válida hasta el 31/12/2026 inclusive.';
const exclusiones =
  'Vigente hasta el 31/12/2026 inclusive. Incluye IVA. No incluye flete, formularios ni patentamiento. No rige en Tierra del Fuego.';

function lista(version: string, monto: number, extra?: string): PriceQuote {
  return precio({
    version,
    lista: monto,
    fechaLista: 'no explicitada',
    vigencia,
    exclusiones: extra ? `${exclusiones} ${extra}` : exclusiones,
    fuenteId: 'jetour-precios',
    estado: 'observado-sin-vencimiento',
    validoHasta: '2026-12-31',
  });
}

function pdf(id: string, titulo: string, url: string, edicion: string, nota?: string) {
  return fuente(id, titulo, url, 'primaria', edicion, nota, dic);
}

const anio = anioDe('ficha del importador y lista vigente hasta el 31/12/2026');

const garantiaPendiente =
  'La página de legales indica 5 años o 150.000 km para el tren de potencia y 3 años o 60.000 km para el resto. Las fichas de modelo imprimen otra cifra de tren motriz, sin plazo en años. No se publica una sola garantía.';

export const jetourSheets: ModelSheet[] = [
  ficha({
    id: 'jetour-x50-2025',
    cobertura: 'integrada',
    correspondencia:
      'Ficha X50 de octubre 2025: 1.5 turbo de 156 CV y 230 Nm, DCT de 6 marchas y tracción delantera. Tanque 45 L. La lista lo publica a USD 26.900 hasta el 31/12/2026.',
    fuentes: [
      pdf(
        'jetour-x50-pdf',
        'Ficha técnica Jetour X50',
        'https://jetour.com.ar/wp-content/uploads/2025/10/Ficha-tecnica-Jetour-X50.pdf',
        'Octubre 2025'
      ),
      precios,
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '1.5 turbo, 1.498 cm³, 156 CV y 230 Nm', 'jetour-x50-pdf'),
        hecho('Caja', 'DCT de 6 marchas', 'jetour-x50-pdf'),
        hecho('Tracción', 'Delantera', 'jetour-x50-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.397 x 1.841 x 1.654 mm', 'jetour-x50-pdf'),
        hecho('Distancia entre ejes', '2.601 mm', 'jetour-x50-pdf'),
        hecho('Despeje', '160 mm', 'jetour-x50-pdf'),
        hecho('Tanque', '45 L', 'jetour-x50-pdf'),
        hecho('Plazas', '5', 'jetour-x50-pdf'),
        hecho('Neumáticos', '215/55 R18', 'jetour-x50-pdf'),
      ]),
      seccion('equipamiento', 'Equipamiento', [
        hecho('Seguridad', '6 airbags, EBD, cámara 360°, sensores traseros, HHC y TPMS', 'jetour-x50-pdf'),
        hecho('Confort', 'Pantalla de 10,25 pulgadas, techo solar y Android Auto y Apple CarPlay inalámbricos', 'jetour-x50-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [garantiaPendiente, 'Peso y régimen de la potencia.'],
    precios: [lista('X50', 26900)],
    public: basePublic({
      descripcion:
        'SUV con motor 1.5 turbo de 156 CV, caja de doble embrague de 6 marchas y tracción delantera.',
      combustible: 'Nafta',
      transmision: 'DCT de 6 marchas',
      categoria: 'SUV compacto',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 26900 },
      especificaciones: {
        motor: '1.5 turbo',
        potencia: '156 CV',
        traccion: 'Delantera',
        capacidad_tanque: '45 L',
        peso: PEND,
      },
      caracteristicas: [
        '6 airbags, cámara 360° y techo solar',
        'Pantalla de 10,25 pulgadas con Android Auto y Apple CarPlay',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jetour-x70-fl-2026',
    cobertura: 'integrada',
    correspondencia:
      'Ficha X70 FL: 1.5 turbo de 156 CV y 230 Nm, 6DCT y tracción delantera. Siete plazas, tanque 57 L y pantalla de 10,2 pulgadas. Lista: USD 31.900 hasta el 31/12/2026.',
    fuentes: [
      pdf(
        'jetour-x70fl-pdf',
        'Ficha técnica Jetour X70 FL',
        'https://jetour.com.ar/wp-content/uploads/2026/04/Ficha-Te%CC%81cnica-Jetour-X70-FL.pdf',
        'Abril 2026'
      ),
      precios,
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '1.5 turbo, 1.498 cm³, 156 CV y 230 Nm', 'jetour-x70fl-pdf'),
        hecho('Caja', 'DCT de 6 marchas', 'jetour-x70fl-pdf'),
        hecho('Tracción', 'Delantera', 'jetour-x70fl-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.743 x 1.900 x 1.720 mm', 'jetour-x70fl-pdf'),
        hecho('Distancia entre ejes', '2.720 mm', 'jetour-x70fl-pdf'),
        hecho('Tanque', '57 L', 'jetour-x70fl-pdf'),
        hecho('Plazas', '7', 'jetour-x70fl-pdf'),
        hecho('Neumáticos', '255/45 R20', 'jetour-x70fl-pdf'),
      ]),
      seccion('equipamiento', 'Equipamiento', [
        hecho('Seguridad', '6 airbags, EBD, crucero, HHC, TPMS, cámara 360° y sensores delanteros y traseros', 'jetour-x70fl-pdf'),
        hecho('Confort', 'Pantalla de 10,2 pulgadas, techo solar, 8 parlantes y Android Auto y Apple CarPlay inalámbricos', 'jetour-x70fl-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [garantiaPendiente, 'Peso.'],
    precios: [lista('X70 FL', 31900)],
    public: basePublic({
      descripcion:
        'SUV de siete plazas con motor 1.5 turbo de 156 CV, caja de doble embrague de 6 marchas y tracción delantera.',
      combustible: 'Nafta',
      transmision: 'DCT de 6 marchas',
      categoria: 'SUV grande',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 31900 },
      especificaciones: {
        motor: '1.5 turbo',
        potencia: '156 CV',
        traccion: 'Delantera',
        capacidad_tanque: '57 L',
        peso: PEND,
      },
      caracteristicas: [
        '7 plazas y 6 airbags',
        'Pantalla de 10,2 pulgadas y techo solar',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jetour-x70-plus-2025',
    cobertura: 'integrada',
    correspondencia:
      'Ficha X70 Plus de junio 2025: 1.6 turbo de 197 CV y 290 Nm, DCT de 7 marchas y siete plazas. El baúl de 438 L es con la tercera fila plegada. La ficha no indica la tracción. Lista: USD 37.900.',
    fuentes: [
      pdf(
        'jetour-x70plus-pdf',
        'Ficha técnica Jetour X70 Plus',
        'https://jetour.com.ar/wp-content/uploads/2025/06/Ficha-Tecnica-X70-Plus.pdf',
        'Junio 2025'
      ),
      precios,
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '1.6 turbo de inyección directa, 1.598 cm³, 197 CV a 5.500 rpm y 290 Nm entre 2.000 y 4.000 rpm', 'jetour-x70plus-pdf'),
        hecho('Caja', 'DCT de 7 marchas', 'jetour-x70plus-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.724 x 1.900 x 1.720 mm', 'jetour-x70plus-pdf'),
        hecho('Distancia entre ejes', '2.720 mm', 'jetour-x70plus-pdf'),
        hecho('Tanque', '57 L', 'jetour-x70plus-pdf'),
        hecho('Plazas', '7', 'jetour-x70plus-pdf'),
        hecho('Baúl', '438 L con la tercera fila plegada', 'jetour-x70plus-pdf'),
        hecho('Neumáticos', '255/45 R20', 'jetour-x70plus-pdf'),
      ]),
      seccion('equipamiento', 'Equipamiento', [
        hecho('Seguridad', '6 airbags (2 frontales, 2 laterales y 2 de cortina), ESP, EBD, LDW, BSD y cámara 360°', 'jetour-x70plus-pdf'),
        hecho('Confort', 'Pantalla de 10,25 pulgadas, climatizador bizona y techo solar panorámico', 'jetour-x70plus-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [garantiaPendiente, 'Tracción y peso.'],
    precios: [lista('X70 Plus', 37900)],
    public: basePublic({
      descripcion: 'SUV de siete plazas con motor 1.6 turbo de 197 CV y caja de doble embrague de 7 marchas.',
      combustible: 'Nafta',
      transmision: 'DCT de 7 marchas',
      categoria: 'SUV grande',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 37900 },
      especificaciones: {
        motor: '1.6 turbo',
        potencia: '197 CV',
        traccion: PEND,
        capacidad_tanque: '57 L',
        peso: PEND,
      },
      caracteristicas: [
        '7 plazas y baúl de 438 L con la tercera fila plegada',
        '6 airbags y cámara 360°',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jetour-dashing-2026',
    cobertura: 'integrada',
    correspondencia:
      'Ficha de abril 2026 con tres columnas: 1.5T y 1.5T+ de 147 CV con DCT de 6, y 1.6T de 197 CV con DCT de 7. Medidas comunes 4.590 x 1.900 x 1.685 mm y tanque de 57 L. La tracción no está en la ficha. Lista: USD 29.900, 33.900 y 38.500.',
    fuentes: [
      pdf(
        'jetour-dashing-pdf',
        'Ficha técnica Jetour Dashing',
        'https://jetour.com.ar/wp-content/uploads/2026/04/Ficha-Tecnica-Dashing.pdf',
        'Abril 2026'
      ),
      precios,
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('1.5T y 1.5T+', '1.498 cm³, 147 CV a 5.500 rpm, 210 Nm entre 1.750 y 4.000 rpm, DCT de 6 marchas', 'jetour-dashing-pdf'),
        hecho('1.6T', '1.598 cm³, 197 CV a 5.500 rpm, 290 Nm entre 2.000 y 4.000 rpm, DCT de 7 marchas', 'jetour-dashing-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.590 x 1.900 x 1.685 mm', 'jetour-dashing-pdf'),
        hecho('Distancia entre ejes', '2.720 mm', 'jetour-dashing-pdf'),
        hecho('Tanque', '57 L', 'jetour-dashing-pdf'),
        hecho('Plazas', '5', 'jetour-dashing-pdf'),
        hecho('Peso', '1.616 kg en 1.5T, 1.618 kg en 1.5T+ y 1.655 kg en 1.6T', 'jetour-dashing-pdf'),
        hecho('Ruedas', '1.5T: 235/60 R18. 1.5T+: 235/55 R19. 1.6T: 255/45 R20', 'jetour-dashing-pdf'),
      ]),
      seccion('equipamiento', 'Equipamiento', [
        hecho('Airbags', '4 en 1.5T y 6 en 1.5T+ y en 1.6T', 'jetour-dashing-pdf'),
        hecho('Pantalla', '12,8 pulgadas en 1.5T y 1.5T+. 15,6 pulgadas en 1.6T', 'jetour-dashing-pdf'),
        hecho('Común', 'Faros full LED, Android Auto y Apple CarPlay inalámbricos, y cargador inalámbrico', 'jetour-dashing-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [garantiaPendiente, 'Tracción.', 'El reparto de ADAS por columna no se publica.'],
    precios: [lista('Dashing 1.5T', 29900), lista('Dashing 1.5T+', 33900), lista('Dashing 1.6T', 38500)],
    public: basePublic({
      descripcion:
        'SUV de cinco plazas. Las versiones 1.5 turbo tienen 147 CV y la 1.6 turbo tiene 197 CV.',
      combustible: 'Nafta',
      transmision: 'DCT de 6 o de 7 marchas',
      categoria: 'SUV compacto',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 29900 },
      especificaciones: {
        motor: '1.5 turbo o 1.6 turbo',
        potencia: '147 CV o 197 CV',
        traccion: PEND,
        capacidad_tanque: '57 L',
        peso: '1.616 a 1.655 kg',
      },
      caracteristicas: [
        '1.5T y 1.5T+: 147 CV y DCT de 6 marchas',
        '1.6T: 197 CV y DCT de 7 marchas',
        '4 airbags en 1.5T y 6 en 1.5T+ y en 1.6T',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jetour-t1-2025',
    cobertura: 'integrada',
    correspondencia:
      'Ficha T1 2025: 2.0 TGDI de 254 CV y 390 Nm, automática de 8 marchas y tracción en las cuatro ruedas. Despeje 190 mm y tanque 70 L. Lista: USD 47.900.',
    fuentes: [
      pdf(
        'jetour-t1-pdf',
        'Ficha técnica Jetour T1',
        'https://jetour.com.ar/wp-content/uploads/2025/09/Ficha-Tecnica-Jetour-T1-2025.pdf',
        'Septiembre 2025'
      ),
      precios,
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '2.0 TGDI, 1.998 cm³, 254 CV a 5.500 rpm y 390 Nm entre 1.750 y 4.000 rpm', 'jetour-t1-pdf'),
        hecho('Caja', 'Automática de 8 marchas', 'jetour-t1-pdf'),
        hecho('Tracción', 'En las cuatro ruedas', 'jetour-t1-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.705 x 1.967 x 1.843 mm', 'jetour-t1-pdf'),
        hecho('Distancia entre ejes', '2.800 mm', 'jetour-t1-pdf'),
        hecho('Despeje', '190 mm', 'jetour-t1-pdf'),
        hecho('Tanque', '70 L', 'jetour-t1-pdf'),
        hecho('Plazas', '5', 'jetour-t1-pdf'),
        hecho('Neumáticos', '235/60 R19', 'jetour-t1-pdf'),
      ]),
      seccion('equipamiento', 'Equipamiento', [
        hecho('Seguridad', '6 airbags, ACC, AEB, LKA, BSD, cámara 540° y diferencial de deslizamiento limitado trasero', 'jetour-t1-pdf'),
        hecho('Confort', 'Pantalla de 15,6 pulgadas, climatizador bizona, 9 parlantes y techo panorámico', 'jetour-t1-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [garantiaPendiente, 'Peso.'],
    precios: [lista('T1', 47900)],
    public: basePublic({
      descripcion:
        'SUV con motor 2.0 turbo de 254 CV, caja automática de 8 marchas y tracción en las cuatro ruedas.',
      combustible: 'Nafta',
      transmision: 'Automática de 8 marchas',
      categoria: 'SUV mediano',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 47900 },
      especificaciones: {
        motor: '2.0 turbo',
        potencia: '254 CV',
        traccion: 'Integral',
        capacidad_tanque: '70 L',
        peso: PEND,
      },
      caracteristicas: [
        'Despeje de 190 mm y diferencial trasero de deslizamiento limitado',
        '6 airbags, ACC, AEB y cámara 540°',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jetour-t1-hibrido-2026',
    cobertura: 'integrada',
    correspondencia:
      'Ficha T1 i-DM de abril 2026. Naftero 1.5 de 140 CV y eléctrico de 150 kW y 310 Nm. No trae potencia combinada y no se suma. Batería de 26,7 kWh, DHT de 1 marcha y tracción delantera. Despeje 160 mm, distinto del T1 naftero. Lista: USD 35.800.',
    fuentes: [
      pdf(
        'jetour-t1h-pdf',
        'Ficha técnica Jetour T1 híbrido',
        'https://jetour.com.ar/wp-content/uploads/2026/04/Ficha-Tecnica-Jetour-T1-Hibrido.pdf',
        'Abril 2026',
        'No trae potencia combinada.'
      ),
      precios,
    ],
    secciones: [
      seccion('motor', 'Motores', [
        hecho('Nafta', '1.5 TGDI, 1.499 cm³, 140 CV a 5.200 rpm y 215 Nm a 5.200 rpm', 'jetour-t1h-pdf'),
        hecho('Eléctrico', '150 kW y 310 Nm, un motor delantero', 'jetour-t1h-pdf'),
        hecho('Caja', 'DHT de 1 marcha', 'jetour-t1h-pdf'),
        hecho('Tracción', 'Delantera', 'jetour-t1h-pdf'),
        hecho('Batería', 'Fosfato de hierro y litio, 26,7 kWh', 'jetour-t1h-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.705 x 1.967 x 1.843 mm', 'jetour-t1h-pdf'),
        hecho('Distancia entre ejes', '2.800 mm', 'jetour-t1h-pdf'),
        hecho('Despeje', '160 mm', 'jetour-t1h-pdf'),
        hecho('Tanque', '70 L', 'jetour-t1h-pdf'),
        hecho('Plazas', '5', 'jetour-t1h-pdf'),
        hecho('Neumáticos', '235/60 R19', 'jetour-t1h-pdf'),
      ]),
      seccion('equipamiento', 'Equipamiento', [
        hecho('Seguridad', '6 airbags, ACC, AEB, LKA, BSD y cámara 540°', 'jetour-t1h-pdf'),
        hecho('Confort', 'Pantalla de 15,6 pulgadas, climatizador bizona, 9 parlantes y techo panorámico', 'jetour-t1h-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [garantiaPendiente, 'Potencia combinada: la ficha no la publica.', 'Peso.'],
    precios: [lista('T1 Híbrido', 35800)],
    public: basePublic({
      descripcion:
        'SUV híbrido enchufable. El naftero 1.5 turbo rinde 140 CV y el eléctrico 150 kW, con tracción delantera.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: 'DHT de 1 marcha',
      categoria: 'SUV mediano',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 35800 },
      especificaciones: {
        motor: '1.5 turbo y motor eléctrico',
        potencia: '140 CV y 150 kW',
        traccion: 'Delantera',
        capacidad_tanque: '70 L',
        peso: PEND,
      },
      caracteristicas: [
        'Batería de 26,7 kWh',
        '6 airbags, ACC, AEB y cámara 540°',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jetour-t2-2025',
    cobertura: 'integrada',
    correspondencia:
      'Ficha T2 2025: 2.0 TGDI de 254 CV y 390 Nm, DCT de 7 marchas y tracción en las cuatro ruedas. Despeje 220 mm y tanque 70 L. Lista: USD 56.500.',
    fuentes: [
      pdf(
        'jetour-t2-pdf',
        'Ficha técnica Jetour T2',
        'https://jetour.com.ar/wp-content/uploads/2025/10/Ficha-tecnica-Jetour-T2-2025.pdf',
        'Octubre 2025'
      ),
      precios,
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '2.0 TGDI, 1.998 cm³, 254 CV a 5.500 rpm y 390 Nm entre 1.750 y 4.000 rpm', 'jetour-t2-pdf'),
        hecho('Caja', 'DCT de 7 marchas', 'jetour-t2-pdf'),
        hecho('Tracción', 'En las cuatro ruedas', 'jetour-t2-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.785 x 2.006 x 1.880 mm', 'jetour-t2-pdf'),
        hecho('Distancia entre ejes', '2.800 mm', 'jetour-t2-pdf'),
        hecho('Despeje', '220 mm', 'jetour-t2-pdf'),
        hecho('Tanque', '70 L', 'jetour-t2-pdf'),
        hecho('Plazas', '5', 'jetour-t2-pdf'),
        hecho('Neumáticos', '255/55 R20', 'jetour-t2-pdf'),
      ]),
      seccion('equipamiento', 'Equipamiento', [
        hecho('Seguridad', '6 airbags, ACC, AEB, LKA, BSD, cámara 540° y diferencial de deslizamiento limitado trasero', 'jetour-t2-pdf'),
        hecho('Confort', 'Pantalla de 15,6 pulgadas, climatizador bizona, 12 parlantes y techo panorámico', 'jetour-t2-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [garantiaPendiente, 'Peso.'],
    precios: [lista('T2', 56500)],
    public: basePublic({
      descripcion:
        'SUV con motor 2.0 turbo de 254 CV, caja de doble embrague de 7 marchas y tracción en las cuatro ruedas.',
      combustible: 'Nafta',
      transmision: 'DCT de 7 marchas',
      categoria: 'SUV mediano',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 56500 },
      especificaciones: {
        motor: '2.0 turbo',
        potencia: '254 CV',
        traccion: 'Integral',
        capacidad_tanque: '70 L',
        peso: PEND,
      },
      caracteristicas: [
        'Despeje de 220 mm',
        '6 airbags, ACC, AEB y cámara 540°',
        '12 parlantes y pantalla de 15,6 pulgadas',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jetour-t2-hibrido-2026',
    cobertura: 'integrada',
    correspondencia:
      'Dos fichas. La de mayo 2026 es delantera: naftero de 156 CV, dos motores eléctricos de 165 kW y DHT de 3 marchas. La de diciembre 2026 es T2 i-DM 4WD: naftero de 143 CV, sistema eléctrico de 462 CV y 600 CV combinados, batería de 43,24 kWh y DHT de 1 marcha. Un bloque gráfico de esa segunda ficha repite medidas y el rótulo S06: no se usa. La lista tiene un solo T2 Híbrido a USD 66.500 y no dice cuál de las dos es.',
    fuentes: [
      pdf(
        'jetour-t2h-pdf',
        'Ficha técnica Jetour T2 híbrido',
        'https://jetour.com.ar/wp-content/uploads/2026/05/Ficha-Tecnica-Jetour-T2-Hibrido.pdf',
        'Mayo 2026',
        'Versión delantera. La batería figura 26,7 sin unidad impresa.'
      ),
      pdf(
        'jetour-t2h-4wd-pdf',
        'Ficha técnica Jetour T2 híbrido 4WD',
        'https://jetour.com.ar/wp-content/uploads/2026/12/Ficha-Tecnica-Jetour-T2-Hibrido-4WD.pdf',
        'Diciembre 2026',
        'Tabla T2 i-DM 4WD. Se descarta el bloque que rotula S06.'
      ),
      precios,
    ],
    secciones: [
      seccion('delantera', 'Versión delantera', [
        hecho('Nafta', '1.5 TGDI, 1.499 cm³, 156 CV a 5.200 rpm y 220 Nm a 5.200 rpm', 'jetour-t2h-pdf'),
        hecho('Eléctrico', 'Dos motores delanteros, 165 kW y 390 Nm', 'jetour-t2h-pdf'),
        hecho('Caja', 'DHT de 3 marchas', 'jetour-t2h-pdf'),
        hecho('Tracción', 'Delantera', 'jetour-t2h-pdf'),
        hecho('Medidas', '4.785 x 2.006 x 1.875 mm, ejes de 2.800 mm y despeje de 205 mm', 'jetour-t2h-pdf'),
      ]),
      seccion('4wd', 'Versión 4WD', [
        hecho('Nafta', '1.5 TGDI, 1.499 cm³, 143 CV a 5.200 rpm y 215 Nm a 2.500 rpm', 'jetour-t2h-4wd-pdf'),
        hecho('Eléctrico', '340 kW (462 CV) y 700 Nm', 'jetour-t2h-4wd-pdf'),
        hecho('Combinado', '441 kW (600 CV) y 915 Nm', 'jetour-t2h-4wd-pdf'),
        hecho('Batería', '43,24 kWh, fosfato de hierro y litio', 'jetour-t2h-4wd-pdf'),
        hecho('Carga', 'Hasta 6,6 kW en alterna y hasta 45 kW en continua', 'jetour-t2h-4wd-pdf'),
        hecho('Autonomía', 'Hasta 150 km eléctricos y 1.000 km combinados, ciclo WLTC', 'jetour-t2h-4wd-pdf'),
        hecho('Caja', 'DHT de 1 marcha', 'jetour-t2h-4wd-pdf'),
        hecho('Tracción', 'Integral', 'jetour-t2h-4wd-pdf'),
        hecho('Medidas', '4.612 x 2.006 x 1.875 mm, ejes de 2.800 mm, despeje de 200 mm y 2.362 kg', 'jetour-t2h-4wd-pdf'),
      ]),
      seccion('comun', 'En común', [
        hecho('Tanque', '70 L', 'jetour-t2h-pdf'),
        hecho('Plazas y ruedas', '5 plazas y 255/55 R20', 'jetour-t2h-pdf'),
        hecho('Seguridad', '6 airbags, ACC o ICC, AEB y cámara 540°', 'jetour-t2h-4wd-pdf'),
      ]),
    ],
    conflictos: [
      'La ficha 4WD de diciembre incluye un bloque con 4.616 mm y el rótulo Jetour S06. La tabla del T2 i-DM 4WD mide 4.612 x 2.006 x 1.875 mm. Se publica la tabla.',
    ],
    pendientes: [
      garantiaPendiente,
      'La lista no separa el precio de la versión delantera y el de la 4WD.',
      'La ficha delantera anota 26,7 en la batería sin imprimir la unidad.',
    ],
    precios: [
      lista(
        'T2 Híbrido',
        66500,
        'La lista usa ese nombre y no distingue la versión delantera de la 4WD.'
      ),
    ],
    public: basePublic({
      descripcion:
        'SUV híbrido enchufable. La versión delantera tiene un naftero de 156 CV y la 4WD declara 600 CV combinados.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: 'DHT',
      categoria: 'SUV mediano',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 66500 },
      especificaciones: {
        motor: '1.5 turbo y motores eléctricos',
        potencia: '156 CV o 600 CV combinados',
        traccion: 'Delantera o integral',
        capacidad_tanque: '70 L',
        peso: '2.362 kg en 4WD',
      },
      caracteristicas: [
        '4WD: batería de 43,24 kWh y hasta 150 km eléctricos WLTC',
        'Delantera: DHT de 3 marchas. 4WD: DHT de 1 marcha',
        '6 airbags y cámara 540°',
      ],
      anioNota: anio,
    }),
  }),
];
