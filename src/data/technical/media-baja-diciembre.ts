import { CONSULTA_FECHA_MEDIA } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, seccion } from './helpers';
import type { ModelSheet } from '@/lib/technical/types';

const C = CONSULTA_FECHA_MEDIA;
const anio = anioDe('documentación oficial consultada el 26/12/2026');

function src(
  id: string,
  titulo: string,
  url: string,
  edicion: string,
  nota: string
) {
  return fuente(id, titulo, url, 'primaria', edicion, nota, C);
}

function sheet(input: {
  id: string;
  correspondencia: string;
  fuentes: ModelSheet['fuentes'];
  secciones: ModelSheet['secciones'];
  precios?: ModelSheet['precios'];
  public: Parameters<typeof basePublic>[0];
}): ModelSheet {
  return ficha({
    id: input.id,
    cobertura: 'integrada',
    correspondencia: input.correspondencia,
    fuentes: input.fuentes,
    secciones: input.secciones,
    conflictos: [],
    pendientes: [],
    precios: input.precios ?? [],
    public: basePublic({ ...input.public, anioNota: anio }),
  });
}

const g580pdf = src(
  'dfsk-glory-580-pdf',
  'Brochure DFSK Glory 580',
  'https://dfsk.ar/wp-content/uploads/2025/10/Brochure_Glory_v580.pdf',
  'Brochure octubre 2025',
  'Siete plazas, motor 1.794 cm³ de 97 kW y 176 Nm, tanque de 58 L y medidas 4.680 × 1.845 × 1.715 mm.'
);
const g580web = src(
  'dfsk-glory-580-web',
  'DFSK Argentina — Glory 580',
  'https://dfsk.ar/glory580/',
  '26/12/2026',
  'La página publica baúl de 375 L y garantía de 3 años o 100.000 km.'
);
const g600pdf = src(
  'dfsk-glory-600-pdf',
  'Ficha técnica DFSK Glory 600',
  'https://dfsk.ar/wp-content/uploads/2026/08/DFSK-Glory600-ficha-V3.pdf',
  'Ficha V3 agosto 2026',
  'Siete asientos, 1.499 cm³ turbo de 130 kW y 300 Nm, caja automática de 6 marchas.'
);
const e5pdf = src(
  'dfsk-e5-plus-pdf',
  'Ficha técnica DFSK E5 Plus',
  'https://dfsk.ar/wp-content/uploads/2026/06/DFSK-Plus-ficha.pdf',
  'Ficha junio 2026',
  'Híbrido enchufable de siete plazas, batería LiFePO4 de 18 kWh y 97 km eléctricos WLTC.'
);
const e5home = src(
  'dfsk-home',
  'DFSK Argentina',
  'https://dfsk.ar/',
  '26/12/2026',
  'La página de inicio publica el E5 Plus a USD 34.500.'
);
const k01pdf = src(
  'dfsk-k01h-pdf',
  'Ficha técnica DFSK K01H',
  'https://dfsk.ar/wp-content/uploads/2026/08/Ficha-Tecnica-K01H_ok_compressed.pdf',
  'Ficha agosto 2026',
  'Motor 1.2 de 82 HP y 115 Nm, caja manual de 5 marchas, carga de 907 kg y tanque de 40 L.'
);
const ec31pdf = src(
  'dfsk-ec31-pdf',
  'Ficha técnica DFSK eC31',
  'https://dfsk.ar/wp-content/uploads/2026/08/ec31_ficha_v5_compressed.pdf',
  'Ficha agosto 2026',
  'Eléctrico de 30/60 kW y 200 Nm, batería LFP de 38,7 kWh, PBV de 2.600 kg.'
);
const ec35pdf = src(
  'dfsk-ec35-pdf',
  'Ficha técnica DFSK eC35',
  'https://dfsk.ar/wp-content/uploads/2026/08/ec35_ficha_v5.pdf',
  'Ficha agosto 2026',
  'Eléctrico de 30/60 kW y 200 Nm, batería LFP de 38,7 kWh, PBV de 2.600 kg.'
);

const utourPdf = src(
  'forthing-u-tour-pdf',
  'Ficha técnica Forthing U-Tour',
  'https://forthing.com.ar/wp-content/uploads/2025/10/Ficha-tecnica-U-TOUR.pdf',
  'Ficha 02-26',
  'Motor Mitsubishi 4A95TD de 145 kW y 285 Nm, caja DCT de 7 marchas, tanque de 55 L y 10 airbags.'
);
const utourWeb = src(
  'forthing-u-tour-web',
  'Forthing Argentina — U-Tour',
  'https://forthing.com.ar/modelos/u-tour/',
  '26/12/2026',
  'La página publica 197 CV y 285 Nm.'
);
const utourHevWeb = src(
  'forthing-u-tour-hev-web',
  'Forthing Argentina — U-Tour HEV',
  'https://forthing.com.ar/u-tour-hev/',
  '26/12/2026',
  'Motor DFLZM 4E15T de 170 hp y 280 Nm, 252 hp combinados, 7 asientos y 10 airbags.'
);
const utourHevPdf = src(
  'forthing-u-tour-hev-pdf',
  'Ficha técnica Forthing U-Tour HEV',
  'https://forthing.com.ar/wp-content/uploads/2026/06/Ficha-tecnica-U-TOUR-HEV.pdf',
  'Ficha 04-26',
  'La ficha detalla equipamiento. Las medidas no están en el texto extraíble.'
);
const v9hevWeb = src(
  'forthing-v9-hev-web',
  'Forthing Argentina — V9 HEV',
  'https://forthing.com.ar/v9hev/',
  '26/12/2026',
  '252 CV combinados, 750 km, batería ternaria, 10 airbags y configuración 2+2+3.'
);
const v9hevPdf = src(
  'forthing-v9-hev-pdf',
  'Ficha técnica Forthing V9',
  'https://forthing.com.ar/wp-content/uploads/2026/10/Ficha-Tecnica-V9.pdf',
  'Ficha 03-26',
  'Motor 4E15T de 125 kW, combinado de 188 kW, tanque de 55 L y batería ternaria de 2 kWh.'
);
const v9phevWeb = src(
  'forthing-v9-phev-web',
  'Forthing Argentina — V9 PHEV',
  'https://forthing.com.ar/v9phev/',
  '26/12/2026',
  '252 CV combinados, 280 Nm combinados, 10 airbags y 7 asientos.'
);

const shine = (id: string, titulo: string, url: string, nota: string) =>
  src(id, titulo, url, '26/12/2026', nota);

const kycWeb = src(
  'kyc-v7-web',
  'KYC Argentina — Furgón V7',
  'https://kyc.com.ar/furgon-v7/',
  '02/01/2027',
  'Precio sugerido ARS 41.400.000. 116 CV, 4.800 × 1.680 × 1.990 mm, carga de 1.005 kg y 5,9 m³.'
);
const kycPdf = src(
  'kyc-v7-pdf',
  'Ficha técnica KYC V7',
  'https://kyc.com.ar/wp-content/uploads/2026/04/KYC-V7-Ficha-T%C3%A9cnica.pdf',
  'Ficha abril 2026',
  'Motor de 1.597 cm³, 85 kW netos y 158 Nm.'
);

const v7web = src(
  'foton-tunland-v7-web',
  'Foton Argentina — Tunland V7',
  'https://foton.com.ar/tunland-v7/',
  '26/12/2026',
  'Pick-up 4x4 mild hybrid 48 V, 175 hp, 451 Nm, caja de 8 marchas, 6 airbags y 750 kg.'
);
const v7pdf = src(
  'foton-tunland-v7-pdf',
  'Ficha técnica Foton Tunland V7',
  'https://foton.com.ar/wp-content/uploads/2026/09/FTN-005-Ficha-Tecnica-Tunland-V7-4x4-AT-Ultimate-Mild-Hybrid.pdf',
  'Ficha septiembre 2026',
  '4F20TC Aucan más 48 V, 161 HP y 175 combinados, 451 Nm, tanque de 76 L, 5.617 × 2.000 × 1.955 mm.'
);
const toanoWeb = src(
  'foton-toano-web',
  'Foton Argentina — Toano',
  'https://foton.com.ar/toano/',
  '26/12/2026',
  '156 HP, 415 Nm, caja Zomax de 6 marchas, versiones L2H2 y L3H3.'
);
const toanoPdf = src(
  'foton-toano-pdf',
  'Ficha técnica Foton Toano',
  'https://foton.com.ar/wp-content/uploads/2026/10/FTN-002-Ficha-TOANO-1.pdf',
  'Ficha octubre 2026',
  'Aucan 4F25TC2 de 2.5, 156 HP y 415 Nm, tanque de 80 L y PBT de 3.500 kg.'
);
const eviewWeb = src(
  'foton-eview-web',
  'Foton Argentina — eView Connect',
  'https://foton.com.ar/eview-connect/',
  '26/12/2026',
  '125 kW y 245 Nm, doble airbag y ESC.'
);
const eviewPdf = src(
  'foton-eview-pdf',
  'Ficha de producto Foton eView Connect',
  'https://foton.com.ar/wp-content/uploads/2026/10/Ficha-de-producto-eView-Connect.pdf',
  'Ficha octubre 2026',
  'Versiones L1H1 y L2H2, baterías CATL LFP de 50,23 y 66,67 kWh, 245 y 310 km WLTP.'
);
const ztruckWeb = src(
  'foton-ztruck-web',
  'Foton Argentina — Ztruck',
  'https://foton.com.ar/ztruck/',
  '26/12/2026',
  'Cabina simple o doble, motor LJ469 Euro V MPI y caja manual de 5 marchas.'
);
const ztruckCs = src(
  'foton-ztruck-cs-pdf',
  'Ficha técnica Foton Ztruck cabina simple',
  'https://foton.com.ar/wp-content/uploads/2026/10/FT-Zanella-Z-Truck-CS.pdf',
  'Ficha octubre 2026',
  'LJ469Q-AEC de 1.248 L, 90 HP y 118 Nm, tanque de 50 L, 4.880 × 1.650 × 1.925 mm.'
);
const ztruckCd = src(
  'foton-ztruck-cd-pdf',
  'Ficha técnica Foton Ztruck cabina doble',
  'https://foton.com.ar/wp-content/uploads/2026/10/FT-Zanella-Z-Truck-CD.pdf',
  'Ficha octubre 2026',
  'Mismo motor. Caja de 2.100 mm de largo y alto de 1.930 mm.'
);

const t515 = src(
  'dongfeng-t515-web',
  'Dongfeng Argentina — Captain T 515',
  'https://dongfeng.ar/modelos/captain-t-515',
  '26/12/2026',
  'Quanchai de 148 hp, caja manual de 5, PBV 4.500 kg, carga 2.810 kg, 5.510 × 2.090 × 2.055 mm.'
);
const w412caja = src(
  'dongfeng-w412-caja-web',
  'Dongfeng Argentina — Captain W 412 CS Caja',
  'https://dongfeng.ar/modelos/captain-w-412-cs-caja',
  '26/12/2026',
  'Wuling de 122 hp y 161 Nm, PBV 3.490 kg, carga 1.650 kg, caja de 3.100 × 1.760 × 1.800 mm.'
);

const relyHome = src(
  'rely-home',
  'Rely Argentina',
  'https://relyargentina.com.ar/',
  '26/12/2026',
  'La R8 se ofrece en versiones Comfort, Luxury y Limited. El pie de página nombra a Grupo La Emilia.'
);
const relyPdf = src(
  'rely-r8-pdf',
  'Ficha técnica Rely R8',
  'https://relyargentina.com.ar/wp-content/uploads/2026/12/FichaTecnicaR8_Rely.pdf',
  'Ficha modificada el 26/11/2026',
  'Diésel DDI23-60A de 2.298 cm³, 120 kW y 420 Nm, 4WD, 5.370 × 1.960 × 1.880 mm, garantía de 5 años o 200.000 km.'
);
const skyHome = src(
  'skywell-home',
  'Skywell Argentina',
  'https://skywell.com.ar/',
  '26/12/2026',
  'El ET5 publica 411 km de autonomía.'
);
const skyPdf = src(
  'skywell-et5-pdf',
  'Ficha técnica Skywell ET5',
  'https://skywell.com.ar/wp-content/uploads/2024/01/Ficha-Tecnica-Skywell-ET5.pdf',
  'Ficha enero 2024',
  'Batería ternaria de 71,984 kWh, 150 kW y 320 Nm, 411 km, 6 airbags y 0 a 100 km/h en 9,6 s.'
);

export const mediaBajaDiciembreSheets: ModelSheet[] = [
  sheet({
    id: 'dfsk-glory-580-2026',
    correspondencia: 'Glory 580: SUV de 7 plazas, 97 kW y 176 Nm.',
    fuentes: [g580pdf, g580web],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'SFG18, 1.794 cm³', 'dfsk-glory-580-pdf'),
        hecho('Potencia', '97 kW / 131 HP', 'dfsk-glory-580-pdf'),
        hecho('Torque', '176 Nm', 'dfsk-glory-580-pdf'),
        hecho('Tanque', '58 L', 'dfsk-glory-580-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.680 × 1.845 × 1.715 mm', 'dfsk-glory-580-pdf'),
        hecho('Distancia entre ejes', '2.780 mm', 'dfsk-glory-580-pdf'),
        hecho('Plazas', '7', 'dfsk-glory-580-pdf'),
        hecho('Baúl', '375 L', 'dfsk-glory-580-web'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags', '4', 'dfsk-glory-580-pdf'),
        hecho('Frenos y control', 'ABS y ESP', 'dfsk-glory-580-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '3 años o 100.000 km', 'dfsk-glory-580-web'),
      ]),
    ],
    public: {
      descripcion: 'SUV de 7 plazas con motor 1.8 de 131 HP y 176 Nm, tanque de 58 L y baúl de 375 L.',
      combustible: 'Nafta',
      transmision: '',
      categoria: 'SUV grande / 7 plazas',
      precio: '',
      especificaciones: {
        motor: '1.794 cm³',
        potencia: '131 HP',
        traccion: '',
        capacidad_tanque: '58 L',
        peso: '',
      },
      caracteristicas: ['7 plazas', '4 airbags', 'ABS y ESP', 'Baúl de 375 L'],
    },
  }),
  sheet({
    id: 'dfsk-glory-600-2026',
    correspondencia: 'Glory 600: SUV de 7 asientos, 130 kW y 300 Nm, caja automática de 6 marchas.',
    fuentes: [g600pdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'HD15M1A, 1.499 cm³ turbo', 'dfsk-glory-600-pdf'),
        hecho('Potencia', '130 kW / 184 CV', 'dfsk-glory-600-pdf'),
        hecho('Torque', '300 Nm', 'dfsk-glory-600-pdf'),
        hecho('Caja', 'Automática de 6 marchas', 'dfsk-glory-600-pdf'),
        hecho('Tracción', 'Delantera', 'dfsk-glory-600-pdf'),
        hecho('Tanque', '58 L', 'dfsk-glory-600-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.720 × 1.865 × 1.710 mm', 'dfsk-glory-600-pdf'),
        hecho('Distancia entre ejes', '2.785 mm', 'dfsk-glory-600-pdf'),
        hecho('Asientos', '7', 'dfsk-glory-600-pdf'),
      ]),
      seccion('seguridad', 'Seguridad', [hecho('Airbags', '4', 'dfsk-glory-600-pdf')]),
    ],
    public: {
      descripcion: 'SUV de 7 asientos con motor 1.5 turbo de 184 CV y 300 Nm, caja automática de 6 marchas.',
      combustible: 'Nafta',
      transmision: 'Automática de 6 marchas',
      categoria: 'SUV grande / 7 plazas',
      precio: '',
      especificaciones: {
        motor: '1.499 cm³ turbo',
        potencia: '184 CV',
        traccion: 'Delantera',
        capacidad_tanque: '58 L',
        peso: '',
      },
      caracteristicas: ['7 asientos', '4 airbags', '4.720 × 1.865 × 1.710 mm'],
    },
  }),
  sheet({
    id: 'dfsk-e5-plus-2026',
    correspondencia: 'E5 Plus: SUV híbrido enchufable de 7 plazas, batería de 18 kWh y 97 km eléctricos WLTC.',
    fuentes: [e5pdf, e5home],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor naftero', '1.498 cm³, 70 kW / 93 CV y 135 Nm', 'dfsk-e5-plus-pdf'),
        hecho('Motor eléctrico', '160 kW / 214 CV y 330 Nm', 'dfsk-e5-plus-pdf'),
        hecho('Tanque', '60 L', 'dfsk-e5-plus-pdf'),
      ]),
      seccion('ev', 'Batería y autonomía', [
        hecho('Batería', 'LiFePO4 de 18 kWh', 'dfsk-e5-plus-pdf'),
        hecho('Autonomía eléctrica', '97 km WLTC', 'dfsk-e5-plus-pdf'),
        hecho('Autonomía combinada', '1.150 km', 'dfsk-e5-plus-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.760 × 1.865 × 1.710 mm', 'dfsk-e5-plus-pdf'),
        hecho('Distancia entre ejes', '2.785 mm', 'dfsk-e5-plus-pdf'),
        hecho('Plazas', '7', 'dfsk-e5-plus-pdf'),
      ]),
      seccion('seguridad', 'Seguridad', [hecho('Airbags', '6', 'dfsk-e5-plus-pdf')]),
    ],
    precios: [
      {
        version: 'E5 Plus',
        moneda: 'USD',
        lista: 34500,
        fechaLista: 'no explicitada',
        vigencia: 'Precio publicado por DFSK Argentina.',
        exclusiones: 'Precio publicado en la página de inicio.',
        fuenteId: 'dfsk-home',
        estado: 'observado-sin-vencimiento',
      },
    ],
    public: {
      descripcion: 'SUV híbrido enchufable de 7 plazas, con batería de 18 kWh y 97 km eléctricos WLTC.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: '',
      categoria: 'SUV híbrido enchufable',
      precio: 'USD 34.500',
      precioOrden: { moneda: 'USD', monto: 34500 },
      especificaciones: {
        motor: '1.498 cm³ y motor eléctrico',
        potencia: '214 CV eléctricos',
        traccion: '',
        capacidad_tanque: '60 L',
        peso: '',
      },
      caracteristicas: ['7 plazas', 'Batería de 18 kWh', '97 km eléctricos WLTC', '6 airbags'],
    },
  }),
  sheet({
    id: 'dfsk-k01h-2026',
    correspondencia: 'K01H: minitruck 1.2 de 82 HP, carga de 907 kg.',
    fuentes: [k01pdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'DK12-06, 1.2', 'dfsk-k01h-pdf'),
        hecho('Potencia', '82 HP', 'dfsk-k01h-pdf'),
        hecho('Torque', '115 Nm', 'dfsk-k01h-pdf'),
        hecho('Caja', 'Manual de 5 marchas', 'dfsk-k01h-pdf'),
        hecho('Tracción', 'Trasera', 'dfsk-k01h-pdf'),
        hecho('Tanque', '40 L', 'dfsk-k01h-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones y carga', [
        hecho('Medidas', '4.280 × 1.560 × 1.850 mm', 'dfsk-k01h-pdf'),
        hecho('Caja de carga', '2.300 × 1.400 × 360 mm', 'dfsk-k01h-pdf'),
        hecho('Distancia entre ejes', '2.760 mm', 'dfsk-k01h-pdf'),
        hecho('Peso en vacío', '1.865 kg', 'dfsk-k01h-pdf'),
        hecho('Carga', '907 kg', 'dfsk-k01h-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '3 años o 60.000 km', 'dfsk-k01h-pdf'),
      ]),
    ],
    public: {
      descripcion: 'Minitruck con motor 1.2 de 82 HP y 115 Nm, caja manual de 5 marchas y carga de 907 kg.',
      combustible: 'Nafta',
      transmision: 'Manual de 5 marchas',
      categoria: 'Vehículo de carga / utilitario',
      precio: '',
      especificaciones: {
        motor: '1.2',
        potencia: '82 HP',
        traccion: 'Trasera',
        capacidad_tanque: '40 L',
        peso: '1.865 kg',
      },
      caracteristicas: ['Carga de 907 kg', 'Caja de 2.300 × 1.400 × 360 mm'],
    },
  }),
  sheet({
    id: 'dfsk-ec31-2026',
    correspondencia: 'eC31: pick-up eléctrica de 60 kW, batería LFP de 38,7 kWh.',
    fuentes: [ec31pdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Potencia', '30/60 kW', 'dfsk-ec31-pdf'),
        hecho('Torque', '200 Nm', 'dfsk-ec31-pdf'),
        hecho('Caja', 'Automática', 'dfsk-ec31-pdf'),
        hecho('Tracción', 'Trasera', 'dfsk-ec31-pdf'),
      ]),
      seccion('ev', 'Batería', [hecho('Batería', 'LFP de 38,7 kWh', 'dfsk-ec31-pdf')]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.730 × 1.670 × 1.960 mm', 'dfsk-ec31-pdf'),
        hecho('Distancia entre ejes', '3.050 mm', 'dfsk-ec31-pdf'),
        hecho('PBV', '2.600 kg', 'dfsk-ec31-pdf'),
        hecho('Asientos', '2', 'dfsk-ec31-pdf'),
      ]),
    ],
    public: {
      descripcion: 'Pick-up eléctrica de 60 kW y 200 Nm, con batería LFP de 38,7 kWh y dos asientos.',
      combustible: '100% Eléctrico',
      transmision: 'Automática',
      categoria: 'Pick-up cabina simple',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico',
        potencia: '60 kW',
        traccion: 'Trasera',
        capacidad_tanque: 'No aplica (eléctrico)',
        peso: '',
      },
      caracteristicas: ['Batería LFP de 38,7 kWh', 'PBV de 2.600 kg'],
    },
  }),
  sheet({
    id: 'dfsk-ec35-2026',
    correspondencia: 'eC35: furgón eléctrico de 60 kW, batería LFP de 38,7 kWh.',
    fuentes: [ec35pdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Potencia', '30/60 kW', 'dfsk-ec35-pdf'),
        hecho('Torque', '200 Nm', 'dfsk-ec35-pdf'),
      ]),
      seccion('ev', 'Batería', [hecho('Batería', 'LFP de 38,7 kWh', 'dfsk-ec35-pdf')]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.500 × 1.680 × 1.985 mm', 'dfsk-ec35-pdf'),
        hecho('Caja de carga', '2.630 × 1.480 × 1.300 mm', 'dfsk-ec35-pdf'),
        hecho('Peso en vacío', '2.050 kg', 'dfsk-ec35-pdf'),
        hecho('PBV', '2.600 kg', 'dfsk-ec35-pdf'),
      ]),
    ],
    public: {
      descripcion: 'Furgón eléctrico de 60 kW y 200 Nm, con batería LFP de 38,7 kWh.',
      combustible: '100% Eléctrico',
      transmision: '',
      categoria: 'Van carguera / Furgón',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico',
        potencia: '60 kW',
        traccion: '',
        capacidad_tanque: 'No aplica (eléctrico)',
        peso: '2.050 kg',
      },
      caracteristicas: ['Batería LFP de 38,7 kWh', 'PBV de 2.600 kg'],
    },
  }),
  sheet({
    id: 'forthing-u-tour-2026',
    correspondencia: 'U-Tour: monovolumen naftero de 197 HP y 285 Nm, caja DCT de 7 marchas.',
    fuentes: [utourPdf, utourWeb],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Mitsubishi 4A95TD, 1.481 L', 'forthing-u-tour-pdf'),
        hecho('Potencia', '145 kW / 197 HP', 'forthing-u-tour-pdf'),
        hecho('Torque', '285 Nm', 'forthing-u-tour-pdf'),
        hecho('Caja', 'DCT de 7 marchas', 'forthing-u-tour-pdf'),
        hecho('Tanque', '55 L', 'forthing-u-tour-pdf'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags', '10', 'forthing-u-tour-pdf'),
        hecho('Neumáticos', '225/55 R18', 'forthing-u-tour-pdf'),
      ]),
    ],
    public: {
      descripcion: 'Monovolumen naftero con motor 1.5 turbo de 197 HP y 285 Nm, caja DCT de 7 marchas.',
      combustible: 'Nafta',
      transmision: 'DCT de 7 marchas',
      categoria: 'Monovolumen',
      precio: '',
      especificaciones: {
        motor: '1.5 turbo',
        potencia: '197 HP',
        traccion: '',
        capacidad_tanque: '55 L',
        peso: '',
      },
      caracteristicas: ['10 airbags', 'Neumáticos 225/55 R18'],
    },
  }),
  sheet({
    id: 'forthing-u-tour-hev-2026',
    correspondencia: 'U-Tour HEV: monovolumen híbrido de 7 asientos y 252 hp combinados.',
    fuentes: [utourHevWeb, utourHevPdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'DFLZM 4E15T', 'forthing-u-tour-hev-web'),
        hecho('Potencia naftera', '170 hp y 280 Nm', 'forthing-u-tour-hev-web'),
        hecho('Potencia combinada', '252 hp', 'forthing-u-tour-hev-web'),
      ]),
      seccion('dimensiones', 'Plazas', [hecho('Asientos', '7', 'forthing-u-tour-hev-web')]),
      seccion('seguridad', 'Seguridad', [hecho('Airbags', '10', 'forthing-u-tour-hev-web')]),
    ],
    public: {
      descripcion: 'Monovolumen híbrido de 7 asientos, con 252 hp combinados y 10 airbags.',
      combustible: 'Híbrido (HEV)',
      transmision: 'Híbrida',
      categoria: 'Monovolumen híbrido',
      precio: '',
      especificaciones: {
        motor: '1.5 turbo e híbrido',
        potencia: '252 hp combinados',
        traccion: '',
        capacidad_tanque: '',
        peso: '',
      },
      caracteristicas: ['7 asientos', '10 airbags'],
    },
  }),
  sheet({
    id: 'forthing-v9-hev-2026',
    correspondencia: 'V9 HEV: monovolumen híbrido de 7 asientos y 252 CV combinados.',
    fuentes: [v9hevWeb, v9hevPdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor naftero', 'DFLZM 4E15T, 125 kW / 170 HP y 280 Nm', 'forthing-v9-hev-pdf'),
        hecho('Potencia combinada', '188 kW / 252 HP', 'forthing-v9-hev-pdf'),
        hecho('Torque del motor eléctrico', '310 Nm', 'forthing-v9-hev-pdf'),
        hecho('Tracción', 'Delantera', 'forthing-v9-hev-pdf'),
        hecho('Tanque', '55 L', 'forthing-v9-hev-pdf'),
      ]),
      seccion('ev', 'Batería y autonomía', [
        hecho('Batería', 'Ternaria de 2 kWh, 349 V', 'forthing-v9-hev-pdf'),
        hecho('Autonomía', '750 km', 'forthing-v9-hev-web'),
      ]),
      seccion('dimensiones', 'Plazas', [
        hecho('Asientos', '7, en configuración 2+2+3', 'forthing-v9-hev-web'),
      ]),
      seccion('seguridad', 'Seguridad', [hecho('Airbags', '10', 'forthing-v9-hev-web')]),
    ],
    public: {
      descripcion: 'Monovolumen híbrido de 7 asientos, con 252 CV combinados y hasta 750 km de autonomía.',
      combustible: 'Híbrido (HEV)',
      transmision: 'Híbrida',
      categoria: 'Monovolumen híbrido',
      precio: '',
      especificaciones: {
        motor: '1.5 turbo e híbrido',
        potencia: '252 CV combinados',
        traccion: 'Delantera',
        capacidad_tanque: '55 L',
        peso: '',
      },
      caracteristicas: ['7 asientos', '10 airbags', '750 km'],
    },
  }),
  sheet({
    id: 'forthing-v9-phev-2026',
    correspondencia: 'V9 PHEV: monovolumen enchufable de 7 asientos y 252 CV combinados.',
    fuentes: [v9phevWeb],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Potencia combinada', '252 CV', 'forthing-v9-phev-web'),
        hecho('Torque combinado', '280 Nm', 'forthing-v9-phev-web'),
      ]),
      seccion('dimensiones', 'Plazas', [hecho('Asientos', '7', 'forthing-v9-phev-web')]),
      seccion('seguridad', 'Seguridad', [hecho('Airbags', '10', 'forthing-v9-phev-web')]),
    ],
    public: {
      descripcion: 'Monovolumen híbrido enchufable de 7 asientos, con 252 CV y 280 Nm combinados.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: '',
      categoria: 'Monovolumen híbrido enchufable',
      precio: '',
      especificaciones: {
        motor: '',
        potencia: '252 CV combinados',
        traccion: '',
        capacidad_tanque: '',
        peso: '',
      },
      caracteristicas: ['7 asientos', '10 airbags'],
    },
  }),
  sheet({
    id: 'shineray-t32-2026',
    correspondencia: 'T32: minitruck de doble cabina, nafta 1.6 de 115 hp y 155 Nm.',
    fuentes: [
      shine(
        'shineray-t32',
        'Shineray Argentina — T32',
        'https://shineray.com.ar/vehiculo-t32.html',
        'Doble cabina, nafta 1.6 de 115 hp y 155 Nm, caja de carga de 2.510 × 1.640 mm.'
      ),
      shine(
        'shineray-models',
        'Shineray Argentina — datos de modelos',
        'https://shineray.com.ar/js/models.js',
        'El archivo de modelos publica motor, potencia y medidas de caja del T32.'
      ),
      shine(
        'shineray-garantia-media',
        'Shineray Argentina',
        'https://shineray.com.ar/',
        'La marca publica garantía de 3 años o 60.000 km.'
      ),
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Nafta 1.6', 'shineray-models'),
        hecho('Potencia', '115 hp', 'shineray-models'),
        hecho('Torque', '155 Nm', 'shineray-models'),
      ]),
      seccion('dimensiones', 'Caja', [
        hecho('Cabina', 'Doble', 'shineray-models'),
        hecho('Caja de carga', '2.510 × 1.640 mm', 'shineray-models'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '3 años o 60.000 km', 'shineray-garantia-media'),
      ]),
    ],
    public: {
      descripcion: 'Minitruck de doble cabina con motor nafta 1.6 de 115 hp y 155 Nm.',
      combustible: 'Nafta',
      transmision: '',
      categoria: 'Pick-up cabina doble',
      precio: '',
      especificaciones: {
        motor: '1.6 nafta',
        potencia: '115 hp',
        traccion: '',
        capacidad_tanque: '',
        peso: '',
      },
      caracteristicas: ['Doble cabina', 'Caja de 2.510 × 1.640 mm'],
    },
  }),
  sheet({
    id: 'shineray-x30-furgon-2026',
    correspondencia: 'X30 Furgón: 2 plazas, nafta 1.5 de 102 hp, 835 kg y 4,2 m³.',
    fuentes: [
      shine(
        'shineray-x30',
        'Shineray Argentina — X30',
        'https://shineray.com.ar/vehiculo-x30.html',
        'Furgón de 2 plazas, 1.5 de 102 hp, 835 kg, caja de 2.215 × 1.475 × 1.300 mm y 4,2 m³.'
      ),
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Nafta 1.5', 'shineray-x30'),
        hecho('Potencia', '102 hp', 'shineray-x30'),
      ]),
      seccion('dimensiones', 'Carga', [
        hecho('Plazas', '2', 'shineray-x30'),
        hecho('Carga', '835 kg', 'shineray-x30'),
        hecho('Volumen', '4,2 m³', 'shineray-x30'),
        hecho('Caja de carga', '2.215 × 1.475 × 1.300 mm', 'shineray-x30'),
      ]),
      seccion('seguridad', 'Seguridad', [hecho('Frenos y control', 'ABS y ESP', 'shineray-x30')]),
    ],
    public: {
      descripcion: 'Furgón de 2 plazas con motor nafta 1.5 de 102 hp, carga de 835 kg y 4,2 m³.',
      combustible: 'Nafta',
      transmision: '',
      categoria: 'Van carguera / Furgón',
      precio: '',
      especificaciones: {
        motor: '1.5 nafta',
        potencia: '102 hp',
        traccion: '',
        capacidad_tanque: '',
        peso: '',
      },
      caracteristicas: ['2 plazas', '835 kg', '4,2 m³', 'ABS y ESP'],
    },
  }),
  sheet({
    id: 'shineray-x30l-furgon-2026',
    correspondencia: 'X30L Furgón: nafta 1.5 de 102 hp y 1.025 kg, en 2 o 5 asientos.',
    fuentes: [
      shine(
        'shineray-x30l-furgon',
        'Shineray Argentina — X30L Furgón',
        'https://shineray.com.ar/vehiculo-x30lfurgon.html',
        'Dos asientos: 5,0 m³ y caja de 2.510 mm. Cinco asientos: 3,1 m³ y caja de 1.550 mm. Carga de 1.025 kg.'
      ),
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Nafta 1.5', 'shineray-x30l-furgon'),
        hecho('Potencia', '102 hp', 'shineray-x30l-furgon'),
      ]),
      seccion('versiones', 'Configuraciones', [
        hecho('2 asientos', '1.025 kg, 5,0 m³, caja de 2.510 × 1.475 × 1.350 mm', 'shineray-x30l-furgon'),
        hecho('5 asientos', '1.025 kg, 3,1 m³, caja de 1.550 × 1.475 × 1.350 mm', 'shineray-x30l-furgon'),
      ]),
    ],
    public: {
      descripcion: 'Furgón naftero 1.5 de 102 hp y 1.025 kg, en versiones de 2 asientos y 5 asientos.',
      combustible: 'Nafta',
      transmision: '',
      categoria: 'Van carguera / Furgón',
      precio: '',
      especificaciones: {
        motor: '1.5 nafta',
        potencia: '102 hp',
        traccion: '',
        capacidad_tanque: '',
        peso: '',
      },
      caracteristicas: ['1.025 kg', '5,0 m³ con 2 asientos', '3,1 m³ con 5 asientos'],
    },
  }),
  sheet({
    id: 'shineray-x30l-familiar-2026',
    correspondencia: 'X30L Familiar: van de 7 plazas, nafta 1.5 de 102 hp.',
    fuentes: [
      shine(
        'shineray-x30l-familiar',
        'Shineray Argentina — X30L Familiar',
        'https://shineray.com.ar/vehiculo-x30lfamiliar.html',
        '7 plazas, 102 hp, doble airbag y aire acondicionado de doble evaporador.'
      ),
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Nafta 1.5', 'shineray-x30l-familiar'),
        hecho('Potencia', '102 hp', 'shineray-x30l-familiar'),
      ]),
      seccion('dimensiones', 'Plazas', [hecho('Plazas', '7', 'shineray-x30l-familiar')]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags', 'Doble airbag', 'shineray-x30l-familiar'),
      ]),
      seccion('confort', 'Confort', [
        hecho('Climatización', 'Aire acondicionado de doble evaporador', 'shineray-x30l-familiar'),
      ]),
    ],
    public: {
      descripcion: 'Van de 7 plazas con motor nafta 1.5 de 102 hp, doble airbag y aire de doble evaporador.',
      combustible: 'Nafta',
      transmision: '',
      categoria: 'Van',
      precio: '',
      especificaciones: {
        motor: '1.5 nafta',
        potencia: '102 hp',
        traccion: '',
        capacidad_tanque: '',
        peso: '',
      },
      caracteristicas: ['7 plazas', 'Doble airbag'],
    },
  }),
  sheet({
    id: 'shineray-x30l-ev-2026',
    correspondencia: 'X30L EV: van eléctrica de 7 plazas, 80 hp, 220 Nm y 41,9 kWh.',
    fuentes: [
      shine(
        'shineray-x30l-ev',
        'Shineray Argentina — X30L EV',
        'https://shineray.com.ar/vehiculo-x30l.html',
        '80 hp, 220 Nm, batería de 41,9 kWh y 7 plazas.'
      ),
    ],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Potencia', '80 hp', 'shineray-x30l-ev'),
        hecho('Torque', '220 Nm', 'shineray-x30l-ev'),
      ]),
      seccion('ev', 'Batería', [hecho('Batería', '41,9 kWh', 'shineray-x30l-ev')]),
      seccion('dimensiones', 'Plazas', [hecho('Plazas', '7', 'shineray-x30l-ev')]),
    ],
    public: {
      descripcion: 'Van eléctrica de 7 plazas, con 80 hp, 220 Nm y batería de 41,9 kWh.',
      combustible: '100% Eléctrico',
      transmision: '',
      categoria: 'Van eléctrica',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico',
        potencia: '80 hp',
        traccion: '',
        capacidad_tanque: 'No aplica (eléctrico)',
        peso: '',
      },
      caracteristicas: ['7 plazas', 'Batería de 41,9 kWh', '220 Nm'],
    },
  }),
  sheet({
    id: 'kyc-furgon-v7-2026',
    correspondencia: 'Furgón V7: naftero de 116 CV, carga de 1.005 kg y 5,9 m³.',
    fuentes: [kycWeb, kycPdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Cilindrada', '1.597 cm³', 'kyc-v7-pdf'),
        hecho('Potencia', '116 CV', 'kyc-v7-web'),
        hecho('Potencia neta', '85 kW', 'kyc-v7-pdf'),
        hecho('Torque', '158 Nm', 'kyc-v7-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones y carga', [
        hecho('Medidas', '4.800 × 1.680 × 1.990 mm', 'kyc-v7-web'),
        hecho('Distancia entre ejes', '3.135 mm', 'kyc-v7-web'),
        hecho('PBV', '2.490 kg', 'kyc-v7-web'),
        hecho('Peso en vacío', '1.360 kg', 'kyc-v7-web'),
        hecho('Carga', '1.005 kg', 'kyc-v7-web'),
        hecho('Volumen', '5,9 m³', 'kyc-v7-web'),
        hecho('Plazas', '2', 'kyc-v7-web'),
      ]),
    ],
    precios: [
      {
        version: 'Furgón V7',
        moneda: 'ARS',
        lista: 41400000,
        fechaLista: 'no explicitada',
        vigencia: 'Precio sugerido publicado por KYC, consultado el 02/01/2027.',
        exclusiones: 'Precio sugerido.',
        fuenteId: 'kyc-v7-web',
        estado: 'observado-sin-vencimiento',
      },
    ],
    public: {
      descripcion: 'Furgón naftero de 116 CV, con carga de 1.005 kg, 5,9 m³ y dos plazas.',
      combustible: 'Nafta',
      transmision: '',
      categoria: 'Van carguera / Furgón',
      precio: 'ARS 41.400.000',
      precioOrden: { moneda: 'ARS', monto: 41400000 },
      especificaciones: {
        motor: '1.597 cm³',
        potencia: '116 CV',
        traccion: '',
        capacidad_tanque: '',
        peso: '1.360 kg',
      },
      caracteristicas: ['1.005 kg', '5,9 m³', '2 plazas'],
    },
  }),
  sheet({
    id: 'foton-tunland-v7-2026',
    correspondencia: 'Tunland V7: pick-up 4x4 mild hybrid, 175 hp combinados y 451 Nm.',
    fuentes: [v7web, v7pdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '4F20TC Aucan más 48 V, 2.0', 'foton-tunland-v7-pdf'),
        hecho('Potencia', '161 HP y 175 combinados', 'foton-tunland-v7-pdf'),
        hecho('Torque', '451 Nm entre 1.800 y 2.600 rpm', 'foton-tunland-v7-pdf'),
        hecho('Caja', 'Automática ZF de 8 marchas', 'foton-tunland-v7-pdf'),
        hecho('Tracción', '4x4', 'foton-tunland-v7-pdf'),
        hecho('Tanque', '76 L', 'foton-tunland-v7-pdf'),
        hecho('Norma', 'Euro 5', 'foton-tunland-v7-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones y carga', [
        hecho('Medidas', '5.617 × 2.000 × 1.955 mm', 'foton-tunland-v7-pdf'),
        hecho('Distancia entre ejes', '3.355 mm', 'foton-tunland-v7-pdf'),
        hecho('Plazas', '5', 'foton-tunland-v7-pdf'),
        hecho('Peso en vacío', '2.305 kg', 'foton-tunland-v7-pdf'),
        hecho('PBV', '3.055 kg', 'foton-tunland-v7-pdf'),
        hecho('Carga', '750 kg', 'foton-tunland-v7-pdf'),
        hecho('Neumáticos', '265/70 R18', 'foton-tunland-v7-pdf'),
      ]),
      seccion('seguridad', 'Seguridad', [hecho('Airbags', '6', 'foton-tunland-v7-web')]),
    ],
    public: {
      descripcion: 'Pick-up 4x4 mild hybrid 48 V, con 175 hp combinados, 451 Nm y caja automática de 8 marchas.',
      combustible: 'Mild hybrid (MHEV)',
      transmision: 'Automática de 8 marchas',
      categoria: 'Pick-up mediana',
      precio: '',
      especificaciones: {
        motor: '2.0 mild hybrid 48 V',
        potencia: '175 hp combinados',
        traccion: '4x4',
        capacidad_tanque: '76 L',
        peso: '2.305 kg',
      },
      caracteristicas: ['6 airbags', 'Carga de 750 kg', '5 plazas'],
    },
  }),
  sheet({
    id: 'foton-toano-2026',
    correspondencia: 'Toano: furgón diésel 2.5 de 156 HP y 415 Nm, caja manual de 6 marchas.',
    fuentes: [toanoWeb, toanoPdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Aucan 4F25TC2, 2.5', 'foton-toano-pdf'),
        hecho('Potencia', '156 HP', 'foton-toano-pdf'),
        hecho('Torque', '415 Nm', 'foton-toano-pdf'),
        hecho('Caja', 'Zomax ZM6T82, manual de 6 marchas', 'foton-toano-pdf'),
        hecho('Tanque', '80 L', 'foton-toano-pdf'),
      ]),
      seccion('versiones', 'Versiones', [
        hecho('L2H2', '5.495 × 2.000 × 2.415 mm, eje de 3.350 mm, 9,1 m³', 'foton-toano-pdf'),
        hecho('L3H3', '5.990 × 2.000 × 2.720 mm, eje de 3.750 mm, 12 m³', 'foton-toano-pdf'),
        hecho('Cargas', '1.095 kg, 1.020 kg, 910 kg y 835 kg según versión', 'foton-toano-pdf'),
      ]),
      seccion('dimensiones', 'Peso y plazas', [
        hecho('PBT', '3.500 kg', 'foton-toano-pdf'),
        hecho('Pasajeros', '3', 'foton-toano-pdf'),
      ]),
    ],
    public: {
      descripcion: 'Furgón diésel 2.5 de 156 HP y 415 Nm, con caja manual de 6 marchas y versiones L2H2 y L3H3.',
      combustible: 'Diésel',
      transmision: 'Manual de 6 marchas',
      categoria: 'Van carguera / Furgón',
      precio: '',
      especificaciones: {
        motor: '2.5 diésel',
        potencia: '156 HP',
        traccion: '',
        capacidad_tanque: '80 L',
        peso: '',
      },
      caracteristicas: ['L2H2 de 9,1 m³', 'L3H3 de 12 m³', 'PBT de 3.500 kg'],
    },
  }),
  sheet({
    id: 'foton-eview-connect-2026',
    correspondencia: 'eView Connect: furgón eléctrico, 125 kW y 245 Nm en la versión de mayor potencia.',
    fuentes: [eviewWeb, eviewPdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Potencia', '55 kW y 125 kW según versión', 'foton-eview-pdf'),
        hecho('Torque', '115 Nm y 245 Nm según versión', 'foton-eview-pdf'),
      ]),
      seccion('ev', 'Batería y autonomía', [
        hecho('Batería', 'CATL LFP de 50,23 kWh y 66,67 kWh', 'foton-eview-pdf'),
        hecho('Autonomía', '245 km WLTP y 310 km WLTP', 'foton-eview-pdf'),
      ]),
      seccion('versiones', 'Versiones', [
        hecho('L1H1', '4.895 × 1.810 × 1.960 mm, eje de 3.100 mm, 7,2 m³, carga de 1.230 kg', 'foton-eview-pdf'),
        hecho('L2H2', '5.195 × 1.810 × 2.160 mm, eje de 3.400 mm, 9,0 m³, carga de 1.425 kg', 'foton-eview-pdf'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Airbags', 'Doble airbag', 'foton-eview-web'),
        hecho('Control', 'ESC', 'foton-eview-web'),
      ]),
    ],
    public: {
      descripcion: 'Furgón eléctrico con hasta 125 kW y 245 Nm, baterías de 50,23 y 66,67 kWh y hasta 310 km WLTP.',
      combustible: '100% Eléctrico',
      transmision: '',
      categoria: 'Van carguera / Furgón',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico',
        potencia: '125 kW',
        traccion: '',
        capacidad_tanque: 'No aplica (eléctrico)',
        peso: '',
      },
      caracteristicas: ['Hasta 310 km WLTP', 'Hasta 1.425 kg', 'Doble airbag y ESC'],
    },
  }),
  sheet({
    id: 'foton-ztruck-2026',
    correspondencia: 'Ztruck: minitruck de cabina simple o doble, motor LJ469 y caja manual de 5 marchas.',
    fuentes: [ztruckWeb, ztruckCs, ztruckCd],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'LJ469Q-AEC, 1.248 L, Euro V MPI', 'foton-ztruck-cs-pdf'),
        hecho('Potencia', '90 HP / 67 kW', 'foton-ztruck-cs-pdf'),
        hecho('Torque', '118 Nm', 'foton-ztruck-cs-pdf'),
        hecho('Caja', 'Manual de 5 marchas', 'foton-ztruck-web'),
        hecho('Tanque', '50 L', 'foton-ztruck-cs-pdf'),
      ]),
      seccion('versiones', 'Cabinas', [
        hecho('Cabina simple', '4.880 × 1.650 × 1.925 mm, eje de 3.070 mm, caja de 2.800 × 1.560 × 360 mm, tara de 1.205 kg', 'foton-ztruck-cs-pdf'),
        hecho('Cabina doble', 'Caja de 2.100 mm de largo y alto de 1.930 mm', 'foton-ztruck-cd-pdf'),
        hecho('Neumáticos', '175/70 R14', 'foton-ztruck-cs-pdf'),
      ]),
    ],
    public: {
      descripcion: 'Minitruck de cabina simple o doble, con motor 1.25 de 90 HP y caja manual de 5 marchas.',
      combustible: 'Nafta',
      transmision: 'Manual de 5 marchas',
      categoria: 'Vehículo de carga / utilitario',
      precio: '',
      especificaciones: {
        motor: '1.248 L',
        potencia: '90 HP',
        traccion: '',
        capacidad_tanque: '50 L',
        peso: '',
      },
      caracteristicas: ['Cabina simple o doble', 'Caja manual de 5 marchas'],
    },
  }),
  sheet({
    id: 'dongfeng-captain-t-515-2026',
    correspondencia: 'Captain T 515: camión liviano diésel de 148 hp, carga de 2.810 kg.',
    fuentes: [t515],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Quanchai Q25A-150E60, 2,5 L', 'dongfeng-t515-web'),
        hecho('Potencia', '148 hp', 'dongfeng-t515-web'),
        hecho('Torque', '330 Nm a 2.000 rpm', 'dongfeng-t515-web'),
        hecho('Caja', 'Manual de 5 marchas', 'dongfeng-t515-web'),
        hecho('Tanque', '55 L', 'dongfeng-t515-web'),
      ]),
      seccion('dimensiones', 'Dimensiones y carga', [
        hecho('Medidas', '5.510 × 2.090 × 2.055 mm', 'dongfeng-t515-web'),
        hecho('Caja de carga', '3.400 × 1.830 × 355 mm', 'dongfeng-t515-web'),
        hecho('Distancia entre ejes', '2.800 mm', 'dongfeng-t515-web'),
        hecho('PBV', '4.500 kg', 'dongfeng-t515-web'),
        hecho('Carga', '2.810 kg', 'dongfeng-t515-web'),
        hecho('Neumáticos', '185 R15 8PR', 'dongfeng-t515-web'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Frenos y control', 'ABS y ESC', 'dongfeng-t515-web'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '3 años o 200.000 km', 'dongfeng-t515-web'),
      ]),
    ],
    public: {
      descripcion: 'Camión liviano diésel de 148 hp y 330 Nm, con caja manual de 5 marchas y carga de 2.810 kg.',
      combustible: 'Diésel',
      transmision: 'Manual de 5 marchas',
      categoria: 'Camión liviano',
      precio: '',
      especificaciones: {
        motor: '2,5 L diésel',
        potencia: '148 hp',
        traccion: '',
        capacidad_tanque: '55 L',
        peso: '',
      },
      caracteristicas: ['Carga de 2.810 kg', 'ABS y ESC', 'PBV de 4.500 kg'],
    },
  }),
  sheet({
    id: 'dongfeng-captain-w-412-cs-caja-2026',
    correspondencia: 'Captain W 412 CS Caja: camión con caja cerrada, naftero de 122 hp y carga de 1.650 kg.',
    fuentes: [w412caja],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', 'Wuling LJ4A16QG, 1,6 L', 'dongfeng-w412-caja-web'),
        hecho('Potencia', '122 hp', 'dongfeng-w412-caja-web'),
        hecho('Torque', '161 Nm', 'dongfeng-w412-caja-web'),
        hecho('Caja', 'Manual', 'dongfeng-w412-caja-web'),
        hecho('Tanque', '45 L', 'dongfeng-w412-caja-web'),
      ]),
      seccion('dimensiones', 'Dimensiones y carga', [
        hecho('Medidas', '5.150 × 1.900 × 2.740 mm', 'dongfeng-w412-caja-web'),
        hecho('Caja cerrada', '3.100 × 1.760 × 1.800 mm', 'dongfeng-w412-caja-web'),
        hecho('Distancia entre ejes', '3.050 mm', 'dongfeng-w412-caja-web'),
        hecho('PBV', '3.490 kg', 'dongfeng-w412-caja-web'),
        hecho('Carga', '1.650 kg', 'dongfeng-w412-caja-web'),
      ]),
      seccion('seguridad', 'Seguridad', [
        hecho('Frenos y control', 'ABS y ESC', 'dongfeng-w412-caja-web'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '3 años o 200.000 km', 'dongfeng-w412-caja-web'),
      ]),
    ],
    public: {
      descripcion: 'Camión de cabina simple con caja cerrada, motor naftero de 122 hp y carga de 1.650 kg.',
      combustible: 'Nafta',
      transmision: 'Manual',
      categoria: 'Camión liviano',
      precio: '',
      especificaciones: {
        motor: '1,6 L nafta',
        potencia: '122 hp',
        traccion: '',
        capacidad_tanque: '45 L',
        peso: '',
      },
      caracteristicas: ['Caja cerrada', 'Carga de 1.650 kg', 'ABS y ESC'],
    },
  }),
  sheet({
    id: 'rely-r8-2026',
    correspondencia: 'R8: pick-up diésel 4WD, 120 kW y 420 Nm, en versiones Comfort, Luxury y Limited.',
    fuentes: [relyHome, relyPdf],
    secciones: [
      seccion('versiones', 'Versiones', [
        hecho('Versiones', 'Comfort MT, Comfort AT, Luxury MT y Limited AT', 'rely-r8-pdf'),
        hecho('Caja', 'Manual de 6 marchas o automática de 8 marchas, según versión', 'rely-r8-pdf'),
        hecho('Tracción', '4WD', 'rely-r8-pdf'),
      ]),
      seccion('motor', 'Motor', [
        hecho('Motor', 'DDI23-60A (M9T), diésel, 2.298 cm³', 'rely-r8-pdf'),
        hecho('Potencia', '120 kW a 3.500 rpm', 'rely-r8-pdf'),
        hecho('Torque', '420 Nm entre 1.500 y 2.500 rpm', 'rely-r8-pdf'),
        hecho('Tanque', '80 L', 'rely-r8-pdf'),
        hecho('Norma', 'Euro V', 'rely-r8-pdf'),
      ]),
      seccion('dimensiones', 'Dimensiones y pesos', [
        hecho('Medidas', '5.370 × 1.960 × 1.880 mm', 'rely-r8-pdf'),
        hecho('Caja de carga', '1.530 × 1.620 × 515 mm', 'rely-r8-pdf'),
        hecho('Distancia entre ejes', '3.230 mm', 'rely-r8-pdf'),
        hecho('Peso en orden de marcha', '2.070 kg', 'rely-r8-pdf'),
        hecho('Peso máximo', '3.070 kg', 'rely-r8-pdf'),
        hecho('Asientos', '5', 'rely-r8-pdf'),
        hecho('Neumáticos', '265/65 R17; Limited AT, 265/60 R18', 'rely-r8-pdf'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '5 años o 200.000 km', 'rely-r8-pdf'),
      ]),
    ],
    public: {
      descripcion: 'Pick-up diésel 4WD de 120 kW y 420 Nm, con caja manual de 6 marchas o automática de 8.',
      combustible: 'Diésel',
      transmision: 'Manual de 6 marchas o automática de 8 marchas',
      categoria: 'Pick-up mediana',
      precio: '',
      especificaciones: {
        motor: '2.298 cm³ diésel',
        potencia: '120 kW',
        traccion: '4WD',
        capacidad_tanque: '80 L',
        peso: '2.070 kg',
      },
      caracteristicas: ['4WD', '5 asientos', 'Garantía de 5 años o 200.000 km'],
    },
  }),
  sheet({
    id: 'skywell-et5-2026',
    correspondencia: 'ET5: SUV eléctrico de 150 kW, 320 Nm y 411 km.',
    fuentes: [skyHome, skyPdf],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Potencia', '150 kW / 200 hp', 'skywell-et5-pdf'),
        hecho('Torque', '320 Nm', 'skywell-et5-pdf'),
        hecho('Aceleración', '0 a 100 km/h en 9,6 s', 'skywell-et5-pdf'),
      ]),
      seccion('ev', 'Batería y autonomía', [
        hecho('Batería', 'Ternaria de 71,984 kWh', 'skywell-et5-pdf'),
        hecho('Autonomía', '411 km', 'skywell-et5-pdf'),
      ]),
      seccion('seguridad', 'Seguridad', [hecho('Airbags', '6', 'skywell-et5-pdf')]),
    ],
    public: {
      descripcion: 'SUV eléctrico de 150 kW y 320 Nm, con batería ternaria de 71,984 kWh y 411 km de autonomía.',
      combustible: '100% Eléctrico',
      transmision: '',
      categoria: 'SUV eléctrico',
      precio: '',
      especificaciones: {
        motor: 'Eléctrico',
        potencia: '150 kW',
        traccion: '',
        capacidad_tanque: 'No aplica (eléctrico)',
        peso: '',
      },
      caracteristicas: ['411 km', 'Batería de 71,984 kWh', '6 airbags'],
    },
  }),
];
