import { CONSULTA_FECHA_ALTA_2612, CONSULTA_FECHA_CARGA, CONSULTA_FECHA_DIC } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, PEND, precio, seccion } from './helpers';

const C = CONSULTA_FECHA_DIC;

const exclusionesChery =
  'Excluye administrativos, patentamiento, seguro de transporte y flete. Pesos según tipo de cambio acordado al cierre.';

const listaChery = fuente(
  'chery-lista-20261218',
  'Lista pública Chery Argentina N°16',
  'https://chery.com.ar/lista_de_precios',
  'primaria',
  '4/12/2026, lista N°16',
  'Precio público sugerido con impuestos.',
  C
);
const himlaPdf = fuente(
  'chery-himla-pdf',
  'Ficha técnica Chery Himla',
  'https://chery.com.ar/ficha_tecnica/himla',
  'primaria',
  'Septiembre 2026',
  undefined,
  C
);
const himlaWeb = fuente(
  'chery-himla-web',
  'Página Chery Himla',
  'https://chery.com.ar/himla',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);
const t7mhevPdf = fuente(
  'chery-tiggo7-mhev-pdf',
  'Ficha técnica Tiggo 7 Hybrid 1.5 MHEV Premium',
  'https://chery.com.ar/ficha_tecnica/tiggo7prohybrid',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);
const t7phevPdf = fuente(
  'chery-tiggo7-phev-pdf',
  'Ficha técnica Tiggo 7 Pro Hybrid 1.5T PHEV Premium',
  'https://chery.com.ar/ficha_tecnica/tiggo7csh',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);
const t7mhevWeb = fuente(
  'chery-tiggo7-mhev-web',
  'Página Tiggo 7 Pro Hybrid',
  'https://chery.com.ar/tiggo7prohybrid',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);
const t7cshWeb = fuente(
  'chery-tiggo7-csh-web',
  'Página Tiggo 7 CSH',
  'https://chery.com.ar/tiggo7csh',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);

const t9Pdf = fuente(
  'jac-t9-pdf',
  'Ficha técnica JAC T9',
  'https://jacargentina.com.ar/wp-content/uploads/2025/11/20250922_jac_t9_fichatecnica.pdf',
  'primaria',
  '22/9/2025',
  undefined,
  C
);
const t9Web = fuente(
  'jac-t9-web',
  'Página JAC T9',
  'https://jacargentina.com.ar/modelos/jact9/',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);
const js6Pdf = fuente(
  'jac-js6-pdf',
  'Ficha técnica JAC JS6 PHEV',
  'https://jacargentina.com.ar/wp-content/uploads/2025/11/20251003_jac_js6phev_fichatecnica.pdf',
  'primaria',
  '3/10/2025',
  undefined,
  C
);
const js6Web = fuente(
  'jac-js6-web',
  'Página JAC JS6 PHEV',
  'https://jacargentina.com.ar/modelos/jacjs6-phev/',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);

const sharkPdf = fuente(
  'byd-shark-pdf',
  'Ficha técnica BYD Shark Argentina',
  'https://www.byd.com/material/byd-site/ar/shark/BYD-SHARK-ARG.pdf',
  'primaria',
  'Febrero 2026, versión GS',
  undefined,
  C
);
const sharkWeb = fuente(
  'byd-shark-web',
  'Página BYD Shark',
  'https://www.byd.com/ar/byd-shark',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);
const autocosmosByd = fuente(
  'byd-autocosmos-20261218',
  'Catálogo de Autocosmos',
  undefined,
  'secundaria',
  'Consultado el 18/12/2026',
  'Precio de lista en dólares del catálogo vigente de BYD.',
  C
);
const attoPdf = fuente(
  'byd-atto2-pdf',
  'Ficha técnica BYD Atto 2 DM-i 2026',
  'https://www.byd.com/material/byd-site/ar/atto-2-dmi/FICHA-TECNICA-ATTO2-DM-i-2026.pdf',
  'primaria',
  '4/3/2026, versión GS',
  undefined,
  C
);
const attoWeb = fuente(
  'byd-atto2-web',
  'Página BYD Atto 2 DM-i',
  'https://www.byd.com/ar/car/BYDATTO2DM-i',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);
const attoOrden = fuente(
  'byd-atto2-orden',
  'Configurador BYD Atto 2 DM-i',
  'https://www.byd.com/ar/order/order-atto2',
  'primaria',
  'Consultado el 26/12/2026',
  'El configurador muestra la versión YUAN PRO DM-i GS, que el sitio presenta como Atto 2 DM-i, y precio de compra USD 33.990.',
  CONSULTA_FECHA_ALTA_2612
);
const seal5News = fuente(
  'byd-seal5-news',
  'Comunicado BYD Seal 5 DM-i',
  'https://www.byd.com/ar/news-list/BYD-presento-SEAL-5-DM-i-con-la-mayor-autonomia-combinada-del-mercado-argentino',
  'primaria',
  '3/9/2026',
  undefined,
  C
);
const seal5Web = fuente(
  'byd-seal5-web',
  'Página BYD Seal 5 DM-i',
  'https://www.byd.com/ar/byd-seal-5',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);
const seal5Pdf = fuente(
  'byd-seal5-pdf',
  'Ficha técnica BYD Seal 5 DM-i',
  'https://www.byd.com/material/__CN/byd-site/ar/flyers_argentina/Ficha_Tecnica-SEAL_5_DM-i%20ARG.pdf',
  'primaria',
  'Consultado el 19/12/2026',
  'La ficha imprime 7,68 kWh y estándar de carga AC 3,3. La unidad de esa fila dice kWh; el valor es la potencia del cargador de a bordo.',
  CONSULTA_FECHA_CARGA
);
const sealuNews = fuente(
  'byd-sealu-news',
  'Comunicado BYD Seal U DM-i',
  'https://www.byd.com/ar/news-list/BYD-presenta-SEAL-U-DM-i-un-nuevo-referente-en-tecnologia-seguridad-y-eficiencia-en-Argentina',
  'primaria',
  '26/6/2026',
  undefined,
  C
);
const sealuWeb = fuente(
  'byd-sealu-web',
  'Página BYD Seal U DM-i',
  'https://www.byd.com/ar/seal-u-dmi',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);
const sealuPdf = fuente(
  'byd-sealu-pdf',
  'Ficha técnica BYD Seal U DM-i',
  'https://www.byd.com/material/byd-site/ar/sealudmi/2026%2006%20Ficha%20tenica%20-%20BYD%20SEAL%20U%20DM-i%20ARG.pdf',
  'primaria',
  'Junio 2026, consultado el 19/12/2026',
  'Publica batería de 18,3 kWh y estándar de carga AC 6,6 kW.',
  CONSULTA_FECHA_CARGA
);

const cs55Web = fuente(
  'changan-cs55-web',
  'Página Changan CS55 Plus PHEV',
  'https://changan.com.ar/modelos/cs55',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);
const cs55Pdf = fuente(
  'changan-cs55-pdf',
  'Ficha técnica Changan CS55 Plus PHEV',
  'https://changan.com.ar/FT%20-%20Changan%20-%20CS55%20PLUS%20PHEV.pdf',
  'primaria',
  '18/11/2025',
  undefined,
  C
);
const eadoWeb = fuente(
  'changan-eado-web',
  'Página Changan EADO Plus PHEV',
  'https://changan.com.ar/modelos/eado-plus',
  'primaria',
  'Consultado el 18/12/2026',
  undefined,
  C
);
const eadoPdf = fuente(
  'changan-eado-pdf',
  'Ficha técnica Changan EADO Plus PHEV',
  'https://changan.com.ar/FT-EADO-PLUS-PHEV.pdf',
  'primaria',
  '3/8/2026',
  undefined,
  C
);

const anio = anioDe('documentación oficial consultada el 18/12/2026');

export const gama2026Sheets = [
  ficha({
    id: 'chery-himla-2026',
    cobertura: 'integrada',
    correspondencia:
      'Lista N°16 del 4/12/2026, con impuestos. La ficha PDF de septiembre 2026 cubre Comfort MT6 4x2 y Luxury AT8 4x4.',
    fuentes: [himlaPdf, himlaWeb, listaChery],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '4 cilindros turbodiésel con intercooler, 2.298 cm³', 'chery-himla-pdf'),
        hecho('Potencia', '161 CV (118 kW) y 420 Nm', 'chery-himla-pdf'),
        hecho('Distribución', 'Cadena', 'chery-himla-pdf'),
        hecho('Emisiones', 'Euro 5', 'chery-himla-pdf'),
        hecho('Combustible', 'Diésel grado 3', 'chery-himla-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Comfort', 'Manual de 6 marchas, tracción 4x2', 'chery-himla-pdf'),
        hecho('Luxury', 'Automática de 8 marchas, 4x2, 4x4 High y 4x4 Low, con bloqueo de diferencial trasero', 'chery-himla-pdf'),
        hecho('Dirección', 'Hidráulica', 'chery-himla-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '5.320 × 1.920 × 1.865 mm', 'chery-himla-pdf'),
        hecho('Distancia entre ejes', '3.230 mm', 'chery-himla-pdf'),
        hecho('Caja de carga', '1.530 × 1.620 × 515 mm, 1.276 L', 'chery-himla-pdf'),
        hecho('Carga y remolque', '1.000 kg de carga y 3.000 kg de remolque', 'chery-himla-pdf'),
        hecho('Peso en vacío', '2.020 kg (Comfort) y 2.160 kg (Luxury)', 'chery-himla-pdf'),
        hecho('Peso bruto', '3.020 kg (Comfort) y 3.160 kg (Luxury)', 'chery-himla-pdf'),
        hecho('Tanque', '80 L', 'chery-himla-pdf'),
        hecho('Vadeo', '600 mm', 'chery-himla-pdf'),
        hecho('Neumáticos', '245/70 R17 (Comfort) y 265/60 R18 (Luxury)', 'chery-himla-pdf'),
        hecho('Suspensión', 'Doble horquilla adelante y eje rígido con elásticos atrás', 'chery-himla-pdf'),
        hecho('Frenos', 'Discos adelante y atrás', 'chery-himla-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '7: frontales, laterales, de cortina y de rodilla para el conductor', 'chery-himla-web'),
        hecho('Asistencias', 'ABS, EBD, ESP, TCS, HAC, HDC y EBA', 'chery-himla-pdf'),
        hecho('Pantallas', 'Comfort: instrumental de 7 pulgadas y multimedia LED de 12,3. Luxury: instrumental LED de 9,2 pulgadas y multimedia LED de 15,6', 'chery-himla-pdf'),
        hecho('Garantía', '7 años o 150.000 km', 'chery-himla-pdf'),
      ]),
      seccion('consumo', 'Consumo', [
        hecho('Comfort, ciclo mixto', '8,9 L/100 km', 'chery-himla-pdf'),
        hecho('Luxury, ciclo mixto', '8,6 L/100 km', 'chery-himla-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'Comfort MT6 4x2',
        lista: 32500,
        fechaLista: '4/12/2026',
        vigencia: 'Desde el 4/12/2026 hasta el reemplazo de la lista.',
        exclusiones: exclusionesChery,
        fuenteId: 'chery-lista-20261218',
        estado: 'lista-fechada',
      }),
      precio({
        version: 'Luxury AT8 4x4',
        lista: 40900,
        fechaLista: '4/12/2026',
        vigencia: 'Desde el 4/12/2026 hasta el reemplazo de la lista.',
        exclusiones: exclusionesChery,
        fuenteId: 'chery-lista-20261218',
        estado: 'lista-fechada',
      }),
    ],
    public: basePublic({
      descripcion:
        'Pick-up doble cabina diésel 2.3 de 161 CV y 420 Nm, con caja manual de 6 marchas o automática de 8.',
      combustible: 'Diésel',
      transmision: 'MT6 4x2 o AT8 4x4, según versión',
      precio: 'USD 32.500 — Comfort MT6 4x2, lista Chery 4/12/2026.',
      precioOrden: { moneda: 'USD', monto: 32500 },
      especificaciones: {
        motor: '2.298 cm³ turbodiésel',
        potencia: '161 CV y 420 Nm',
        traccion: '4x2 o 4x4, según versión',
        capacidad_tanque: '80 L',
        peso: '2.020 kg (Comfort) y 2.160 kg (Luxury)',
      },
      caracteristicas: [
        '7 airbags, ABS, ESP y control de tracción',
        'Carga de 1.000 kg y remolque de 3.000 kg',
        'Comfort con multimedia de 12,3 pulgadas; Luxury con multimedia de 15,6 y cámara 360°',
        'Garantía de 7 años o 150.000 km',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'chery-tiggo-7-pro-2026',
    cobertura: 'integrada',
    correspondencia:
      'La lista N°16 agrupa las dos versiones como Tiggo 7 Pro Hybrid. El MHEV se vende en tiggo7prohybrid y el PHEV, comercializado también como Tiggo 7 CSH, en tiggo7csh. Las carrocerías no se unifican.',
    fuentes: [t7mhevPdf, t7phevPdf, t7mhevWeb, t7cshWeb, listaChery],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('MHEV', '1.498 cm³, 4 cilindros turbo, 108 kW / 147 CV a 5.500 rpm y 230 Nm a 4.000 rpm, sistema 48 V', 'chery-tiggo7-mhev-pdf'),
        hecho('PHEV térmico', '1.499 cm³, 4 cilindros turbo de inyección directa, 105 kW y 215 Nm', 'chery-tiggo7-phev-pdf'),
        hecho('PHEV eléctrico', '150 kW y 310 Nm', 'chery-tiggo7-phev-pdf'),
        hecho('PHEV combinado', '278 CV y 365 Nm', 'chery-tiggo7-phev-pdf'),
        hecho('Emisiones', 'Euro 6B', 'chery-tiggo7-mhev-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('MHEV', 'CVT, tracción delantera, nafta RON 92', 'chery-tiggo7-mhev-pdf'),
        hecho('PHEV', 'DHT-150, tracción delantera, nafta RON 95', 'chery-tiggo7-phev-pdf'),
      ]),
      seccion('phev', 'Batería y prestaciones del PHEV', [
        hecho('Batería', 'LFP CATL, 18,4 kWh y 350 V', 'chery-tiggo7-phev-pdf'),
        hecho('Conectores', 'Tipo 2 (CA) y CCS2 (CC)', 'chery-tiggo7-phev-pdf'),
        hecho('Carga', '6,6 kW en alterna y 40 kW en continua', 'chery-tiggo7-phev-pdf'),
        hecho('V2L', '3,3 kW', 'chery-tiggo7-phev-pdf'),
        hecho('Autonomía eléctrica', '93 km NEDC', 'chery-tiggo7-phev-pdf'),
        hecho('0–100 y máxima', '8,5 s y 180 km/h', 'chery-tiggo7-phev-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('MHEV', '4.500 × 1.842 × 1.705 mm, entre ejes 2.670 mm', 'chery-tiggo7-mhev-pdf'),
        hecho('PHEV', '4.553 × 1.862 × 1.696 mm, entre ejes 2.670 mm', 'chery-tiggo7-phev-pdf'),
        hecho('Peso en vacío del MHEV', '1.605 kg', 'chery-tiggo7-mhev-pdf'),
        hecho('Peso en vacío del PHEV', '1.865 kg', 'chery-tiggo7-phev-pdf'),
        hecho('Baúl del MHEV', '450 L', 'chery-tiggo7-mhev-pdf'),
        hecho('Baúl del PHEV', '547 L', 'chery-tiggo7-phev-pdf'),
        hecho('Tanque del MHEV', '51 L', 'chery-tiggo7-mhev-pdf'),
        hecho('Tanque del PHEV', '60 L', 'chery-tiggo7-phev-pdf'),
        hecho('Plazas', '5', 'chery-tiggo7-mhev-pdf'),
        hecho('Neumáticos', '225/60 R18', 'chery-tiggo7-mhev-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags MHEV', '6: dos frontales, dos laterales delanteros y dos de cortina', 'chery-tiggo7-mhev-pdf'),
        hecho('Airbags PHEV', '7: dos frontales, dos laterales delanteros, dos de cortina y uno de rodilla', 'chery-tiggo7-phev-pdf'),
        hecho('Pantallas', 'Instrumental y multimedia de 12,3 pulgadas, audio Sony de 8 parlantes', 'chery-tiggo7-mhev-pdf'),
        hecho('Cámara del MHEV', '360°', 'chery-tiggo7-mhev-pdf'),
        hecho('Cámara del PHEV', '540°', 'chery-tiggo7-phev-pdf'),
        hecho('Garantía', '7 años o 150.000 km. El tren motriz HEV/PHEV suma 8 años o 150.000 km', 'chery-tiggo7-phev-pdf'),
      ]),
      seccion('consumo', 'Consumo del MHEV', [
        hecho('Ciclo mixto', '8,2 L/100 km', 'chery-tiggo7-mhev-pdf'),
        hecho('Urbano y extraurbano', '10,0 y 7,2 L/100 km', 'chery-tiggo7-mhev-pdf'),
        hecho('CO2 mixto', '150 g/km', 'chery-tiggo7-mhev-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: '1.5T MHEV Premium',
        lista: 30500,
        fechaLista: '4/12/2026',
        vigencia: 'Desde el 4/12/2026 hasta el reemplazo de la lista.',
        exclusiones: exclusionesChery,
        fuenteId: 'chery-lista-20261218',
        estado: 'lista-fechada',
      }),
      precio({
        version: '1.5T PHEV Premium',
        lista: 38100,
        fechaLista: '4/12/2026',
        vigencia: 'Desde el 4/12/2026 hasta el reemplazo de la lista.',
        exclusiones: exclusionesChery,
        fuenteId: 'chery-lista-20261218',
        estado: 'lista-fechada',
      }),
    ],
    public: basePublic({
      descripcion:
        'SUV híbrido en dos versiones: MHEV 1.5T de 147 CV con CVT, y PHEV 1.5T de 278 CV combinados con DHT.',
      combustible: 'Híbrido (MHEV / PHEV)',
      transmision: 'CVT en el MHEV o DHT en el PHEV',
      precio: 'USD 30.500 — 1.5T MHEV Premium, lista Chery 4/12/2026.',
      precioOrden: { moneda: 'USD', monto: 30500 },
      especificaciones: {
        motor: '1.5T MHEV de 147 CV o 1.5T PHEV de 278 CV combinados',
        potencia: '147 CV (MHEV) y 278 CV combinados (PHEV)',
        traccion: 'Delantera',
        capacidad_tanque: '51 L (MHEV) y 60 L (PHEV)',
        peso: '1.605 kg (MHEV) y 1.865 kg (PHEV)',
      },
      caracteristicas: [
        'MHEV 48 V de 147 CV. PHEV de 278 CV combinados y batería de 18,4 kWh',
        '93 km eléctricos NEDC en el PHEV',
        '6 airbags en el MHEV y 7 en el PHEV',
        'Garantía de 7 años o 150.000 km',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jac-t9-2026',
    cobertura: 'integrada',
    correspondencia: 'Ficha técnica del 22/9/2025 y página del modelo. La página no publica un precio.',
    fuentes: [t9Pdf, t9Web],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '2.0 CTI, common rail, turbo, intercooler, EGR, DOC y DPF, 1.999 cm³', 'jac-t9-pdf'),
        hecho('Potencia máxima', '125 kW (170 CV) a 3.600 rpm', 'jac-t9-pdf'),
        hecho('Potencia neta', '120 kW (163 CV) a 3.600 rpm', 'jac-t9-pdf'),
        hecho('Torque', '410 Nm entre 3.500 y 4.500 rpm', 'jac-t9-pdf'),
        hecho('Emisiones', 'Euro V, diésel grado 3', 'jac-t9-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'Automática de 8 marchas', 'jac-t9-pdf'),
        hecho('Tracción', '2Hi, 4Hi y 4Lo, con diferencial trasero autobloqueante', 'jac-t9-pdf'),
        hecho('Modos', 'Normal, Eco, Sport y Nieve', 'jac-t9-pdf'),
        hecho('Dirección', 'Asistida eléctricamente', 'jac-t9-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '5.330 × 1.965 × 1.920 mm', 'jac-t9-pdf'),
        hecho('Distancia entre ejes', '3.110 mm', 'jac-t9-pdf'),
        hecho('Caja de carga', '1.520 × 1.590 × 470 mm', 'jac-t9-pdf'),
        hecho('Despeje', '210 mm', 'jac-t9-pdf'),
        hecho('Ángulos', 'Ataque 27° y salida 23°', 'jac-t9-pdf'),
        hecho('Peso en vacío', '2.055 kg', 'jac-t9-pdf'),
        hecho('Peso bruto y carga', '3.055 kg y 1.000 kg de carga', 'jac-t9-pdf'),
        hecho('Remolque', '3.500 kg con frenos y 750 kg sin frenos', 'jac-t9-pdf'),
        hecho('Tanque', '76 L', 'jac-t9-pdf'),
        hecho('Neumáticos', '265/60 R18', 'jac-t9-pdf'),
        hecho('Suspensión', 'Doble horquilla con resorte helicoidal adelante y eje rígido con ballestas atrás', 'jac-t9-pdf'),
        hecho('Frenos', 'Discos ventilados adelante y atrás', 'jac-t9-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', 'Frontales, laterales delanteros y de cortina', 'jac-t9-pdf'),
        hecho('Asistencias', 'ABS, EBD, ESC, HBA, HHC, BOS, TCS y TPMS', 'jac-t9-pdf'),
        hecho('Pantalla', 'Táctil de 10,4 pulgadas y cámara 360°', 'jac-t9-pdf'),
        hecho('Garantía', '5 años o 150.000 km', 'jac-t9-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion:
        'Pick-up doble cabina con diésel 2.0 de 170 CV, caja automática de 8 marchas y tracción 4x2 o 4x4.',
      combustible: 'Diésel',
      transmision: 'Automática de 8 marchas',
      precio: 'Consultar precio',
      especificaciones: {
        motor: '2.0 CTI diésel, 1.999 cm³',
        potencia: '170 CV y 410 Nm',
        traccion: '4x2 o 4x4',
        capacidad_tanque: '76 L',
        peso: '2.055 kg',
      },
      caracteristicas: [
        '170 CV y 410 Nm, con caja automática de 8 marchas',
        'Carga de 1.000 kg y remolque de 3.500 kg',
        'Airbags frontales, laterales y de cortina',
        'Garantía de 5 años o 150.000 km',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'jac-js6-phev-2026',
    cobertura: 'integrada',
    correspondencia: 'Ficha técnica del 3/10/2025 y página del modelo. La página no publica un precio.',
    fuentes: [js6Pdf, js6Web],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Térmico', '1.498 cm³ Atkinson, 81 kW (110 CV) a 6.000 rpm y 135 Nm a 4.500 rpm, Euro VI C', 'jac-js6-pdf'),
        hecho('Eléctrico', 'Síncrono de imanes permanentes, 150 kW (204 CV) a 6.000 rpm y 300 Nm', 'jac-js6-pdf'),
        hecho('Combustible', 'Nafta grado 3', 'jac-js6-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'DHT', 'jac-js6-pdf'),
        hecho('Modos', 'Eco, Normal y Sport; uso EV o HEV', 'jac-js6-pdf'),
        hecho('Dirección', 'Asistida eléctricamente', 'jac-js6-pdf'),
      ]),
      seccion('bateria', 'Batería y carga', [
        hecho('Batería', 'NCM de 21,62 kWh', 'jac-js6-pdf'),
        hecho('Conector', 'GB/T', 'jac-js6-pdf'),
        hecho('Carga AC', '20–100 % a 6,6 kW en 3,5 horas', 'jac-js6-pdf'),
        hecho('Carga DC', '30–80 % a 26 kW en 26 minutos', 'jac-js6-pdf'),
        hecho('Autonomía eléctrica', 'Hasta 120 km NEDC', 'jac-js6-pdf'),
        hecho('Autonomía combinada', 'Hasta 1.150 km NEDC', 'jac-js6-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.605 × 1.890 × 1.700 mm', 'jac-js6-pdf'),
        hecho('Distancia entre ejes', '2.720 mm', 'jac-js6-pdf'),
        hecho('Despeje', '160 mm', 'jac-js6-pdf'),
        hecho('Peso en vacío', '1.765 kg', 'jac-js6-pdf'),
        hecho('Peso bruto', '2.170 kg', 'jac-js6-pdf'),
        hecho('Plazas y baúl', '5 plazas y 455 L', 'jac-js6-pdf'),
        hecho('Tanque', '54 L', 'jac-js6-pdf'),
        hecho('Neumáticos', '235/50 R19', 'jac-js6-pdf'),
        hecho('Suspensión', 'McPherson adelante y multibrazo atrás', 'jac-js6-pdf'),
        hecho('Frenos', 'Discos ventilados adelante y discos atrás', 'jac-js6-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', 'De conductor y acompañante, laterales delanteros y de cortina', 'jac-js6-pdf'),
        hecho('Pantalla', 'Táctil de 12,3 pulgadas, con Apple CarPlay y Android Auto', 'jac-js6-pdf'),
        hecho('Garantía', '5 años o 100.000 km, y 8 años o 150.000 km para la batería', 'jac-js6-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [],
    public: basePublic({
      descripcion:
        'SUV híbrido enchufable con batería de 21,62 kWh, hasta 120 km eléctricos NEDC y hasta 1.150 km combinados NEDC.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: 'DHT',
      precio: 'Consultar precio',
      especificaciones: {
        motor: '1.5 Atkinson más eléctrico de 150 kW',
        potencia: '110 CV térmicos y 204 CV eléctricos',
        traccion: PEND,
        capacidad_tanque: '54 L',
        peso: '1.765 kg',
      },
      caracteristicas: [
        'Batería NCM de 21,62 kWh',
        'Hasta 120 km eléctricos y 1.150 km combinados, ciclo NEDC',
        'Pantalla de 12,3 pulgadas con CarPlay y Android Auto',
        'Garantía de 5 años o 100.000 km, y 8 años o 150.000 km para la batería',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'byd-shark-2026',
    cobertura: 'integrada',
    correspondencia:
      'La ficha PDF de febrero 2026 es la versión GS. El sitio no publica un precio. El catálogo de Autocosmos lista Shark 6 desde u$s 59.990.',
    fuentes: [sharkPdf, sharkWeb, autocosmosByd],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Combinado', '321 kW y 650 Nm', 'byd-shark-pdf'),
        hecho('Combustión', '135 kW y 260 Nm', 'byd-shark-pdf'),
        hecho('Motor delantero', '170 kW y 310 Nm', 'byd-shark-pdf'),
        hecho('Motor trasero', '150 kW y 340 Nm', 'byd-shark-pdf'),
        hecho('Plataforma', 'DMO, híbrido enchufable', 'byd-shark-web'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'EHS', 'byd-shark-pdf'),
        hecho('Tracción', '4WD', 'byd-shark-pdf'),
      ]),
      seccion('bateria', 'Batería y prestaciones', [
        hecho('Batería', 'LFP Blade de 29,58 kWh', 'byd-shark-pdf'),
        hecho('Autonomía eléctrica', '100 km NEDC', 'byd-shark-pdf'),
        hecho('Autonomía combinada', '840 km NEDC', 'byd-shark-pdf'),
        hecho('0–100', '5,7 s', 'byd-shark-pdf'),
        hecho('Velocidad máxima', '185 km/h', 'byd-shark-pdf'),
        hecho('Consumo', '7,5 L/100 km NEDC con batería baja', 'byd-shark-pdf'),
        hecho('Carga DC', '30–80 % en 25 minutos, conector CCS2', 'byd-shark-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '5.457 × 1.971 × 1.925 mm', 'byd-shark-pdf'),
        hecho('Distancia entre ejes', '3.260 mm', 'byd-shark-pdf'),
        hecho('Caja de carga', '1.520 × 1.500 × 517 mm', 'byd-shark-pdf'),
        hecho('Peso en vacío', '2.665 kg', 'byd-shark-pdf'),
        hecho('Masa máxima', '3.500 kg', 'byd-shark-pdf'),
        hecho('Remolque', '2.500 kg', 'byd-shark-pdf'),
        hecho('Plazas', '5', 'byd-shark-pdf'),
        hecho('Despeje', '210 mm con carga máxima', 'byd-shark-pdf'),
        hecho('Neumáticos', 'Llantas de aleación de 18 pulgadas', 'byd-shark-pdf'),
        hecho('Suspensión', 'Doble horquilla adelante y atrás', 'byd-shark-pdf'),
        hecho('Frenos', 'Discos ventilados adelante y atrás', 'byd-shark-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', 'De conductor, de acompañante, laterales delanteros y de cortina', 'byd-shark-pdf'),
        hecho('Pantallas', 'Central giratoria de 12,8 pulgadas, instrumental de 10,25 y HUD de 12', 'byd-shark-pdf'),
        hecho('Audio', '8 parlantes Dirac y carga inalámbrica de 50 W', 'byd-shark-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'Shark 6',
        lista: 59990,
        fechaLista: '18/12/2026',
        vigencia: 'Catálogo de Autocosmos consultado el 18/12/2026.',
        exclusiones: 'Lista (desde). Precio de lista en dólares.',
        fuenteId: 'byd-autocosmos-20261218',
        estado: 'lista-fechada',
      }),
    ],
    public: basePublic({
      descripcion:
        'Pick-up híbrida enchufable DMO, con 321 kW combinados, 100 km eléctricos NEDC y 840 km combinados NEDC.',
      combustible: 'Híbrido enchufable (DMO)',
      transmision: 'EHS',
      precio: 'USD 59.990 — Shark 6, catálogo de Autocosmos consultado el 18/12/2026.',
      precioOrden: { moneda: 'USD', monto: 59990 },
      especificaciones: {
        motor: 'Híbrido enchufable, 321 kW combinados',
        potencia: '321 kW y 650 Nm',
        traccion: '4WD',
        capacidad_tanque: PEND,
        peso: '2.665 kg',
      },
      caracteristicas: [
        '100 km eléctricos y 840 km combinados, ciclo NEDC',
        '0 a 100 km/h en 5,7 segundos',
        'Batería Blade de 29,58 kWh',
        'Pantalla giratoria de 12,8 pulgadas',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'byd-atto-2-dm-i-2026',
    cobertura: 'integrada',
    correspondencia:
      'Ficha PDF del 4/3/2026, versión GS. El configurador oficial publica USD 33.990 para la versión YUAN PRO DM-i GS, que el sitio presenta como Atto 2 DM-i.',
    fuentes: [attoPdf, attoWeb, attoOrden],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Combustión', '72 kW y 122 Nm', 'byd-atto2-pdf'),
        hecho('Eléctrico', '145 kW y 300 Nm', 'byd-atto2-pdf'),
        hecho('Emisiones', 'UE5', 'byd-atto2-pdf'),
      ]),
      seccion('traccion', 'Tracción', [
        hecho('Tracción', 'Delantera', 'byd-atto2-pdf'),
      ]),
      seccion('bateria', 'Batería y prestaciones', [
        hecho('Batería', 'Blade de 18,03 kWh', 'byd-atto2-pdf'),
        hecho('Autonomía eléctrica', '110 km NEDC', 'byd-atto2-pdf'),
        hecho('Autonomía combinada', '1.100 km NEDC', 'byd-atto2-pdf'),
        hecho('Consumo', '4,3 L/100 km NEDC con batería baja', 'byd-atto2-pdf'),
        hecho('0–100', '7,5 s', 'byd-atto2-pdf'),
        hecho('Velocidad máxima', '180 km/h', 'byd-atto2-pdf'),
        hecho('Carga AC', '6,6 kW, conector Tipo 2', 'byd-atto2-pdf'),
        hecho('V2L', 'De serie', 'byd-atto2-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.330 × 1.830 × 1.670 mm', 'byd-atto2-pdf'),
        hecho('Distancia entre ejes', '2.620 mm', 'byd-atto2-pdf'),
        hecho('Baúl', '435 L, o 1.335 L con los asientos rebatidos', 'byd-atto2-pdf'),
        hecho('Peso en vacío', '1.620 kg', 'byd-atto2-pdf'),
        hecho('Despeje', '160 mm', 'byd-atto2-pdf'),
        hecho('Diámetro de giro', '5,3 m', 'byd-atto2-pdf'),
        hecho('Neumáticos', 'Llantas de 17 pulgadas', 'byd-atto2-pdf'),
        hecho('Suspensión', 'McPherson adelante y eje de torsión atrás', 'byd-atto2-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', 'De conductor, de acompañante, laterales delanteros y de cortina', 'byd-atto2-pdf'),
        hecho('Pantallas', 'Instrumental de 8,2 pulgadas y central de 12,8, con CarPlay y Android Auto inalámbricos', 'byd-atto2-pdf'),
        hecho('Techo', 'Panorámico', 'byd-atto2-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'Atto 2 DM-i',
        lista: 33990,
        fechaLista: 'no explicitada',
        vigencia: 'Precio de compra publicado en el configurador oficial, consultado el 26/12/2026.',
        fuenteId: 'byd-atto2-orden',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'SUV híbrido enchufable con 110 km eléctricos NEDC, 1.100 km combinados NEDC y 4,3 L/100 km a batería baja.',
      combustible: 'Híbrido enchufable (DM-i)',
      transmision: 'Sin confirmar',
      precio: 'USD 33.990 — versión YUAN PRO DM-i GS (presentada en el sitio como Atto 2 DM-i), configurador oficial consultado el 26/12/2026.',
      precioOrden: { moneda: 'USD', monto: 33990 },
      especificaciones: {
        motor: 'Híbrido enchufable DM-i',
        potencia: '145 kW eléctricos y 72 kW de combustión',
        traccion: 'Delantera',
        capacidad_tanque: PEND,
        peso: '1.620 kg',
      },
      caracteristicas: [
        '110 km eléctricos y 1.100 km combinados, ciclo NEDC',
        '4,3 L/100 km NEDC con batería baja',
        'Batería Blade de 18,03 kWh',
        'Pantalla de 12,8 pulgadas y techo panorámico',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'byd-seal-5-dm-i-2026',
    cobertura: 'integrada',
    correspondencia:
      'El comunicado del 3/9/2026 publica el precio y las cifras que coinciden con la tapa de la ficha. El beneficio de septiembre no se publica como precio vigente.',
    fuentes: [seal5News, seal5Web, seal5Pdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Sistema', 'Híbrido enchufable DM-i, naftero 1,5 litros más sistema eléctrico', 'byd-seal5-news'),
        hecho('Tracción', 'Delantera', 'byd-seal5-news'),
        hecho('Autonomía eléctrica', 'Hasta 50 km NEDC', 'byd-seal5-news'),
        hecho('Autonomía combinada', 'Hasta 1.600 km NEDC', 'byd-seal5-news'),
        hecho('Consumo', '3,7 L/100 km', 'byd-seal5-news'),
        hecho('0–100', '8,3 s', 'byd-seal5-news'),
        hecho('Batería', 'Blade de 7,68 kWh', 'byd-seal5-pdf'),
        hecho('Carga AC', '3,3 kW', 'byd-seal5-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.780 × 1.837 × 1.515 mm', 'byd-seal5-news'),
        hecho('Distancia entre ejes', '2.718 mm', 'byd-seal5-news'),
        hecho('Baúl', '522 L, ampliable a 1.295 L', 'byd-seal5-news'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '6', 'byd-seal5-news'),
        hecho('ADAS', 'Crucero adaptativo, reconocimiento de señales, frenado automático de emergencia, asistencia de carril y alerta de tráfico cruzado trasero', 'byd-seal5-news'),
        hecho('Cámara', '360° con chasis transparente', 'byd-seal5-news'),
        hecho('Pantallas', 'Central de 12,8 pulgadas e instrumental de 8,8, con 8 parlantes', 'byd-seal5-news'),
        hecho('Carga', 'Se entrega con cargador domiciliario de hasta 7 kW y un cargador portátil', 'byd-seal5-news'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'Seal 5 DM-i',
        lista: 31990,
        fechaLista: '3/9/2026',
        vigencia: 'Comunicado del 3/9/2026. Disponible en la red oficial.',
        fuenteId: 'byd-seal5-news',
        estado: 'lista-fechada',
      }),
    ],
    public: basePublic({
      descripcion:
        'Sedán híbrido enchufable con hasta 1.600 km NEDC, consumo de 3,7 L/100 km y 0 a 100 km/h en 8,3 segundos.',
      combustible: 'Híbrido enchufable (DM-i)',
      transmision: 'Sin confirmar',
      precio: 'USD 31.990 — comunicado BYD Argentina del 3/9/2026.',
      precioOrden: { moneda: 'USD', monto: 31990 },
      especificaciones: {
        motor: '1,5 litros más sistema eléctrico',
        potencia: PEND,
        traccion: 'Delantera',
        capacidad_tanque: PEND,
        peso: PEND,
      },
      caracteristicas: [
        'Hasta 1.600 km NEDC y 3,7 L/100 km',
        'Hasta 50 km eléctricos NEDC',
        'Batería Blade de 7,68 kWh y carga AC de 3,3 kW',
        '6 airbags y cámara 360°',
        'Baúl de 522 litros',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'byd-seal-u-dm-i-2026',
    cobertura: 'integrada',
    correspondencia:
      'El comunicado del 26/6/2026 publica precio, largo, entre ejes y baúl. La página del modelo publica la batería de 18,3 kWh. La tapa de la ficha publica 5,1 L/100 km y 1.105 km.',
    fuentes: [sealuNews, sealuWeb, sealuPdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Sistema', 'Híbrido enchufable Super Hybrid DM-i', 'byd-sealu-news'),
        hecho('Autonomía eléctrica', 'Hasta 105 km', 'byd-sealu-news'),
        hecho('Autonomía combinada', 'Hasta 1.105 km NEDC', 'byd-sealu-news'),
        hecho('Consumo', '5,1 L/100 km NEDC', 'byd-sealu-pdf'),
        hecho('Batería', 'Blade de 18,3 kWh', 'byd-sealu-web'),
        hecho('Carga AC', '6,6 kW', 'byd-sealu-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Largo', '4.775 mm', 'byd-sealu-news'),
        hecho('Distancia entre ejes', '2.765 mm', 'byd-sealu-news'),
        hecho('Plazas', '5', 'byd-sealu-news'),
        hecho('Baúl', '552 L, ampliable a 1.440 L', 'byd-sealu-news'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Green NCAP', '5 estrellas', 'byd-sealu-news'),
        hecho('Diseño', 'Ocean Face X', 'byd-sealu-news'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'Seal U DM-i',
        lista: 47990,
        fechaLista: '26/6/2026',
        vigencia: 'Comunicado del 26/6/2026. Disponible en la red oficial.',
        fuenteId: 'byd-sealu-news',
        estado: 'lista-fechada',
      }),
    ],
    public: basePublic({
      descripcion:
        'SUV híbrido enchufable con batería Blade de 18,3 kWh, hasta 105 km eléctricos y hasta 1.105 km combinados NEDC.',
      combustible: 'Híbrido enchufable (DM-i)',
      transmision: 'Sin confirmar',
      precio: 'USD 47.990 — comunicado BYD Argentina del 26/6/2026.',
      precioOrden: { moneda: 'USD', monto: 47990 },
      especificaciones: {
        motor: 'Híbrido enchufable DM-i',
        potencia: PEND,
        traccion: PEND,
        capacidad_tanque: PEND,
        peso: PEND,
      },
      caracteristicas: [
        'Hasta 105 km eléctricos y 1.105 km combinados',
        'Batería Blade de 18,3 kWh',
        '5 estrellas Green NCAP',
        'Baúl de 552 litros',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'changan-cs55-plus-2026',
    cobertura: 'integrada',
    correspondencia:
      'Precio sugerido de la página, sin fecha de lista. El diagrama de la ficha PDF publica 4.539 × 1.865 × 1.680 mm, distancia entre ejes de 2.656 mm y despeje de 190 mm.',
    fuentes: [cs55Web, cs55Pdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Eléctrico', '212 HP', 'changan-cs55-pdf'),
        hecho('Combustión', '109 HP', 'changan-cs55-pdf'),
        hecho('Autonomía combinada', 'Hasta 1.215 km CLTC', 'changan-cs55-web'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'DHT', 'changan-cs55-pdf'),
        hecho('Modos', 'EV 100 %, HEV Custom, REEV Custom e IEM', 'changan-cs55-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones y chasis', [
        hecho('Medidas', '4.539 × 1.865 × 1.680 mm', 'changan-cs55-pdf'),
        hecho('Distancia entre ejes', '2.656 mm', 'changan-cs55-pdf'),
        hecho('Despeje', '190 mm', 'changan-cs55-pdf'),
        hecho('Neumáticos', '225/55 R19', 'changan-cs55-pdf'),
        hecho('Frenos', 'Discos ventilados adelante y discos sólidos atrás', 'changan-cs55-pdf'),
        hecho('Suspensión', 'McPherson adelante y multibrazo atrás', 'changan-cs55-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '6: frontales, laterales y de cortina', 'changan-cs55-web'),
        hecho('Pantalla', 'Táctil de 12,3 pulgadas, con CarPlay y Android Auto', 'changan-cs55-web'),
        hecho('Instrumental', 'LCD de 10 pulgadas', 'changan-cs55-pdf'),
        hecho('Garantía', '5 años o 150.000 km para el vehículo, y 8 años o 150.000 km para la batería', 'changan-cs55-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'CS55 Plus PHEV',
        lista: 31990,
        fechaLista: 'no explicitada',
        vigencia: 'Precio sugerido publicado en el sitio, consultado el 18/12/2026.',
        exclusiones: 'El sitio también publica US$ 26.438 sin impuestos nacionales.',
        fuenteId: 'changan-cs55-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'SUV híbrido enchufable con motor eléctrico de 212 HP, térmico de 109 HP y hasta 1.215 km combinados CLTC.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: 'DHT',
      precio: 'USD 31.990 — precio sugerido publicado por Changan Argentina.',
      precioOrden: { moneda: 'USD', monto: 31990 },
      especificaciones: {
        motor: 'PHEV, eléctrico de 212 HP y térmico de 109 HP',
        potencia: '212 HP eléctricos y 109 HP térmicos',
        traccion: PEND,
        capacidad_tanque: PEND,
        peso: PEND,
      },
      caracteristicas: [
        'Hasta 1.215 km combinados CLTC',
        '6 airbags',
        'Pantalla de 12,3 pulgadas con CarPlay y Android Auto',
        'Garantía de 5 años o 150.000 km, y 8 años o 150.000 km para la batería',
      ],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'changan-eado-plus-2026',
    cobertura: 'integrada',
    correspondencia:
      'Precio sugerido de lanzamiento de la página, sin fecha de lista. Las cifras salen de la ficha PDF del 3/8/2026.',
    fuentes: [eadoWeb, eadoPdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Térmico', '1,5 litros, 4 cilindros, 101 HP / 75 kW y 136 Nm', 'changan-eado-pdf'),
        hecho('Eléctrico', '212 HP / 158 kW y 330 Nm', 'changan-eado-pdf'),
        hecho('Sistema', 'Híbrido enchufable', 'changan-eado-pdf'),
      ]),
      seccion('transmision', 'Transmisión y tracción', [
        hecho('Caja', 'Triple embrague electrificada de alta eficiencia', 'changan-eado-pdf'),
        hecho('Tracción', 'Delantera', 'changan-eado-pdf'),
        hecho('Modos', 'EV, HEV e iDD Sport', 'changan-eado-pdf'),
      ]),
      seccion('bateria', 'Batería', [
        hecho('Batería', 'LFP de 18,4 kWh', 'changan-eado-pdf'),
        hecho('Autonomía eléctrica', '132 km NEDC', 'changan-eado-pdf'),
        hecho('Carga AC', '7,4 kW', 'changan-eado-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.770 × 1.840 × 1.460 mm', 'changan-eado-pdf'),
        hecho('Distancia entre ejes', '2.765 mm', 'changan-eado-pdf'),
        hecho('Peso en vacío', '1.555 kg', 'changan-eado-pdf'),
        hecho('Peso bruto', '1.965 kg', 'changan-eado-pdf'),
        hecho('Plazas', '5', 'changan-eado-pdf'),
        hecho('Neumáticos', '225/45 R18', 'changan-eado-pdf'),
      ]),
      seccion('seguridad', 'Seguridad y equipamiento', [
        hecho('Airbags', '6: frontales, laterales delanteros y de cortina', 'changan-eado-pdf'),
        hecho('ADAS', 'IACC, TJA, LKC, FCW y AEB', 'changan-eado-pdf'),
        hecho('Cámara', '360° HD con dashcam', 'changan-eado-pdf'),
        hecho('Pantallas', 'Instrumental digital y pantalla central, con CarPlay y Android Auto inalámbricos', 'changan-eado-pdf'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      precio({
        version: 'EADO Plus PHEV',
        lista: 29990,
        fechaLista: 'no explicitada',
        vigencia: 'Precio sugerido de lanzamiento publicado en el sitio, consultado el 18/12/2026.',
        exclusiones: 'Según la cotización oficial del Banco Nación.',
        fuenteId: 'changan-eado-web',
        estado: 'observado-sin-vencimiento',
      }),
    ],
    public: basePublic({
      descripcion:
        'Sedán híbrido enchufable con batería LFP de 18,4 kWh, 132 km eléctricos NEDC y motor eléctrico de 212 HP.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: 'Triple embrague electrificada',
      precio: 'USD 29.990 — precio sugerido de lanzamiento publicado por Changan Argentina.',
      precioOrden: { moneda: 'USD', monto: 29990 },
      especificaciones: {
        motor: '1,5 litros más eléctrico de 212 HP',
        potencia: '101 HP térmicos y 212 HP eléctricos',
        traccion: 'Delantera',
        capacidad_tanque: PEND,
        peso: '1.555 kg',
      },
      caracteristicas: [
        'Batería LFP de 18,4 kWh y 132 km eléctricos NEDC',
        '6 airbags, frenado autónomo y crucero adaptativo',
        'Cámara 360° HD con dashcam',
        'CarPlay y Android Auto inalámbricos',
      ],
      anioNota: anio,
    }),
  }),
];
