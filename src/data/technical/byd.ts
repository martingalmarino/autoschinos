import { CONSULTA_FECHA_DIC } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, PEND, precio, seccion, SIN_TANQUE } from './helpers';

const dolphin = fuente(
  'byd-dolphin',
  'PDF Dolphin Mini Argentina',
  'https://www.byd.com/material/byd-site/ar/flyers_argentina/new/AR-BYD-DOLPHIN-MINI-20250829.pdf',
  'primaria',
  'Archivo 20250829, enlazado en la página argentina',
  'GL y GS no se mezclan con fichas de lanzamiento de 55 kW o 38,88 kWh.'
);
const dolphinWeb = fuente(
  'byd-dolphin-web',
  'Página Dolphin Mini',
  'https://www.byd.com/ar/car/dolphin-mini',
  'primaria',
  'Página comercial vigente en la consulta',
  'Publica 10–80 % en 30 minutos sin identificar condiciones.'
);
const song = fuente(
  'byd-song',
  'PDF Song Pro Argentina',
  'https://www.byd.com/material/byd-site/ar/flyers_argentina/new/AR-BYD-SONG-PRO-20250903.pdf',
  'primaria',
  'Archivo 20250903',
  'No sumar potencias. El PDF advierte variación regional.'
);
const songConfig = fuente(
  'byd-song-config',
  'Configurador Song Pro',
  'https://www.byd.com/ar/order/order-song-pro',
  'primaria',
  'Consultado el 16/12/2026',
  'GL (71 km) USD 35.490 en todas las combinaciones. GS (100 km): USD 36.990 con interior Gravel Beige y USD 37.490 con interior Black.',
  CONSULTA_FECHA_DIC
);
const yuan = fuente(
  'byd-yuan',
  'PDF Yuan Pro GS',
  'https://www.byd.com/material/byd-site/ar/flyers_argentina/new/AR-BYD-YUAN-PRO-GS-20250828.pdf',
  'primaria',
  'Archivo 20250828, versión GS',
  'El rótulo “combustión interna” del PDF es un error y no se copia. No acredita el equipamiento GL.'
);
const yuanConfig = fuente(
  'byd-yuan-config',
  'Configurador Yuan Pro',
  'https://www.byd.com/ar/order/order-yuan-pro',
  'primaria',
  'Consultado el 19/12/2026',
  'GL USD 30.990 y GS USD 31.990 en todas las combinaciones. BYD indica que los precios están sujetos a cambios.',
  CONSULTA_FECHA_DIC
);
const dolphinDealer = fuente(
  'byd-dolphin-argendreams',
  'concesionaria oficial BYD ArgenDreams',
  'https://bydargendreams.com.ar/modelos/dolphinmini/',
  'secundaria',
  'Consultado el 19/12/2026',
  'Precio de concesionaria: GL USD 23.990 y GS USD 24.990. BYD Argentina no informa un precio de lista vigente para el Dolphin Mini.',
  CONSULTA_FECHA_DIC
);
const precios = fuente(
  'byd-precios-2025',
  'Comunicado de precios BYD Argentina',
  'https://www.byd.com/ar/news-list/byd-en-argentina',
  'historica',
  '8/10/2025',
  'Precio histórico. No hay vigencia 2026 probada. Garantía: vehículo 6 años; batería y motor 8 años, sin kilometraje en el comunicado.'
);
const fin = fuente(
  'byd-fin-2026',
  'Comunicado de financiación',
  'https://www.byd.com/ar/news-list/byd-promueve-el-acceso-a-la-movilidad-de-nuevas-energias-con-financiacion-a-tasa-0-y-cuotas-fijas',
  'primaria',
  '18/9/2026',
  'Confirma financiación. No publica precios nuevos ni declara vigentes los de 2025.'
);

const anio = anioDe('PDF argentino 2025 con aviso de variación regional; no certifica la etiqueta MY2025 del catálogo');
const vig = 'Comunicado del 8/10/2025. El comunicado del 18/9/2026 no actualiza estos precios ni prueba que sigan vigentes.';

export const bydSheets = [
  ficha({
    id: 'byd-dolphin-mini-2025',
    cobertura: 'integrada',
    correspondencia:
      'El PDF actual publica 65 kW y 175 Nm en GL y GS, con baterías de 30,08 y 43,2 kWh y autonomías de 280 y 380 km NEDC. No se usa la ficha de lanzamiento de 55 kW o 38,88 kWh. La web dice 10–80 % en 30 minutos sin condiciones.',
    fuentes: [dolphin, dolphinWeb, precios, fin, dolphinDealer],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Potencia', '65 kW en GL y en GS', 'byd-dolphin'),
        hecho('Torque', '175 Nm en GL y en GS', 'byd-dolphin'),
        hecho('Plazas', '4', 'byd-dolphin'),
      ]),
      seccion('ev', 'Batería y carga', [
        hecho('GL', '30,08 kWh y 280 km NEDC', 'byd-dolphin'),
        hecho('GS', '43,2 kWh y 380 km NEDC', 'byd-dolphin'),
        hecho('AC', '11 kW', 'byd-dolphin'),
        hecho('DC', '65 kW en GL y 85 kW en GS, conector CCS2', 'byd-dolphin'),
        hecho('Web', '10–80 % en 30 minutos, sin condiciones identificadas', 'byd-dolphin-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '3.990 × 1.720 × 1.590 mm', 'byd-dolphin'),
        hecho('Distancia entre ejes', '2.500 mm', 'byd-dolphin'),
        hecho('Baúl', '308 L', 'byd-dolphin'),
        hecho('Neumáticos', '185/55 R16', 'byd-dolphin'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags', '6 y controles de estabilidad', 'byd-dolphin'),
        hecho('ADAS del PDF', 'Incluye ACC, AEB, LDW y LCC', 'byd-dolphin'),
      ]),
      seccion('confort', 'Confort', [
        hecho('Pantallas', 'Giratoria de 10,1 pulgadas e instrumental de 7', 'byd-dolphin'),
        hecho('Conectividad', 'Apple CarPlay y Android Auto', 'byd-dolphin'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Comunicado de octubre 2025', 'Vehículo 6 años; batería y motor 8 años, sin kilometraje en ese texto', 'byd-precios-2025', 'historico'),
      ]),
    ],
    conflictos: [],
    pendientes: ['El extracto no indica tracción ni tipo de caja.'],
    precios: [
      precio({ version: 'Dolphin Mini GL', lista: 22990, fechaLista: '8/10/2025', vigencia: vig, fuenteId: 'byd-precios-2025', estado: 'historico' }),
      precio({ version: 'Dolphin Mini GS', lista: 23990, fechaLista: '8/10/2025', vigencia: vig, fuenteId: 'byd-precios-2025', estado: 'historico' }),
      precio({
        version: 'Dolphin Mini GL',
        lista: 23990,
        fechaLista: '19/12/2026',
        vigencia: 'Precio de concesionaria. Página de ArgenDreams, consultada el 19/12/2026. La página no imprime un vencimiento.',
        exclusiones: 'Precio de concesionaria informado por ArgenDreams. BYD Argentina no informa un precio de lista vigente para el Dolphin Mini.',
        fuenteId: 'byd-dolphin-argendreams',
        estado: 'lista-fechada',
      }),
      precio({
        version: 'Dolphin Mini GS',
        lista: 24990,
        fechaLista: '19/12/2026',
        vigencia: 'Precio de concesionaria. Página de ArgenDreams, consultada el 19/12/2026. La página no imprime un vencimiento.',
        exclusiones: 'Precio de concesionaria informado por ArgenDreams. BYD Argentina no informa un precio de lista vigente para el Dolphin Mini.',
        fuenteId: 'byd-dolphin-argendreams',
        estado: 'lista-fechada',
      }),
    ],
    public: basePublic({
      descripcion:
        'Hatchback eléctrico. Las versiones GL y GS tienen 65 kW, con baterías y autonomías NEDC distintas.',
      combustible: '100% Eléctrico',
      transmision: 'Sin confirmar',
      precio:
        'Precio de concesionaria. ArgenDreams, consultada el 19/12/2026: GL USD 23.990 y GS USD 24.990.',
      precioOrden: { moneda: 'USD', monto: 23990 },
      especificaciones: {
        motor: 'Eléctrico',
        potencia: '65 kW',
        traccion: PEND,
        capacidad_tanque: SIN_TANQUE,
        peso: PEND,
      },
      caracteristicas: [
        'GL y GS: 65 kW y 175 Nm',
        'Baterías y autonomías NEDC distintas por versión',
        '6 airbags, ACC, AEB, LDW y LCC',
        'Pantalla giratoria de 10,1 pulgadas',
      ],
      anioNota: anio,
      avisoCorto: 'PDF actual de 65 kW. No se usa la ficha de 38,88 kWh.',
    }),
  }),
  ficha({
    id: 'byd-song-pro-dmi-2025',
    cobertura: 'integrada',
    correspondencia:
      'PHEV. Térmico 1.5 de 78 kW/130 Nm y eléctrico de 145 kW/300 Nm. No se suman. GL y GS tienen baterías Blade, autonomías y ADAS distintos. Tanque 52 L. El precio de octubre 2025 es histórico.',
    fuentes: [song, songConfig, precios, fin],
    secciones: [
      seccion('motor', 'Motores', [
        hecho('Nafta', '1.5, 78 kW y 130 Nm', 'byd-song'),
        hecho('Eléctrico', '145 kW y 300 Nm', 'byd-song'),
      ]),
      seccion('traccion', 'Tracción', [
        hecho('Tracción', 'Delantera', 'byd-song'),
      ]),
      seccion('ev', 'Batería y autonomía', [
        hecho('GL', 'Blade 12,9 kWh, 71 km eléctricos NEDC y 1.001 km combinados', 'byd-song'),
        hecho('GS', 'Blade 18,3 kWh, 100 km eléctricos NEDC y 1.030 km combinados', 'byd-song'),
        hecho('Carga', 'AC 6,6 kW, conector Tipo 2', 'byd-song'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.738 × 1.860 × 1.710 mm', 'byd-song'),
        hecho('Distancia entre ejes', '2.712 mm', 'byd-song'),
        hecho('Tanque', '52 L', 'byd-song'),
        hecho('Neumáticos', '225/60 R18', 'byd-song'),
      ]),
      seccion('chasis', 'Suspensión y frenos', [
        hecho('Suspensión', 'McPherson y multibrazo', 'byd-song'),
        hecho('Frenos', 'Discos ventilados y discos', 'byd-song'),
      ]),
      seccion('seguridad', 'Seguridad por versión', [
        hecho('Común', '6 airbags y ESC', 'byd-song'),
        hecho('GL', 'Crucero convencional', 'byd-song'),
        hecho('GS', 'ACC, AEB, BSD, RCTA y el resto de ADAS de esa versión', 'byd-song'),
      ]),
      seccion('confort', 'Confort', [
        hecho('Pantallas', '12,8 y instrumental de 8,8 pulgadas, Android Auto y Apple CarPlay', 'byd-song'),
        hecho('Clima', 'Bizona', 'byd-song'),
        hecho('Solo GS', 'Techo y carga inalámbrica', 'byd-song'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Comunicado de octubre 2025', 'Vehículo 6 años; batería y motor 8 años, sin kilometraje en ese texto', 'byd-precios-2025', 'historico'),
      ]),
    ],
    conflictos: [],
    pendientes: [
      'Carga DC: no está en el extracto.',
      'El extracto indica tracción delantera y no indica el tipo de caja.',
    ],
    precios: [
      precio({ version: 'Song Pro GL', lista: 34990, fechaLista: '8/10/2025', vigencia: vig, fuenteId: 'byd-precios-2025', estado: 'historico' }),
      precio({ version: 'Song Pro GS', lista: 36990, fechaLista: '8/10/2025', vigencia: vig, fuenteId: 'byd-precios-2025', estado: 'historico' }),
      precio({
        version: 'Song Pro GL',
        lista: 35490,
        fechaLista: 'no explicitada',
        vigencia: 'Configurador oficial, consultado el 16/12/2026. El GL de 71 km sale igual en todas las combinaciones. No hay fecha de fin.',
        exclusiones: 'BYD indica que el precio está sujeto a cambios y remite al distribuidor.',
        fuenteId: 'byd-song-config',
        estado: 'observado-sin-vencimiento',
      }),
      precio({
        version: 'Song Pro GS, interior Gravel Beige',
        lista: 36990,
        fechaLista: 'no explicitada',
        vigencia: 'Configurador oficial, consultado el 16/12/2026. GS de 100 km con el interior Gravel Beige. No hay fecha de fin.',
        exclusiones: 'BYD indica que el precio está sujeto a cambios y remite al distribuidor.',
        fuenteId: 'byd-song-config',
        estado: 'observado-sin-vencimiento',
      }),
      precio({
        version: 'Song Pro GS, interior Black',
        lista: 37490,
        fechaLista: 'no explicitada',
        vigencia: 'Configurador oficial, consultado el 16/12/2026. GS de 100 km con el interior Black. No hay fecha de fin.',
        exclusiones: 'BYD indica que el precio está sujeto a cambios y remite al distribuidor.',
        fuenteId: 'byd-song-config',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'El BYD Song Pro DM-i es un SUV híbrido enchufable de cinco plazas que se vende en Argentina en dos versiones, GL y GS. Combina un motor naftero 1.5 de 78 kW con uno eléctrico de 145 kW y mide 4.738 mm de largo, 1.860 mm de ancho y 1.710 mm de alto.',
      combustible: 'Híbrido enchufable (Nafta + Eléctrico)',
      transmision: 'Sin confirmar',
      precio:
        'Configurador del 16/12/2026: GL USD 35.490; GS interior Gravel Beige USD 36.990; GS interior Black USD 37.490. Sin fecha de fin.',
      precioOrden: { moneda: 'USD', monto: 35490 },
      especificaciones: {
        motor: '1.5 nafta 78 kW + eléctrico 145 kW',
        potencia: 'Sin cifra única',
        traccion: 'Delantera',
        capacidad_tanque: '52 L',
        peso: PEND,
      },
      caracteristicas: [
        'GL: crucero convencional. GS: ACC, AEB, BSD y RCTA',
        '6 airbags y ESC',
        'Pantalla de 12,8 pulgadas y climatizador bizona',
        'Techo y carga inalámbrica solo en GS',
      ],
      anioNota: anio,
      avisoCorto: 'No se suman las potencias. GL y GS quedan separados.',
    }),
  }),
  ficha({
    id: 'byd-yuan-pro-2025',
    cobertura: 'integrada',
    correspondencia:
      'El PDF es la versión GS: 130 kW, 290 Nm, batería de 45,12 kWh y 380 km NEDC. No se copian 136 HP, 50 kWh ni 401 km, ni el rótulo erróneo de combustión. El equipamiento no se extiende a GL.',
    fuentes: [yuan, precios, fin, yuanConfig],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Potencia', '130 kW', 'byd-yuan'),
        hecho('Torque', '290 Nm', 'byd-yuan'),
        hecho('Tracción', 'Delantera', 'byd-yuan'),
      ]),
      seccion('ev', 'Batería y carga', [
        hecho('Batería', '45,12 kWh', 'byd-yuan'),
        hecho('Autonomía', '380 km NEDC', 'byd-yuan'),
        hecho('Carga', 'AC 7 kW y DC 65 kW', 'byd-yuan'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.310 × 1.830 × 1.675 mm', 'byd-yuan'),
        hecho('Distancia entre ejes', '2.620 mm', 'byd-yuan'),
        hecho('Baúl', '265 / 1.210 L', 'byd-yuan'),
        hecho('Peso', '1.550 kg', 'byd-yuan'),
      ]),
      seccion('chasis', 'Suspensión', [
        hecho('Suspensión', 'McPherson y eje torsional', 'byd-yuan'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('GS', '6 airbags, ESC, ADAS y cámara panorámica', 'byd-yuan'),
      ]),
      seccion('confort', 'Confort', [
        hecho('GS', 'Pantalla de 12,8 pulgadas, Android Auto, Apple CarPlay y techo panorámico', 'byd-yuan'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Comunicado de octubre 2025', 'Vehículo 6 años; batería y motor 8 años, sin kilometraje en ese texto', 'byd-precios-2025', 'historico'),
      ]),
    ],
    conflictos: [
      'El PDF rotula por error “combustión interna”. El vehículo de esa ficha es eléctrico y el rótulo no se publica.',
    ],
    pendientes: [
      'Ficha GL: este PDF no acredita su equipamiento.',
      'El extracto indica tracción delantera y no indica el tipo de caja.',
    ],
    precios: [
      precio({ version: 'Yuan Pro GL', lista: 29990, fechaLista: '8/10/2025', vigencia: vig, fuenteId: 'byd-precios-2025', estado: 'historico', nota: 'El precio GL no trae la ficha técnica GL.' }),
      precio({ version: 'Yuan Pro GS', lista: 30990, fechaLista: '8/10/2025', vigencia: vig, fuenteId: 'byd-precios-2025', estado: 'historico' }),
      precio({
        version: 'Yuan Pro GL',
        lista: 30990,
        fechaLista: 'no explicitada',
        vigencia: 'Configurador oficial, consultado el 19/12/2026. El GL sale igual en todas las combinaciones. No hay fecha de fin.',
        exclusiones: 'BYD indica que el precio está sujeto a cambios y remite al distribuidor.',
        fuenteId: 'byd-yuan-config',
        estado: 'observado-sin-vencimiento',
      }),
      precio({
        version: 'Yuan Pro GS',
        lista: 31990,
        fechaLista: 'no explicitada',
        vigencia: 'Configurador oficial, consultado el 19/12/2026. El GS sale igual en todas las combinaciones. No hay fecha de fin.',
        exclusiones: 'BYD indica que el precio está sujeto a cambios y remite al distribuidor.',
        fuenteId: 'byd-yuan-config',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'SUV eléctrico en versión GS: 130 kW, batería de 45,12 kWh y 380 km NEDC.',
      combustible: '100% Eléctrico',
      transmision: 'Sin confirmar',
      precio:
        'Configurador del 19/12/2026: GL USD 30.990 y GS USD 31.990. Sin fecha de fin.',
      precioOrden: { moneda: 'USD', monto: 30990 },
      especificaciones: {
        motor: 'Eléctrico',
        potencia: '130 kW',
        traccion: 'Delantera',
        capacidad_tanque: SIN_TANQUE,
        peso: '1.550 kg (GS)',
      },
      caracteristicas: [
        '6 airbags, ESC, ADAS y cámara panorámica',
        'Pantalla de 12,8 pulgadas y techo panorámico',
      ],
      anioNota: anio,
      avisoCorto: 'Ficha GS. Se retiraron 50 kWh y 401 km.',
    }),
  }),
];
