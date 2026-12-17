import { CONSULTA_FECHA_DIC } from '@/lib/technical/types';
import type { ModelSheet, PriceQuote } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, PEND, precio, seccion } from './helpers';

const dic = CONSULTA_FECHA_DIC;

const garantia = 'Garantía de 5 años o 150.000 km';

function web(id: string, url: string) {
  return fuente(id, 'Kaiyi Argentina', url, 'primaria', '16/12/2026', undefined, dic);
}

function pdf(id: string, titulo: string, url: string, nota: string) {
  return fuente(id, titulo, url, 'primaria', '16/12/2026', nota, dic);
}

function desde(fuenteId: string, version: string, monto: number): PriceQuote {
  return precio({
    version,
    lista: monto,
    fechaLista: 'no explicitada',
    vigencia: 'Publicado en kaiyiauto.com.ar. El sitio no imprime una fecha de vencimiento.',
    exclusiones: 'IVA incluido. Es el precio desde.',
    fuenteId,
    estado: 'observado-sin-vencimiento',
  });
}

const novedades = fuente(
  'kaiyi-novedades',
  'Novedades de Kaiyi Argentina',
  'https://www.kaiyiauto.com.ar/novedades.html',
  'primaria',
  '16/12/2026',
  'Lanzamiento de X3, X3 Pro, X7 Pro y X7 Hybrid con el Grupo Empresario Prieto. Garantía de 5 años o 150.000 km.',
  dic
);

const chile =
  'El PDF enlazado desde el sitio argentino imprime el contacto de kaiyi.cl. Ese teléfono y ese correo no se publican.';

const anio = anioDe('sitio oficial de Kaiyi Argentina, 16/12/2026');

export const kaiyiSheets: ModelSheet[] = [
  ficha({
    id: 'kaiyi-x3-2026',
    cobertura: 'integrada',
    correspondencia:
      'Página x3.html y ficha KAIYI_FT_X3.pdf: nafta 1.5 de 1.499 cm³, 114 HP a 6.150 rpm, 143 Nm a 4.000 rpm, CVT, Euro 6c, 4.400 x 1.831 x 1.653 mm, ejes 2.632 mm, tanque 51 L, baúl 342 L y cinco plazas. La ficha no declara tracción. Precio desde USD 22.000, IVA incluido, en la home y en la página del modelo.',
    fuentes: [
      web('kaiyi-x3-web', 'https://www.kaiyiauto.com.ar/x3.html'),
      pdf(
        'kaiyi-x3-pdf',
        'Ficha técnica Kaiyi X3',
        'https://www.kaiyiauto.com.ar/assets/img/x3/KAIYI_FT_X3.pdf',
        chile
      ),
      novedades,
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '1.5 naftero, 1.499 cm³, inyección multipunto', 'kaiyi-x3-pdf'),
        hecho('Potencia', '114 HP a 6.150 rpm', 'kaiyi-x3-pdf'),
        hecho('Torque', '143 Nm a 4.000 rpm', 'kaiyi-x3-pdf'),
        hecho('Emisiones', 'Euro 6c', 'kaiyi-x3-pdf'),
        hecho('Caja', 'CVT', 'kaiyi-x3-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.400 x 1.831 x 1.653 mm', 'kaiyi-x3-pdf'),
        hecho('Distancia entre ejes', '2.632 mm', 'kaiyi-x3-pdf'),
        hecho('Tanque', '51 L', 'kaiyi-x3-pdf'),
        hecho('Baúl', '342 L', 'kaiyi-x3-pdf'),
        hecho('Plazas', '5', 'kaiyi-x3-pdf'),
        hecho('Neumáticos', '215/60 R17', 'kaiyi-x3-pdf'),
      ]),
      seccion('equipamiento', 'Equipamiento', [
        hecho('Suspensión', 'McPherson adelante y barra de torsión atrás', 'kaiyi-x3-pdf'),
        hecho('Frenos', 'Disco ventilado adelante, disco atrás y freno electrónico con Autohold', 'kaiyi-x3-pdf'),
        hecho('Seguridad', 'Doble airbag delantero, ABS, EBD, ESP, TCS, HHC, HDC, cámara de retroceso y TPMS', 'kaiyi-x3-pdf'),
        hecho('Confort', 'Radio de 10,25 pulgadas y tablero de 7 pulgadas', 'kaiyi-x3-pdf'),
        hecho('Garantía', '5 años o 150.000 km', 'kaiyi-novedades'),
      ]),
    ],
    conflictos: [chile],
    pendientes: ['La ficha no declara la tracción ni el peso.'],
    precios: [desde('kaiyi-x3-web', '1.5 CVT', 22000)],
    public: basePublic({
      descripcion: 'SUV naftero de cinco plazas, con motor 1.5 y caja CVT.',
      combustible: 'Nafta',
      transmision: 'CVT',
      categoria: 'SUV compacto',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 22000 },
      especificaciones: {
        motor: '1.5 naftero',
        potencia: '114 HP',
        traccion: PEND,
        capacidad_tanque: '51 L',
        peso: PEND,
      },
      caracteristicas: [
        'Doble airbag delantero, ESP y cámara de retroceso',
        'Radio de 10,25 pulgadas y baúl de 342 L',
        garantia,
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'kaiyi-x3-pro-2026',
    cobertura: 'integrada',
    correspondencia:
      'La ficha KAIYI_FT_X3_PRO.pdf y el texto de x3pro.html dan 145 HP a 5.500 rpm y 230 Nm a 4.000 rpm, con CVT. El recuadro de la misma página imprime 154 HP: no se usa. La home también dice 145 HP y CVT. Precio desde USD 26.000, IVA incluido.',
    fuentes: [
      web('kaiyi-x3pro-web', 'https://www.kaiyiauto.com.ar/x3pro.html'),
      pdf(
        'kaiyi-x3pro-pdf',
        'Ficha técnica Kaiyi X3 Pro',
        'https://www.kaiyiauto.com.ar/assets/img/x3pro/KAIYI_FT_X3_PRO.pdf',
        chile
      ),
      novedades,
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '1.5 turbo, 1.498 cm³', 'kaiyi-x3pro-pdf'),
        hecho('Potencia', '145 HP a 5.500 rpm', 'kaiyi-x3pro-pdf'),
        hecho('Torque', '230 Nm a 4.000 rpm', 'kaiyi-x3pro-pdf'),
        hecho('Emisiones', 'Euro 6c', 'kaiyi-x3pro-pdf'),
        hecho('Caja', 'CVT', 'kaiyi-x3pro-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.400 x 1.831 x 1.653 mm', 'kaiyi-x3pro-pdf'),
        hecho('Distancia entre ejes', '2.632 mm', 'kaiyi-x3pro-pdf'),
        hecho('Tanque', '51 L', 'kaiyi-x3pro-pdf'),
        hecho('Baúl', '342 L', 'kaiyi-x3pro-pdf'),
        hecho('Plazas', '5', 'kaiyi-x3pro-pdf'),
        hecho('Neumáticos', '215/55 R18', 'kaiyi-x3pro-pdf'),
      ]),
      seccion('equipamiento', 'Equipamiento', [
        hecho('Seguridad', 'Airbags delanteros y laterales, ESP y cámara 360°', 'kaiyi-x3pro-pdf'),
        hecho('Confort', 'Techo panorámico, cargador inalámbrico, radio de 10,25 pulgadas y tablero de 7 pulgadas', 'kaiyi-x3pro-pdf'),
        hecho('Garantía', '5 años o 150.000 km', 'kaiyi-novedades'),
      ]),
    ],
    conflictos: [
      'El recuadro de x3pro.html dice 154 HP. La ficha y el párrafo de la misma página dicen 145 HP y 230 Nm. Se publica 145 HP.',
      chile,
    ],
    pendientes: ['La ficha no declara la tracción ni el peso.'],
    precios: [desde('kaiyi-x3pro-web', '1.5 turbo CVT', 26000)],
    public: basePublic({
      descripcion: 'SUV naftero de cinco plazas, con motor 1.5 turbo y caja CVT.',
      combustible: 'Nafta',
      transmision: 'CVT',
      categoria: 'SUV compacto',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 26000 },
      especificaciones: {
        motor: '1.5 turbo',
        potencia: '145 HP',
        traccion: PEND,
        capacidad_tanque: '51 L',
        peso: PEND,
      },
      caracteristicas: [
        '145 HP y 230 Nm, con caja CVT',
        'Techo panorámico, cámara 360° y llantas de 18 pulgadas',
        garantia,
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'kaiyi-x7-pro-2026',
    cobertura: 'integrada',
    correspondencia:
      'La página x7.html vende el 2.0 turbo de 234 HP, con tracción delantera y siete plazas, desde USD 38.000. La ficha FICHA_TECNICA_KAIYI_X7.pdf titula KYX7 2.0T 7DCT LUX y también imprime una columna 1.6T que no está en el sitio argentino: no se publica. El pie del PDF es de kaiyi.cl y no se publica.',
    fuentes: [
      web('kaiyi-x7-web', 'https://www.kaiyiauto.com.ar/x7.html'),
      pdf(
        'kaiyi-x7-pdf',
        'Ficha técnica Kaiyi X7',
        'https://www.kaiyiauto.com.ar/assets/img/x7/FICHA_TECNICA_KAIYI_X7.pdf',
        `${chile} La columna 1.6T no está en la gama publicada en kaiyiauto.com.ar.`
      ),
      novedades,
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '2.0 turbo, 1.998 cm³, inyección directa', 'kaiyi-x7-pdf'),
        hecho('Potencia', '234 HP a 5.500 rpm', 'kaiyi-x7-pdf'),
        hecho('Torque', '375 Nm entre 1.750 y 4.000 rpm', 'kaiyi-x7-pdf'),
        hecho('Caja', 'DCT de 7 marchas', 'kaiyi-x7-pdf'),
        hecho('Tracción', 'Delantera', 'kaiyi-x7-web'),
        hecho('Consumo', '8,6 km/l en ciudad, 14,5 km/l en carretera y 11,5 km/l mixto', 'kaiyi-x7-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.710 x 1.995 x 1.705 mm', 'kaiyi-x7-pdf'),
        hecho('Distancia entre ejes', '2.800 mm', 'kaiyi-x7-pdf'),
        hecho('Tanque', '60 L', 'kaiyi-x7-pdf'),
        hecho('Baúl', '150 L, o 1.566 L con la segunda y la tercera fila abatidas', 'kaiyi-x7-pdf'),
        hecho('Plazas', '7', 'kaiyi-x7-pdf'),
        hecho('Neumáticos', '255/50 R20', 'kaiyi-x7-pdf'),
      ]),
      seccion('equipamiento', 'Equipamiento', [
        hecho('Seguridad', 'Airbags delanteros, laterales y de cabecera, ACC y frenado automático de emergencia', 'kaiyi-x7-web'),
        hecho('Confort', 'Pantalla de 14,6 pulgadas, cámara 360° y techo panorámico', 'kaiyi-x7-pdf'),
        hecho('Garantía', '5 años o 150.000 km', 'kaiyi-novedades'),
      ]),
    ],
    conflictos: [
      'La ficha trae una columna 1.6T. El sitio argentino solo publica el 2.0 turbo DCT. No se copia el 1.6T.',
      chile,
    ],
    pendientes: ['La ficha no declara el peso.'],
    precios: [desde('kaiyi-x7-web', '2.0 turbo DCT', 38000)],
    public: basePublic({
      descripcion: 'SUV naftero de siete plazas, con motor 2.0 turbo, caja DCT y tracción delantera.',
      combustible: 'Nafta',
      transmision: 'DCT de 7 marchas',
      categoria: 'SUV mediano',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 38000 },
      especificaciones: {
        motor: '2.0 turbo',
        potencia: '234 HP',
        traccion: 'Delantera',
        capacidad_tanque: '60 L',
        peso: PEND,
      },
      caracteristicas: [
        '234 HP y 375 Nm, con DCT de 7 marchas',
        'Siete plazas, pantalla de 14,6 pulgadas y cámara 360°',
        garantia,
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'kaiyi-x7-hybrid-2026',
    cobertura: 'integrada',
    correspondencia:
      'Página x7hybrid.html: híbrido enchufable, hasta 80 km eléctricos, hasta 1.200 km combinados y desde USD 34.500. La ficha KAIYI_FT_X7_Hybrid.pdf, con pie de una empresa GEP, da el 1.5 turbo de 154 HP y 220 Nm, el motor eléctrico de 201 HP y 310 Nm, batería de 18,67 kWh y 80 km WLTC. La home dice hasta 100 km eléctricos: no se usa. El title de la página dice X7 Pro; el nombre publicado es X7 Hybrid.',
    fuentes: [
      web('kaiyi-x7h-web', 'https://www.kaiyiauto.com.ar/x7hybrid.html'),
      pdf(
        'kaiyi-x7h-pdf',
        'Ficha técnica Kaiyi X7 Hybrid',
        'https://www.kaiyiauto.com.ar/assets/img/hybrid/KAIYI_FT_X7_Hybrid.pdf',
        'El pie dice una empresa GEP. La home de Kaiyi dice hasta 100 km eléctricos; la página del modelo y esta ficha dicen 80 km.'
      ),
      novedades,
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '1.5 turbo naftero, 1.499 cm³', 'kaiyi-x7h-pdf'),
        hecho('Potencia', '154 HP a 5.200 rpm', 'kaiyi-x7h-pdf'),
        hecho('Torque', '220 Nm a 2.500 rpm', 'kaiyi-x7h-pdf'),
        hecho('Motor eléctrico', 'Síncrono de imanes permanentes, 201 HP (150 kW) y 310 Nm', 'kaiyi-x7h-pdf'),
        hecho('Batería', 'Fosfato de hierro y litio, 18,67 kWh, con refrigeración líquida', 'kaiyi-x7h-pdf'),
        hecho('Autonomía eléctrica', '80 km WLTC', 'kaiyi-x7h-pdf'),
        hecho('Autonomía combinada', 'Hasta 1.200 km', 'kaiyi-x7h-web'),
        hecho('Consumo', '5,4 km/l mixto WLTC', 'kaiyi-x7h-pdf'),
        hecho('Caja', 'DHT', 'kaiyi-x7h-pdf'),
        hecho('Tracción', 'Delantera', 'kaiyi-x7h-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.710 x 1.955 x 1.715 mm', 'kaiyi-x7h-pdf'),
        hecho('Distancia entre ejes', '2.800 mm', 'kaiyi-x7h-pdf'),
        hecho('Tanque', '60 L', 'kaiyi-x7h-pdf'),
        hecho('Baúl', '150 L, 518 L con la tercera fila abatida y 1.566 L con las dos filas abatidas', 'kaiyi-x7h-pdf'),
        hecho('Plazas', '7', 'kaiyi-x7h-pdf'),
        hecho('Neumáticos', '255/50 R20', 'kaiyi-x7h-pdf'),
      ]),
      seccion('equipamiento', 'Equipamiento', [
        hecho('Confort', 'Pantalla de 15,6 pulgadas, cámara de 540°, techo panorámico y tapizado de eco-cuero NAPPA', 'kaiyi-x7h-web'),
        hecho('Garantía', '5 años o 150.000 km', 'kaiyi-novedades'),
      ]),
    ],
    conflictos: [
      'La home dice hasta 100 km de autonomía eléctrica. La página del modelo y la ficha dicen 80 km WLTC. Se publican 80 km.',
      'El title HTML de x7hybrid.html dice Kaiyi X7 Pro. El nombre de la página y de la home es X7 Hybrid.',
    ],
    pendientes: ['La ficha no declara el peso ni una potencia combinada distinta de la del motor eléctrico.'],
    precios: [desde('kaiyi-x7h-web', '1.5 turbo DHT', 34500)],
    public: basePublic({
      descripcion: 'SUV híbrido enchufable de siete plazas, con tracción delantera y caja DHT.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: 'DHT',
      categoria: 'SUV mediano',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 34500 },
      especificaciones: {
        motor: '1.5 turbo e híbrido enchufable',
        potencia: '154 HP el naftero y 201 HP el eléctrico',
        traccion: 'Delantera',
        capacidad_tanque: '60 L',
        peso: PEND,
      },
      caracteristicas: [
        'Hasta 80 km WLTC en modo eléctrico y batería de 18,67 kWh',
        'Siete plazas, pantalla de 15,6 pulgadas y cámara de 540°',
        garantia,
      ],
      anioNota: anio,
    }),
  }),
];
