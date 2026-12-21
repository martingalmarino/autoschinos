import { CONSULTA_FECHA_MARCAS } from '@/lib/technical/types';
import { SIN_TANQUE, anioDe, basePublic, ficha, fuente, hecho, precio, seccion } from './helpers';

const C = CONSULTA_FECHA_MARCAS;
const anio = anioDe('fichas oficiales de GAC Motor Argentina consultadas el 21/12/2026');
const publicado = 'Consultado el 21 de diciembre de 2026. Precio de lista con IVA, en dólares.';

function web(id: string, titulo: string, url: string, nota: string) {
  return fuente(id, titulo, url, 'primaria', '21/12/2026', nota, C);
}

const ut = web('gac-aion-ut-web', 'GAC Motor Argentina — AION UT', 'https://gacmotorargentina.com/modelos/aion-ut', 'Elite US$ 26.490 y Premium US$ 27.490, con IVA. 4.270 × 1.850 × 1.582 mm.');
const av = web('gac-aion-v-web', 'GAC Motor Argentina — AION V', 'https://gacmotorargentina.com/modelos/aion-v', 'Luxury US$ 36.990, con IVA. 4.605 × 1.876 × 1.686 mm y 602 km NEDC.');
const es = web('gac-aion-es-web', 'GAC Motor Argentina — AION ES', 'https://gacmotorargentina.com/modelos/aion-es', 'Versión única US$ 33.800, con IVA. 4.810 × 1.880 × 1.545 mm y 442 km NEDC.');
const s7 = web('gac-s7-web', 'GAC Motor Argentina — S7', 'https://gacmotorargentina.com/modelos/s7', 'AWD US$ 79.990, con IVA. PHEV 4WD, 492 CV combinados y 150 km NEDC.');
const emkoo = web('gac-emkoo-web', 'GAC Motor Argentina — EMKOO', 'https://gacmotorargentina.com/modelos/emkoo', 'GE US$ 33.800 y GL US$ 36.000, con IVA. HEV de 238 CV combinados.');
const gs4 = web('gac-gs4-web', 'GAC Motor Argentina — GS4', 'https://gacmotorargentina.com/modelos/gs4', 'GL US$ 34.990, con IVA. HEV de 238 CV combinados y 4.685 × 1.901 × 1.690 mm.');
const gs8 = web('gac-gs8-web', 'GAC Motor Argentina — GS8', 'https://gacmotorargentina.com/modelos/gs8', 'AWD US$ 60.000, con IVA. 2.0 turbo de 251 CV, 7 asientos y tracción integral.');
const empow = web('gac-empow-web', 'GAC Motor Argentina — EMPOW', 'https://gacmotorargentina.com/modelos/empow', 'GE US$ 33.000, con IVA. 1.5 turbo de 177 CV y 270 Nm.');
const emzoom = web('gac-gs3-emzoom-web', 'GAC Motor Argentina — GS3 EMZOOM', 'https://gacmotorargentina.com/modelos/emzoom', 'GB US$ 31.900, GL+ US$ 34.000 y R STYLE US$ 36.000, con IVA.');

function lista(version: string, monto: number, fuenteId: string) {
  return precio({
    version,
    lista: monto,
    fechaLista: 'no explicitada',
    vigencia: publicado,
    exclusiones: 'Precio de lista con IVA.',
    fuenteId,
    estado: 'observado-sin-vencimiento',
  });
}

export const gacSheets = [
  ficha({
    id: 'gac-aion-ut-2026',
    cobertura: 'integrada',
    correspondencia: 'AION UT: Elite US$ 26.490 y Premium US$ 27.490. 4.270 × 1.850 × 1.582 mm, baúl de 440 L.',
    fuentes: [ut],
    secciones: [
      seccion('versiones', 'Versiones', [
        hecho('Elite, potencia y batería', '134 hp, 145 Nm, batería de 44,12 kWh y 400 km NEDC', 'gac-aion-ut-web'),
        hecho('Premium, potencia y batería', '201 hp, 210 Nm, batería de 60 kWh y 500 km NEDC', 'gac-aion-ut-web'),
      ]),
      seccion('ev', 'Batería y carga', [
        hecho('Batería', 'LFP. Elite 44,12 kWh y Premium 60 kWh', 'gac-aion-ut-web'),
        hecho('Autonomía', '400 km NEDC en Elite y 500 km NEDC en Premium', 'gac-aion-ut-web'),
        hecho('Carga', 'DC del 30 % al 80 % en 24 minutos. Conector Tipo 2 y CCS2', 'gac-aion-ut-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.270 × 1.850 × 1.582 mm', 'gac-aion-ut-web'),
        hecho('Distancia entre ejes', '2.750 mm', 'gac-aion-ut-web'),
        hecho('Plazas', '5', 'gac-aion-ut-web'),
        hecho('Baúl', '440 L', 'gac-aion-ut-web'),
        hecho('Neumáticos', '215/55 R17', 'gac-aion-ut-web'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '8 años o 160.000 km', 'gac-aion-ut-web'),
        hecho('Conjunto eléctrico', '8 años o 200.000 km', 'gac-aion-ut-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [lista('Elite', 26490, 'gac-aion-ut-web'), lista('Premium', 27490, 'gac-aion-ut-web')],
    public: basePublic({
      descripcion: 'Hatchback 100 % eléctrico, con hasta 500 km NEDC en la versión Premium y baúl de 440 L.',
      combustible: '100% Eléctrico',
      transmision: 'Eléctrica',
      categoria: 'Hatchback eléctrico',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 26490 },
      especificaciones: {
        motor: 'Eléctrico',
        potencia: '134 hp en Elite y 201 hp en Premium',
        traccion: '',
        capacidad_tanque: SIN_TANQUE,
        peso: '',
      },
      caracteristicas: ['400 km NEDC en Elite y 500 km NEDC en Premium', 'Batería LFP de 44,12 kWh o 60 kWh', 'Medidas de 4.270 × 1.850 × 1.582 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'gac-aion-v-2026',
    cobertura: 'integrada',
    correspondencia: 'AION V Luxury: US$ 36.990, 201 hp, 240 Nm, LFP de 75,26 kWh y 602 km NEDC.',
    fuentes: [av],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Potencia', '201 hp y 240 Nm', 'gac-aion-v-web'),
        hecho('0-100 km/h', '7,9 s', 'gac-aion-v-web'),
      ]),
      seccion('ev', 'Batería y carga', [
        hecho('Batería', 'LFP de 75,26 kWh', 'gac-aion-v-web'),
        hecho('Autonomía', '602 km NEDC', 'gac-aion-v-web'),
        hecho('Consumo', '14,1 kWh/100 km NEDC', 'gac-aion-v-web'),
        hecho('Carga', 'CA 6,6 kW y DC 180 kW. DC del 10 % al 80 % en 24 minutos', 'gac-aion-v-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.605 × 1.876 × 1.686 mm', 'gac-aion-v-web'),
        hecho('Distancia entre ejes', '2.775 mm', 'gac-aion-v-web'),
        hecho('Plazas', '5', 'gac-aion-v-web'),
        hecho('Baúl', '427 a 978 L', 'gac-aion-v-web'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '8 años o 160.000 km', 'gac-aion-v-web'),
        hecho('Conjunto eléctrico', '8 años o 200.000 km', 'gac-aion-v-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [lista('Luxury', 36990, 'gac-aion-v-web')],
    public: basePublic({
      descripcion: 'SUV 100 % eléctrico de 201 hp, batería LFP de 75,26 kWh y 602 km NEDC.',
      combustible: '100% Eléctrico',
      transmision: 'Eléctrica',
      categoria: 'SUV eléctrico',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 36990 },
      especificaciones: {
        motor: 'Eléctrico, 201 hp',
        potencia: '201 hp y 240 Nm',
        traccion: '',
        capacidad_tanque: SIN_TANQUE,
        peso: '',
      },
      caracteristicas: ['602 km NEDC', 'Batería LFP de 75,26 kWh', 'Medidas de 4.605 × 1.876 × 1.686 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'gac-aion-es-2026',
    cobertura: 'integrada',
    correspondencia: 'AION ES: US$ 33.800, 100 kW / 134 hp, 225 Nm, LFP de 55,2 kWh y 442 km NEDC.',
    fuentes: [es],
    secciones: [
      seccion('motor', 'Motor', [hecho('Potencia', '100 kW / 134 hp y 225 Nm', 'gac-aion-es-web')]),
      seccion('ev', 'Batería y autonomía', [
        hecho('Batería', 'LFP de 55,2 kWh', 'gac-aion-es-web'),
        hecho('Autonomía', '442 km NEDC', 'gac-aion-es-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.810 × 1.880 × 1.545 mm', 'gac-aion-es-web'),
        hecho('Distancia entre ejes', '2.750 mm', 'gac-aion-es-web'),
        hecho('Plazas', '5', 'gac-aion-es-web'),
        hecho('Baúl', '453 L', 'gac-aion-es-web'),
        hecho('Neumáticos', '215/55 R17', 'gac-aion-es-web'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '8 años o 160.000 km', 'gac-aion-es-web'),
        hecho('Conjunto eléctrico', '8 años o 200.000 km', 'gac-aion-es-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [lista('Versión única', 33800, 'gac-aion-es-web')],
    public: basePublic({
      descripcion: 'Sedán 100 % eléctrico de 134 hp, batería LFP de 55,2 kWh y 442 km NEDC.',
      combustible: '100% Eléctrico',
      transmision: 'Eléctrica',
      categoria: 'Sedán eléctrico',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 33800 },
      especificaciones: {
        motor: 'Eléctrico, 100 kW / 134 hp',
        potencia: '134 hp y 225 Nm',
        traccion: '',
        capacidad_tanque: SIN_TANQUE,
        peso: '',
      },
      caracteristicas: ['442 km NEDC', 'Batería LFP de 55,2 kWh', 'Medidas de 4.810 × 1.880 × 1.545 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'gac-s7-2026',
    cobertura: 'integrada',
    correspondencia: 'S7 AWD: US$ 79.990, PHEV 4WD, 492 CV y 600 Nm combinados, batería de 36,3 kWh y 150 km NEDC.',
    fuentes: [s7],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Térmico', '1.5T, 154 hp y 220 Nm', 'gac-s7-web'),
        hecho('Eléctrico delantero', '228 hp y 250 Nm', 'gac-s7-web'),
        hecho('Eléctrico trasero', '107 hp y 143 Nm', 'gac-s7-web'),
        hecho('Combinado', '492 CV y 600 Nm', 'gac-s7-web'),
      ]),
      seccion('ev', 'Batería y autonomía', [
        hecho('Batería', '36,3 kWh', 'gac-s7-web'),
        hecho('Autonomía', '150 km NEDC en modo eléctrico', 'gac-s7-web'),
        hecho('Carga', 'AC 6,6 kW y V2L de 3,3 kW', 'gac-s7-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.900 × 1.950 × 1.780 mm', 'gac-s7-web'),
        hecho('Distancia entre ejes', '2.880 mm', 'gac-s7-web'),
        hecho('Plazas', '5', 'gac-s7-web'),
        hecho('Baúl', '720 L, ampliable a 2.050 L', 'gac-s7-web'),
        hecho('Tracción', 'Integral 4WD', 'gac-s7-web'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '5 años o 150.000 km', 'gac-s7-web'),
        hecho('Conjunto eléctrico', '8 años o 150.000 km', 'gac-s7-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [lista('AWD', 79990, 'gac-s7-web')],
    public: basePublic({
      descripcion: 'SUV híbrido enchufable 4WD de 492 CV combinados, batería de 36,3 kWh y 150 km NEDC.',
      combustible: 'Híbrido enchufable (PHEV)',
      transmision: 'Híbrida',
      categoria: 'SUV',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 79990 },
      especificaciones: {
        motor: '1.5T híbrido enchufable',
        potencia: '492 CV y 600 Nm combinados',
        traccion: 'Integral 4WD',
        capacidad_tanque: '',
        peso: '',
      },
      caracteristicas: ['150 km NEDC en modo eléctrico', 'Batería de 36,3 kWh', 'Medidas de 4.900 × 1.950 × 1.780 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'gac-emkoo-2026',
    cobertura: 'integrada',
    correspondencia: 'EMKOO: GE US$ 33.800 y GL US$ 36.000. HEV 2.0 de 238 CV combinados, DHT y 4.680 × 1.901 × 1.670 mm.',
    fuentes: [emkoo],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Nafta', '2.0 ATK, 1.999 cm³, 138 HP y 180 Nm', 'gac-emkoo-web'),
        hecho('Eléctrico', '180 HP y 300 Nm', 'gac-emkoo-web'),
        hecho('Combinado', '238 CV', 'gac-emkoo-web'),
        hecho('Tanque', '50 L', 'gac-emkoo-web'),
      ]),
      seccion('transmision', 'Transmisión', [
        hecho('Caja', 'DHT', 'gac-emkoo-web'),
        hecho('Tracción', 'Delantera', 'gac-emkoo-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.680 × 1.901 × 1.670 mm', 'gac-emkoo-web'),
        hecho('Distancia entre ejes', '2.750 mm', 'gac-emkoo-web'),
        hecho('Plazas', '5', 'gac-emkoo-web'),
        hecho('Peso', '1.670 kg en orden de marcha', 'gac-emkoo-web'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '5 años o 150.000 km', 'gac-emkoo-web'),
        hecho('Conjunto eléctrico', '8 años o 150.000 km', 'gac-emkoo-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [lista('GE', 33800, 'gac-emkoo-web'), lista('GL', 36000, 'gac-emkoo-web')],
    public: basePublic({
      descripcion: 'SUV híbrido autorrecargable de 238 CV combinados, caja DHT y tracción delantera.',
      combustible: 'Híbrido (HEV)',
      transmision: 'DHT',
      categoria: 'SUV',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 33800 },
      especificaciones: {
        motor: '2.0 ATK híbrido',
        potencia: '238 CV combinados',
        traccion: 'Delantera',
        capacidad_tanque: '50 L',
        peso: '1.670 kg',
      },
      caracteristicas: ['238 CV combinados', 'Caja DHT', 'Medidas de 4.680 × 1.901 × 1.670 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'gac-gs4-2026',
    cobertura: 'integrada',
    correspondencia: 'GS4 MAX GL: US$ 34.990. HEV 2.0 de 238 CV combinados, 2 DHT y 4.685 × 1.901 × 1.690 mm.',
    fuentes: [gs4],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Nafta', '2.0 ATK, 1.999 cm³, 138 HP y 180 Nm', 'gac-gs4-web'),
        hecho('Eléctrico', '180 HP y 300 Nm', 'gac-gs4-web'),
        hecho('Combinado', '238 CV', 'gac-gs4-web'),
        hecho('Tanque', '50 L', 'gac-gs4-web'),
      ]),
      seccion('transmision', 'Transmisión', [
        hecho('Caja', '2 DHT', 'gac-gs4-web'),
        hecho('Tracción', 'FWD', 'gac-gs4-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.685 × 1.901 × 1.690 mm', 'gac-gs4-web'),
        hecho('Distancia entre ejes', '2.750 mm', 'gac-gs4-web'),
        hecho('Plazas', '5', 'gac-gs4-web'),
        hecho('Baúl', '638 a 1.586 L', 'gac-gs4-web'),
        hecho('Peso', '1.670 kg en vacío', 'gac-gs4-web'),
      ]),
      seccion('garantia', 'Garantía', [
        hecho('Vehículo', '5 años o 150.000 km', 'gac-gs4-web'),
        hecho('Conjunto eléctrico', '8 años o 150.000 km', 'gac-gs4-web'),
      ]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [lista('GL', 34990, 'gac-gs4-web')],
    public: basePublic({
      descripcion: 'SUV híbrido autorrecargable de 238 CV combinados, caja 2 DHT y baúl de 638 L.',
      combustible: 'Híbrido (HEV)',
      transmision: '2 DHT',
      categoria: 'SUV',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 34990 },
      especificaciones: {
        motor: '2.0 ATK híbrido',
        potencia: '238 CV combinados',
        traccion: 'FWD',
        capacidad_tanque: '50 L',
        peso: '1.670 kg',
      },
      caracteristicas: ['238 CV combinados', 'Baúl de 638 a 1.586 L', 'Medidas de 4.685 × 1.901 × 1.690 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'gac-gs8-2026',
    cobertura: 'integrada',
    correspondencia: 'GS8 AWD: US$ 60.000. 2.0 turbo naftero de 251 CV y 400 Nm, 8AT, 7 asientos y 4.980 × 1.950 × 1.780 mm.',
    fuentes: [gs8],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '2.0 turbo naftero, 1.991 cm³, 251 CV y 400 Nm', 'gac-gs8-web'),
        hecho('Tanque', '65 L', 'gac-gs8-web'),
      ]),
      seccion('transmision', 'Transmisión', [
        hecho('Caja', 'Automática de 8 marchas', 'gac-gs8-web'),
        hecho('Tracción', 'Integral AWD', 'gac-gs8-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.980 × 1.950 × 1.780 mm', 'gac-gs8-web'),
        hecho('Distancia entre ejes', '2.920 mm', 'gac-gs8-web'),
        hecho('Plazas', '7', 'gac-gs8-web'),
        hecho('Baúl', '863 a 1.859 L', 'gac-gs8-web'),
        hecho('Peso', '2.000 kg en orden de marcha', 'gac-gs8-web'),
        hecho('Neumáticos', '255/50 R20', 'gac-gs8-web'),
      ]),
      seccion('garantia', 'Garantía', [hecho('Vehículo', '5 años o 150.000 km', 'gac-gs8-web')]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [lista('AWD', 60000, 'gac-gs8-web')],
    public: basePublic({
      descripcion: 'SUV naftero de 7 asientos, motor 2.0 turbo de 251 CV y 400 Nm, con tracción integral.',
      combustible: 'Nafta',
      transmision: 'Automática 8 velocidades',
      categoria: 'SUV',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 60000 },
      especificaciones: {
        motor: '2.0 turbo naftero',
        potencia: '251 CV y 400 Nm',
        traccion: 'Integral AWD',
        capacidad_tanque: '65 L',
        peso: '2.000 kg',
      },
      caracteristicas: ['251 CV y 400 Nm', '7 asientos', 'Medidas de 4.980 × 1.950 × 1.780 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'gac-empow-2026',
    cobertura: 'integrada',
    correspondencia: 'EMPOW GE: US$ 33.000. 1.5 turbo de 177 CV y 270 Nm, 7WDCT y 4.700 × 1.850 × 1.432 mm.',
    fuentes: [empow],
    secciones: [
      seccion('motor', 'Motor', [
        hecho('Motor', '1.5 turbo naftero, 1.497 cm³, 177 CV y 270 Nm', 'gac-empow-web'),
        hecho('Tanque', '47 L', 'gac-empow-web'),
      ]),
      seccion('transmision', 'Transmisión', [hecho('Caja', '7WDCT de doble embrague', 'gac-empow-web')]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.700 × 1.850 × 1.432 mm', 'gac-empow-web'),
        hecho('Distancia entre ejes', '2.730 mm', 'gac-empow-web'),
        hecho('Plazas', '5', 'gac-empow-web'),
        hecho('Peso', '1.314 a 1.394 kg en orden de marcha', 'gac-empow-web'),
        hecho('Neumáticos', '225/45 R18', 'gac-empow-web'),
      ]),
      seccion('garantia', 'Garantía', [hecho('Vehículo', '5 años o 150.000 km', 'gac-empow-web')]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [lista('GE', 33000, 'gac-empow-web')],
    public: basePublic({
      descripcion: 'Sedán naftero 1.5 turbo de 177 CV y 270 Nm, con caja de doble embrague de 7 marchas.',
      combustible: 'Nafta',
      transmision: 'Doble embrague 7 velocidades',
      categoria: 'Sedán',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 33000 },
      especificaciones: {
        motor: '1.5 turbo naftero',
        potencia: '177 CV y 270 Nm',
        traccion: '',
        capacidad_tanque: '47 L',
        peso: '1.314 a 1.394 kg',
      },
      caracteristicas: ['177 CV y 270 Nm', 'Caja 7WDCT', 'Medidas de 4.700 × 1.850 × 1.432 mm'],
      anioNota: anio,
    }),
  }),
  ficha({
    id: 'gac-gs3-emzoom-2026',
    cobertura: 'integrada',
    correspondencia: 'GS3 EMZOOM: GB US$ 31.900, GL+ US$ 34.000 y R STYLE US$ 36.000. 1.5 turbo de 177 CV y 270 Nm.',
    fuentes: [emzoom],
    secciones: [
      seccion('versiones', 'Versiones', [
        hecho('GB', 'US$ 31.900. Largo de 4.410 mm', 'gac-gs3-emzoom-web'),
        hecho('GL+', 'US$ 34.000. Largo de 4.410 mm', 'gac-gs3-emzoom-web'),
        hecho('R STYLE', 'US$ 36.000. Largo de 4.446 mm', 'gac-gs3-emzoom-web'),
      ]),
      seccion('motor', 'Motor', [
        hecho('Motor', '1.5 turbo naftero, 1.497 cm³, 177 CV y 270 Nm', 'gac-gs3-emzoom-web'),
        hecho('Tanque', '47 L', 'gac-gs3-emzoom-web'),
      ]),
      seccion('transmision', 'Transmisión', [
        hecho('Caja', '7WDCT de doble embrague', 'gac-gs3-emzoom-web'),
        hecho('Tracción', 'FWD', 'gac-gs3-emzoom-web'),
      ]),
      seccion('dimensiones', 'Dimensiones', [
        hecho('Medidas', '4.410 × 1.850 × 1.600 mm en GB y GL+. R STYLE mide 4.446 × 1.850 × 1.600 mm', 'gac-gs3-emzoom-web'),
        hecho('Distancia entre ejes', '2.650 mm', 'gac-gs3-emzoom-web'),
        hecho('Plazas', '5', 'gac-gs3-emzoom-web'),
        hecho('Baúl', '341 a 1.271 L', 'gac-gs3-emzoom-web'),
        hecho('Peso', '1.370 a 1.415 kg en orden de marcha', 'gac-gs3-emzoom-web'),
      ]),
      seccion('garantia', 'Garantía', [hecho('Vehículo', '5 años o 150.000 km', 'gac-gs3-emzoom-web')]),
    ],
    conflictos: [],
    pendientes: [],
    precios: [
      lista('GB', 31900, 'gac-gs3-emzoom-web'),
      lista('GL+', 34000, 'gac-gs3-emzoom-web'),
      lista('R STYLE', 36000, 'gac-gs3-emzoom-web'),
    ],
    public: basePublic({
      descripcion: 'SUV naftero 1.5 turbo de 177 CV y 270 Nm, con caja de doble embrague de 7 marchas.',
      combustible: 'Nafta',
      transmision: 'Doble embrague 7 velocidades',
      categoria: 'SUV compacto',
      precio: '',
      precioOrden: { moneda: 'USD', monto: 31900 },
      especificaciones: {
        motor: '1.5 turbo naftero',
        potencia: '177 CV y 270 Nm',
        traccion: 'FWD',
        capacidad_tanque: '47 L',
        peso: '1.370 a 1.415 kg',
      },
      caracteristicas: ['177 CV y 270 Nm', 'Caja 7WDCT', 'Baúl de 341 a 1.271 L'],
      anioNota: anio,
    }),
  }),
];
