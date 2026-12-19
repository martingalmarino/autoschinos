/**
 * Conteo de patentamientos de marcas chinas a partir del CSV de la DNRPA.
 * Cada fila es una inscripción inicial: no se deduplican cotitulares.
 */

export const MARCAS_CHINAS = [
  'BYD',
  'CHERY',
  'BAIC',
  'HAVAL',
  'MG',
  'LYNK&CO',
  'FOTON',
  'JETOUR',
  'LEAPMOTOR',
  'DFSK',
  'JAC',
  'GREAT WALL',
  'CHANGAN',
  'GAC',
  'JMEV',
  'DFAC DONGFENG',
  'SHINERAY',
  'KAIYI',
  'ARCFOX',
  'DONGFENG',
  'MAXUS',
  'DEEPAL',
  'SOUEAST',
  'FORTHING',
  'KYC',
  'GEELY',
  'JMC',
  'SKYWELL',
  'LANDKING',
  'RELY',
  'KARRY',
  'BAW',
  'EXEED',
  'MAEXTRO',
  'FARIZON',
  'XIAOMI',
  'KAMA',
  'SHACMAN',
  'SANY',
  'CAMC',
  'XCMG',
  'SITRAK',
  'BEIBEN TRUCK',
  'HOWO',
  'LGMG',
  'LIANGONG',
  'SINOTRUK',
  'HONGYAN',
  'FAW',
  'NEXTAR',
  'C&C',
  'CLW',
  'DONG FENG',
  'KING LONG',
  'YUTONG',
  'YAXING',
  'ZHONG TONG',
  'HUALU',
  'SHIYUN',
  'RUIYUN',
  'HUABANG',
  'XIAN HYZER',
  'JULIN',
  'DRAGON',
  'NUCTECH',
  'ZHONGYU YUNCHI',
  'DONG SHENG',
] as const;

const MARCAS_CHINAS_SET = new Set<string>(MARCAS_CHINAS);

const TIPOS_AUTO_EXACTOS = new Set([
  'TODO TERRENO',
  'FAMILIAR',
  'COUPE',
  'CONVERTIBLE',
  'DESCAPOTABLE',
  'PHAETON',
  'MICROCOUPE',
]);

/** Variantes de coupé de pasajeros: COUPE ROADSTER, COUPE CONVERTIBLE, COUPE SPORT, etc. */
function esCoupeDePasajeros(tipo: string): boolean {
  return tipo === 'COUPE' || tipo.startsWith('COUPE ') || tipo === 'MICROCOUPE';
}

const NOMBRE_MARCA: Record<string, string> = {
  BYD: 'BYD',
  CHERY: 'Chery',
  BAIC: 'BAIC',
  HAVAL: 'Haval',
  MG: 'MG',
  'LYNK&CO': 'Lynk & Co',
  FOTON: 'Foton',
  JETOUR: 'Jetour',
  LEAPMOTOR: 'Leapmotor',
  DFSK: 'DFSK',
  JAC: 'JAC',
  'GREAT WALL': 'Great Wall',
  CHANGAN: 'Changan',
  GAC: 'GAC',
  JMEV: 'JMEV',
  'DFAC DONGFENG': 'DFAC Dongfeng',
  SHINERAY: 'Shineray',
  KAIYI: 'Kaiyi',
  ARCFOX: 'Arcfox',
  DONGFENG: 'Dongfeng',
  MAXUS: 'Maxus',
  DEEPAL: 'Deepal',
  SOUEAST: 'Soueast',
  FORTHING: 'Forthing',
  KYC: 'KYC',
  GEELY: 'Geely',
  JMC: 'JMC',
  SKYWELL: 'Skywell',
  LANDKING: 'Landking',
  RELY: 'Rely',
  KARRY: 'Karry',
  BAW: 'BAW',
  EXEED: 'Exeed',
  MAEXTRO: 'Maextro',
  FARIZON: 'Farizon',
  XIAOMI: 'Xiaomi',
  FAW: 'FAW',
  'KING LONG': 'King Long',
  YUTONG: 'Yutong',
  'DONG FENG': 'Dong Feng',
};

interface ReglaModelo {
  marca: string;
  patron: RegExp;
  clave: string;
  nombre: string;
}

const REGLAS_MODELO: ReglaModelo[] = [
  { marca: 'CHERY', patron: /^TIGGO 7 PRO\b/, clave: 'TIGGO 7 PRO', nombre: 'Chery Tiggo 7 Pro' },
  { marca: 'CHERY', patron: /^TIGGO 4 HYBRID\b/, clave: 'TIGGO 4 HYBRID', nombre: 'Chery Tiggo 4 Hybrid' },
  { marca: 'CHERY', patron: /^TIGGO 4 PRO\b/, clave: 'TIGGO 4 PRO', nombre: 'Chery Tiggo 4 Pro' },
  { marca: 'CHERY', patron: /^TIGGO 4\b/, clave: 'TIGGO 4', nombre: 'Chery Tiggo 4' },
  { marca: 'CHERY', patron: /^TIGGO 8 PRO\b/, clave: 'TIGGO 8 PRO', nombre: 'Chery Tiggo 8 Pro' },
  { marca: 'CHERY', patron: /^TIGGO 8\b/, clave: 'TIGGO 8', nombre: 'Chery Tiggo 8' },
  { marca: 'CHERY', patron: /^TIGGO 2 PRO/, clave: 'TIGGO 2 PRO', nombre: 'Chery Tiggo 2 Pro' },
  { marca: 'CHERY', patron: /^TIGGO 2\b/, clave: 'TIGGO 2', nombre: 'Chery Tiggo 2' },
  { marca: 'CHERY', patron: /^ARRIZO 8\b/, clave: 'ARRIZO 8', nombre: 'Chery Arrizo 8' },
  { marca: 'CHERY', patron: /^HIMLA\b/, clave: 'HIMLA', nombre: 'Chery Himla' },
  { marca: 'CHERY', patron: /^TIGGO 7\b/, clave: 'TIGGO 7', nombre: 'Chery Tiggo 7' },
  { marca: 'BYD', patron: /^ATTO 2\b/, clave: 'ATTO 2', nombre: 'BYD Atto 2' },
  { marca: 'BYD', patron: /^DOLPHIN MINI\b/, clave: 'DOLPHIN MINI', nombre: 'BYD Dolphin Mini' },
  { marca: 'BYD', patron: /^SONG PRO\b/, clave: 'SONG PRO', nombre: 'BYD Song Pro' },
  { marca: 'BYD', patron: /^YUAN PRO\b/, clave: 'YUAN PRO', nombre: 'BYD Yuan Pro' },
  { marca: 'BYD', patron: /^SEAL U\b/, clave: 'SEAL U', nombre: 'BYD Seal U' },
  { marca: 'BYD', patron: /^SEAL 5\b/, clave: 'SEAL 5', nombre: 'BYD Seal 5' },
  { marca: 'BYD', patron: /^SHARK\b/, clave: 'SHARK', nombre: 'BYD Shark' },
  { marca: 'BYD', patron: /^TI 7\b/, clave: 'TI 7', nombre: 'BYD Ti 7' },
  { marca: 'BAIC', patron: /^BJ30/, clave: 'BJ30', nombre: 'BAIC BJ30' },
  { marca: 'BAIC', patron: /^X55/, clave: 'X55', nombre: 'BAIC X55' },
  { marca: 'BAIC', patron: /^BJ40/, clave: 'BJ40', nombre: 'BAIC BJ40' },
  { marca: 'BAIC', patron: /^BJ60\b/, clave: 'BJ60', nombre: 'BAIC BJ60' },
  { marca: 'BAIC', patron: /^EU5\b/, clave: 'EU5', nombre: 'BAIC EU5' },
  { marca: 'BAIC', patron: /^U5 PLUS\b/, clave: 'U5 PLUS', nombre: 'BAIC U5 Plus' },
  { marca: 'BAIC', patron: /^X35\b/, clave: 'X35', nombre: 'BAIC X35' },
  { marca: 'HAVAL', patron: /^H7\b/, clave: 'H7', nombre: 'Haval H7' },
  { marca: 'HAVAL', patron: /^H6\b/, clave: 'H6', nombre: 'Haval H6' },
  { marca: 'HAVAL', patron: /^JOLION\b/, clave: 'JOLION', nombre: 'Haval Jolion' },
  { marca: 'MG', patron: /^ZS\b/, clave: 'ZS', nombre: 'MG ZS' },
  { marca: 'MG', patron: /^MG3\b/, clave: 'MG3', nombre: 'MG 3' },
  { marca: 'MG', patron: /^HS\b/, clave: 'HS', nombre: 'MG HS' },
  { marca: 'LYNK&CO', patron: /^06\b/, clave: '06', nombre: 'Lynk & Co 06' },
  { marca: 'LYNK&CO', patron: /^01\b/, clave: '01', nombre: 'Lynk & Co 01' },
  { marca: 'LYNK&CO', patron: /^08\b/, clave: '08', nombre: 'Lynk & Co 08' },
  { marca: 'LYNK&CO', patron: /^900\b/, clave: '900', nombre: 'Lynk & Co 900' },
  { marca: 'LEAPMOTOR', patron: /^B10\b/, clave: 'B10', nombre: 'Leapmotor B10' },
  { marca: 'LEAPMOTOR', patron: /^C10\b/, clave: 'C10', nombre: 'Leapmotor C10' },
  { marca: 'JETOUR', patron: /^T1\b/, clave: 'T1', nombre: 'Jetour T1' },
  { marca: 'JETOUR', patron: /^T2\b/, clave: 'T2', nombre: 'Jetour T2' },
  { marca: 'JETOUR', patron: /^X50\b/, clave: 'X50', nombre: 'Jetour X50' },
  { marca: 'JETOUR', patron: /^DASHING\b/, clave: 'DASHING', nombre: 'Jetour Dashing' },
  { marca: 'JETOUR', patron: /^X70 PLUS\b/, clave: 'X70 PLUS', nombre: 'Jetour X70 Plus' },
  { marca: 'JETOUR', patron: /^X70 FL\b/, clave: 'X70 FL', nombre: 'Jetour X70 FL' },
  { marca: 'JETOUR', patron: /^X70\b/, clave: 'X70', nombre: 'Jetour X70' },
  { marca: 'GREAT WALL', patron: /^ORA 5\b/, clave: 'ORA 5', nombre: 'Ora 5' },
  { marca: 'GREAT WALL', patron: /^ORA 03/, clave: 'ORA 03', nombre: 'Ora 03' },
  { marca: 'GREAT WALL', patron: /^TANK 300\b/, clave: 'TANK 300', nombre: 'Tank 300' },
  { marca: 'GREAT WALL', patron: /^POER ELITE\b/, clave: 'POER ELITE', nombre: 'Great Wall Poer Elite' },
  { marca: 'GREAT WALL', patron: /^POER\b/, clave: 'POER', nombre: 'Great Wall Poer' },
  { marca: 'GREAT WALL', patron: /^WINGLE 7\b/, clave: 'WINGLE 7', nombre: 'Great Wall Wingle 7' },
  { marca: 'CHANGAN', patron: /^CS55 PLUS\b/, clave: 'CS55 PLUS', nombre: 'Changan CS55 Plus' },
  { marca: 'CHANGAN', patron: /^EADO PLUS\b/, clave: 'EADO PLUS', nombre: 'Changan Eado Plus' },
  { marca: 'CHANGAN', patron: /DEEPAL S05/, clave: 'DEEPAL S05', nombre: 'Deepal S05' },
  { marca: 'DEEPAL', patron: /S05/, clave: 'S05', nombre: 'Deepal S05' },
  { marca: 'FOTON', patron: /^TUNLAND V9\b/, clave: 'TUNLAND V9', nombre: 'Foton Tunland V9' },
  { marca: 'FOTON', patron: /^TUNLAND G7\b/, clave: 'TUNLAND G7', nombre: 'Foton Tunland G7' },
  { marca: 'FOTON', patron: /^TUNLAND V7\b/, clave: 'TUNLAND V7', nombre: 'Foton Tunland V7' },
  { marca: 'FOTON', patron: /^TM1\b/, clave: 'TM1', nombre: 'Foton TM1' },
  { marca: 'FOTON', patron: /^TM2\b/, clave: 'TM2', nombre: 'Foton TM2' },
  { marca: 'FOTON', patron: /^WONDER\b/, clave: 'WONDER', nombre: 'Foton Wonder' },
  { marca: 'DFSK', patron: /^GLORY 500\b/, clave: 'GLORY 500', nombre: 'DFSK Glory 500' },
  { marca: 'DFSK', patron: /^C31\b/, clave: 'C31', nombre: 'DFSK C31' },
  { marca: 'DFSK', patron: /^C35\b/, clave: 'C35', nombre: 'DFSK C35' },
  { marca: 'JAC', patron: /^JAC S2\b|^S2\b/, clave: 'S2', nombre: 'JAC S2' },
  { marca: 'JAC', patron: /^JS6 PHEV\b/, clave: 'JS6 PHEV', nombre: 'JAC JS6 PHEV' },
  { marca: 'JAC', patron: /^JS6\b/, clave: 'JS6', nombre: 'JAC JS6' },
  { marca: 'SOUEAST', patron: /S06/, clave: 'S06', nombre: 'Soueast S06' },
  { marca: 'GEELY', patron: /^EX5\b/, clave: 'EX5', nombre: 'Geely EX5' },
  { marca: 'GEELY', patron: /^ICON\b/, clave: 'ICON', nombre: 'Geely Icon' },
  { marca: 'KAIYI', patron: /^KYX7/, clave: 'X7', nombre: 'Kaiyi X7' },
  { marca: 'KAIYI', patron: /^KYX3PRO/, clave: 'X3 PRO', nombre: 'Kaiyi X3 Pro' },
  { marca: 'KAIYI', patron: /^KYX3/, clave: 'X3', nombre: 'Kaiyi X3' },
  { marca: 'DONGFENG', patron: /^MAGE\b/, clave: 'MAGE', nombre: 'Dongfeng Mage' },
  { marca: 'DONGFENG', patron: /^HUGE\b/, clave: 'HUGE', nombre: 'Dongfeng Huge' },
  { marca: 'DONGFENG', patron: /^BOX\b/, clave: 'BOX', nombre: 'Dongfeng Box' },
  { marca: 'DFAC DONGFENG', patron: /CAPTAIN D\b/, clave: 'CAPTAIN D', nombre: 'Dongfeng Captain D' },
  { marca: 'DFAC DONGFENG', patron: /CAPTAIN W 412/, clave: 'CAPTAIN W 412', nombre: 'Dongfeng Captain W 412' },
  { marca: 'DFAC DONGFENG', patron: /CAPTAIN W 310/, clave: 'CAPTAIN W 310', nombre: 'Dongfeng Captain W 310' },
];

export interface FilaDnrpa {
  registro_seccional_provincia: string;
  automotor_tipo_descripcion: string;
  automotor_marca_descripcion: string;
  automotor_modelo_descripcion: string;
}

export interface ConteoNombre {
  clave: string;
  nombre: string;
  marca: string;
  unidades: number;
}

export interface ConteoMes {
  mes: string;
  chinos: number;
  denominador: number;
  autos: number;
  comercialesLivianos: number;
  marcas: ConteoNombre[];
  modelos: ConteoNombre[];
  provincias: { nombre: string; unidades: number }[];
}

export function normalizarMarca(valor: string): string {
  return valor.trim().toUpperCase();
}

export function esMarcaChina(valor: string): boolean {
  return MARCAS_CHINAS_SET.has(normalizarMarca(valor));
}

export function esAuto(tipo: string): boolean {
  const t = tipo.trim().toUpperCase();
  return t.startsWith('SEDAN') || t.startsWith('RURAL') || TIPOS_AUTO_EXACTOS.has(t) || esCoupeDePasajeros(t);
}

export function esComercialLiviano(tipo: string): boolean {
  const t = tipo.trim().toUpperCase();
  return t.startsWith('PICK-UP') || t.startsWith('FURGON') || t === 'UTILITARIO';
}

export function enAlcance(tipo: string): boolean {
  return esAuto(tipo) || esComercialLiviano(tipo);
}

export function nombreMarca(grafia: string): string {
  const clave = normalizarMarca(grafia);
  return NOMBRE_MARCA[clave] ?? titulo(clave);
}

export function agruparModelo(marca: string, modelo: string): { clave: string; nombre: string } {
  const marcaClave = normalizarMarca(marca);
  const modeloClave = modelo.trim().toUpperCase().replace(/\s+/g, ' ');
  for (const regla of REGLAS_MODELO) {
    if (regla.marca !== marcaClave) continue;
    if (regla.patron.test(modeloClave)) {
      return { clave: `${marcaClave}|${regla.clave}`, nombre: regla.nombre };
    }
  }
  const nombre = `${nombreMarca(marcaClave)} ${titulo(modeloClave)}`.replace(/\s+/g, ' ').trim();
  return { clave: `${marcaClave}|${modeloClave}`, nombre };
}

export function contarMes(mes: string, filas: FilaDnrpa[]): ConteoMes {
  const marcas = new Map<string, ConteoNombre>();
  const modelos = new Map<string, ConteoNombre>();
  const provincias = new Map<string, number>();
  let chinos = 0;
  let denominador = 0;
  let autos = 0;
  let comercialesLivianos = 0;

  for (const fila of filas) {
    if (!enAlcance(fila.automotor_tipo_descripcion)) continue;
    denominador += 1;
    if (!esMarcaChina(fila.automotor_marca_descripcion)) continue;

    chinos += 1;
    if (esAuto(fila.automotor_tipo_descripcion)) autos += 1;
    if (esComercialLiviano(fila.automotor_tipo_descripcion)) comercialesLivianos += 1;

    const marcaClave = normalizarMarca(fila.automotor_marca_descripcion);
    const marca = marcas.get(marcaClave) ?? {
      clave: marcaClave,
      nombre: nombreMarca(marcaClave),
      marca: marcaClave,
      unidades: 0,
    };
    marca.unidades += 1;
    marcas.set(marcaClave, marca);

    const grupo = agruparModelo(marcaClave, fila.automotor_modelo_descripcion);
    const modelo = modelos.get(grupo.clave) ?? {
      clave: grupo.clave,
      nombre: grupo.nombre,
      marca: marcaClave,
      unidades: 0,
    };
    modelo.unidades += 1;
    modelos.set(grupo.clave, modelo);

    const provincia = fila.registro_seccional_provincia.trim() || 'Sin especificar';
    provincias.set(provincia, (provincias.get(provincia) ?? 0) + 1);
  }

  return {
    mes,
    chinos,
    denominador,
    autos,
    comercialesLivianos,
    marcas: ordenar(marcas),
    modelos: ordenar(modelos),
    provincias: [...provincias.entries()]
      .map(([nombre, unidades]) => ({ nombre, unidades }))
      .sort((a, b) => b.unidades - a.unidades || a.nombre.localeCompare(b.nombre, 'es')),
  };
}

export function acumular(meses: ConteoMes[]): {
  chinos: number;
  denominador: number;
  marcas: ConteoNombre[];
  modelos: ConteoNombre[];
} {
  const marcas = new Map<string, ConteoNombre>();
  const modelos = new Map<string, ConteoNombre>();
  let chinos = 0;
  let denominador = 0;
  for (const mes of meses) {
    chinos += mes.chinos;
    denominador += mes.denominador;
    sumar(marcas, mes.marcas);
    sumar(modelos, mes.modelos);
  }
  return { chinos, denominador, marcas: ordenar(marcas), modelos: ordenar(modelos) };
}

export function participacion(parte: number, total: number): number {
  if (!total) return 0;
  return Math.round((parte / total) * 1000) / 10;
}

export function parseCsv(texto: string): FilaDnrpa[] {
  const limpio = texto.replace(/^\uFEFF/, '');
  const filas = parseCsvRows(limpio);
  if (!filas.length) return [];
  const header = filas[0].map((celda) => celda.trim());
  const idx = {
    provincia: header.indexOf('registro_seccional_provincia'),
    tipo: header.indexOf('automotor_tipo_descripcion'),
    marca: header.indexOf('automotor_marca_descripcion'),
    modelo: header.indexOf('automotor_modelo_descripcion'),
  };
  if (Object.values(idx).some((value) => value < 0)) {
    throw new Error('El CSV de la DNRPA no tiene las columnas esperadas.');
  }
  return filas.slice(1).filter((fila) => fila.some((celda) => celda.trim())).map((fila) => ({
    registro_seccional_provincia: fila[idx.provincia] ?? '',
    automotor_tipo_descripcion: fila[idx.tipo] ?? '',
    automotor_marca_descripcion: fila[idx.marca] ?? '',
    automotor_modelo_descripcion: fila[idx.modelo] ?? '',
  }));
}

function parseCsvRows(texto: string): string[][] {
  const filas: string[][] = [];
  let fila: string[] = [];
  let celda = '';
  let quoted = false;
  for (let i = 0; i < texto.length; i += 1) {
    const char = texto[i];
    if (quoted) {
      if (char === '"') {
        if (texto[i + 1] === '"') {
          celda += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        celda += char;
      }
      continue;
    }
    if (char === '"') {
      quoted = true;
      continue;
    }
    if (char === ',') {
      fila.push(celda);
      celda = '';
      continue;
    }
    if (char === '\n') {
      fila.push(celda);
      filas.push(fila);
      fila = [];
      celda = '';
      continue;
    }
    if (char === '\r') continue;
    celda += char;
  }
  if (celda || fila.length) {
    fila.push(celda);
    filas.push(fila);
  }
  return filas;
}

function ordenar(mapa: Map<string, ConteoNombre>): ConteoNombre[] {
  return [...mapa.values()].sort(
    (a, b) => b.unidades - a.unidades || a.nombre.localeCompare(b.nombre, 'es')
  );
}

function sumar(destino: Map<string, ConteoNombre>, items: ConteoNombre[]) {
  for (const item of items) {
    const actual = destino.get(item.clave);
    if (actual) actual.unidades += item.unidades;
    else destino.set(item.clave, { ...item });
  }
}

function titulo(valor: string): string {
  return valor
    .toLowerCase()
    .split(' ')
    .filter(Boolean)
    .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1))
    .join(' ');
}
