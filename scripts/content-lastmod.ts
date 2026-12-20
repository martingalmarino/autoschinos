/**
 * Regenera src/data/content-lastmod.json.
 *
 * Fichas: `git log -1 --no-merges --format=%cI` del archivo de datos de esa ficha.
 * Páginas estáticas: el último commit que cambia el contenido de los archivos
 * propios de la ruta (`src/lib/page-sources.ts`). No entran layout, componentes
 * compartidos, CSS, lib, configuración ni merges. Un commit que solo toca
 * imports, metadata u clases del page tampoco.
 * /blog no se guarda acá: el sitemap usa la nota publicada más reciente.
 *
 * No usa la fecha de modificación del archivo, la hora del build ni el reloj.
 * Hay que correrlo en un clon completo. En el build de Vercel el clon es
 * superficial y `git log` fecharía todo con el commit del deploy, así que
 * el build no lo ejecuta.
 *
 *   npm run lastmod
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { LANDING_JSON_FILES, LANDING_PATHS, landingLastmodIso } from '../src/lib/landings';
import { brandPath, getAllModels, getPublishedBrandNames, modelPath } from '../src/lib/models';
import { STATIC_PAGE_SOURCES } from '../src/lib/page-sources';
import { contentCommitIso, cordobaCommitIso } from './content-commit';

const root = process.cwd();

const commitDates = new Map<string, string>();

function gitDate(file: string): string | null {
  const cached = commitDates.get(file);
  if (cached) return cached;
  const full = path.join(root, file);
  if (!fs.existsSync(full)) return null;
  const committed = execSync(`git log -1 --no-merges --format=%cI -- ${JSON.stringify(file)}`, {
    cwd: root,
    encoding: 'utf8',
  }).trim();
  if (!committed) {
    throw new Error(`content-lastmod: ${file} no tiene un commit. No se inventa la hora.`);
  }
  let normalized: string;
  try {
    normalized = cordobaCommitIso(committed);
  } catch {
    throw new Error(`content-lastmod: ${file} no tiene una fecha de commit completa (${committed}).`);
  }
  commitDates.set(file, normalized);
  return normalized;
}

function latest(files: string[]): string | null {
  const dates = files.map(gitDate).filter((date): date is string => Boolean(date));
  if (dates.length === 0) return null;
  return dates.sort().at(-1) ?? null;
}

const technicalDir = path.join(root, 'src/data/technical');
const technicalFiles = fs
  .readdirSync(technicalDir)
  .filter((name) => name.endsWith('.ts') && name !== 'helpers.ts' && name !== 'index.ts')
  .map((name) => path.join('src/data/technical', name));

const technicalText = new Map(
  technicalFiles.map((file) => [file, fs.readFileSync(path.join(root, file), 'utf8')])
);

function fileForModel(id: string): string {
  for (const [file, text] of technicalText) {
    if (text.includes(`'${id}'`) || text.includes(`"${id}"`)) return file;
  }
  return 'src/data/models.json';
}

const routes: Record<string, string> = {};

const landingRoutes = new Set<string>(LANDING_PATHS);

for (const [route, files] of Object.entries(STATIC_PAGE_SOURCES)) {
  if (landingRoutes.has(route)) {
    const jsonFile = LANDING_JSON_FILES[route as (typeof LANDING_PATHS)[number]];
    if (!files.includes(jsonFile)) {
      throw new Error(`content-lastmod: ${route} no lista ${jsonFile}`);
    }
    routes[route] = landingLastmodIso(route as (typeof LANDING_PATHS)[number]);
    continue;
  }
  routes[route] = contentCommitIso(files);
}

const models = getAllModels();
for (const brand of getPublishedBrandNames()) {
  const ofBrand = models.filter((model) => model.brand === brand);
  const date = latest(ofBrand.map((model) => fileForModel(model.id)));
  if (date) routes[brandPath(brand)] = date;
}
for (const model of models) {
  const date = gitDate(fileForModel(model.id));
  if (date) routes[modelPath(model)] = date;
}

const out = {
  source: 'git',
  routes,
};
fs.writeFileSync(
  path.join(root, 'src/data/content-lastmod.json'),
  `${JSON.stringify(out, null, 2)}\n`
);
console.log(`content-lastmod: ${Object.keys(routes).length} rutas`);
