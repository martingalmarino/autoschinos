/**
 * Descarga los CSV mensuales de la DNRPA y genera src/data/patentamientos-chinos.json.
 * La página no consulta el CSV en runtime.
 *
 *   npx tsx scripts/patentamientos-dnrpa.ts
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  acumular,
  contarMes,
  parseCsv,
  participacion,
  type ConteoMes,
} from '../src/lib/patentamientos-conteo';
import { enlaceMarca, enlaceModelo } from '../src/lib/patentamientos-enlaces';

const DATASET_ID = 'inscripciones-iniciales-de-autos';
const CKAN = `https://datos.jus.gob.ar/api/3/action/package_show?id=${DATASET_ID}`;
const OUT = path.join(process.cwd(), 'src/data/patentamientos-chinos.json');

interface CkanResource {
  name?: string;
  url?: string;
  format?: string;
  last_modified?: string;
}

interface CkanPackage {
  success: boolean;
  result: {
    name: string;
    license_title?: string;
    resources: CkanResource[];
  };
}

async function main() {
  const consulta = ahoraCordoba();
  const pack = (await fetchJson(CKAN)) as CkanPackage;
  if (!pack.success) throw new Error('CKAN no devolvió el dataset de inscripciones iniciales.');

  const year = latestYear(pack.result.resources);
  const zip = pack.result.resources.find(
    (item) => (item.format || '').toUpperCase() === 'ZIP' && (item.name || '').includes(String(year))
  );
  if (!zip?.url) throw new Error(`No está el ZIP anual ${year} en datos.jus.gob.ar.`);

  const monthly = pack.result.resources.filter((item) => {
    const url = item.url || '';
    return (item.format || '').toUpperCase() === 'CSV' && /dnrpa-inscripciones-iniciales-autos-\d{6}\.csv/.test(url);
  });

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dnrpa-'));
  const zipPath = path.join(tmp, `autos-${year}.zip`);
  await download(zip.url, zipPath);
  execFileSync('unzip', ['-o', zipPath, '-d', tmp], { stdio: 'ignore' });

  const csvByMonth = new Map<string, string>();
  for (const file of fs.readdirSync(tmp)) {
    const match = file.match(/dnrpa-inscripciones-iniciales-autos-(\d{6})\.csv$/);
    if (match) csvByMonth.set(match[1], path.join(tmp, file));
  }

  let publicacion = zip.last_modified || '';
  for (const resource of monthly) {
    const match = (resource.url || '').match(/(\d{6})\.csv$/);
    if (!match || !resource.url) continue;
    const dest = path.join(tmp, `live-${match[1]}.csv`);
    await download(resource.url, dest);
    csvByMonth.set(match[1], dest);
    if ((resource.last_modified || '') > publicacion) publicacion = resource.last_modified || publicacion;
  }

  const months = [...csvByMonth.keys()].sort();
  if (!months.length) throw new Error('El ZIP de la DNRPA no trajo CSV mensuales.');

  const conteos: ConteoMes[] = [];
  for (const stamp of months) {
    const file = csvByMonth.get(stamp);
    if (!file) continue;
    const filas = parseCsv(fs.readFileSync(file, 'utf8'));
    conteos.push(contarMes(mesIso(stamp), filas));
  }

  const ultimo = conteos[conteos.length - 1];
  const acumulado = acumular(conteos);
  const publicacionCordoba = ckanACordoba(publicacion || consulta);

  const vivos = await enlacesVivos();

  const json = {
    version: 1,
    fuente: {
      nombre: 'DNRPA. Inscripciones iniciales de autos',
      dataset: 'https://datos.jus.gob.ar/dataset/inscripciones-iniciales-de-autos',
      licencia: 'CC BY 4.0',
      publicacionDataset: publicacionCordoba,
      consulta,
    },
    ultimoMes: ultimo.mes,
    meses: conteos.map((mes) => ({
      mes: mes.mes,
      chinos: mes.chinos,
      denominador: mes.denominador,
      participacion: participacion(mes.chinos, mes.denominador),
      autos: mes.autos,
      comercialesLivianos: mes.comercialesLivianos,
    })),
    ultimo: {
      mes: ultimo.mes,
      chinos: ultimo.chinos,
      denominador: ultimo.denominador,
      participacion: participacion(ultimo.chinos, ultimo.denominador),
      autos: ultimo.autos,
      comercialesLivianos: ultimo.comercialesLivianos,
      marcas: publico(ultimo.marcas, ultimo.chinos, 'marca', vivos),
      modelos: publico(ultimo.modelos, ultimo.chinos, 'modelo', vivos),
      provincias: ultimo.provincias.map((item) => ({
        nombre: item.nombre,
        unidades: item.unidades,
        participacion: participacion(item.unidades, ultimo.chinos),
      })),
    },
    acumulado: {
      desde: conteos[0].mes,
      hasta: ultimo.mes,
      chinos: acumulado.chinos,
      denominador: acumulado.denominador,
      participacion: participacion(acumulado.chinos, acumulado.denominador),
      marcas: publico(acumulado.marcas, acumulado.chinos, 'marca', vivos),
      modelos: publico(acumulado.modelos, acumulado.chinos, 'modelo', vivos),
    },
  };

  fs.writeFileSync(OUT, `${JSON.stringify(json, null, 2)}\n`);
  console.log(
    `patentamientos: ${ultimo.mes} ${ultimo.chinos}/${ultimo.denominador} · acumulado ${acumulado.chinos}/${acumulado.denominador}`
  );
}

function publico(
  items: { clave: string; nombre: string; marca: string; unidades: number }[],
  total: number,
  tipo: 'marca' | 'modelo',
  vivos: Set<string>
) {
  return items.map((item) => {
    const candidato = tipo === 'marca' ? enlaceMarca(item.clave) : enlaceModelo(item.clave);
    const href = candidato && vivos.has(candidato) ? candidato : undefined;
    return {
      clave: item.clave,
      nombre: item.nombre,
      marca: item.marca,
      unidades: item.unidades,
      participacion: participacion(item.unidades, total),
      ...(href ? { href } : {}),
    };
  });
}

async function enlacesVivos(): Promise<Set<string>> {
  const hrefs = new Set<string>();
  for (const clave of [
    'BYD','CHERY','BAIC','HAVAL','MG','LYNK&CO','JETOUR','LEAPMOTOR','FOTON','DFSK','JAC','GREAT WALL','CHANGAN','KAIYI','DONGFENG','DFAC DONGFENG','SOUEAST','KYC','GEELY',
  ]) {
    const href = enlaceMarca(clave);
    if (href) hrefs.add(href);
  }
  for (const clave of [
    'CHERY|TIGGO 7 PRO','BYD|DOLPHIN MINI','BYD|ATTO 2','BYD|SONG PRO','BAIC|BJ30','LYNK&CO|06','HAVAL|H7','BYD|YUAN PRO','CHERY|TIGGO 4 HYBRID','MG|ZS','LEAPMOTOR|B10','MG|MG3','HAVAL|H6','JETOUR|T1','BYD|TI 7','HAVAL|JOLION','BYD|SEAL U','GREAT WALL|ORA 5','GREAT WALL|TANK 300','CHANGAN|CS55 PLUS','LEAPMOTOR|C10','BYD|SHARK','JETOUR|X50','JETOUR|DASHING','DFSK|GLORY 500','JAC|S2','JAC|JS6 PHEV','GREAT WALL|POER ELITE','CHERY|TIGGO 8 PRO',
  ]) {
    const href = enlaceModelo(clave);
    if (href) hrefs.add(href);
  }
  const vivos = new Set<string>();
  for (const href of hrefs) {
    const response = await fetch(`https://www.autoschinos.ar${href}`, { method: 'GET', redirect: 'manual' });
    if (response.status === 200) vivos.add(href);
    else console.warn(`sin enlace: ${href} respondió ${response.status}`);
  }
  return vivos;
}

function latestYear(resources: CkanResource[]): number {
  const years = resources
    .map((item) => Number((item.name || '').match(/20\d{2}/)?.[0] || 0))
    .filter(Boolean);
  if (!years.length) throw new Error('No hay un año publicado en el dataset.');
  return Math.max(...years);
}

function mesIso(stamp: string): string {
  return `${stamp.slice(0, 4)}-${stamp.slice(4, 6)}`;
}

async function fetchJson(url: string): Promise<unknown> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`No se pudo leer ${url}: ${response.status}`);
  return response.json();
}

async function download(url: string, dest: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`No se pudo descargar ${url}: ${response.status}`);
  fs.writeFileSync(dest, Buffer.from(await response.arrayBuffer()));
}

function ahoraCordoba(): string {
  return formatCordoba(new Date());
}

function ckanACordoba(value: string): string {
  const iso = /Z$|[+-]\d{2}:\d{2}$/.test(value) ? value : `${value}Z`;
  return formatCordoba(new Date(iso));
}

/** Instantánea en America/Argentina/Cordoba, sin toISOString. */
function formatCordoba(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Argentina/Cordoba',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}:${get('second')}-03:00`;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
