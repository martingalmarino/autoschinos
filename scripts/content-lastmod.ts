/**
 * Regenera src/data/content-lastmod.json con la fecha del último commit de cada fuente.
 * Un archivo con cambios sin commit usa la hora actual, para que el sitemap no
 * vuelva a poner la fecha del build en todas las URLs.
 *
 * El sitemap ya no usa este archivo para fichas, marcas ni el blog: esas fechas
 * salen de los datos. Acá queda el respaldo de las páginas estáticas y de las
 * fichas que no traen una fecha de precio. Hay que correrlo en un clon completo.
 * En el build de Vercel el clon es superficial y `git log` fecharía todo con
 * el commit del deploy, así que el build no lo ejecuta.
 *
 *   npm run lastmod
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { brandPath, getAllModels, getPublishedBrandNames, modelPath } from '../src/lib/models';

const root = process.cwd();

function gitDate(file: string): string | null {
  const full = path.join(root, file);
  if (!fs.existsSync(full)) return null;
  const dirty = execSync(`git status --porcelain -- ${JSON.stringify(file)}`, {
    cwd: root,
    encoding: 'utf8',
  }).trim();
  if (dirty) return new Date().toISOString();
  const committed = execSync(`git log -1 --format=%cI -- ${JSON.stringify(file)}`, {
    cwd: root,
    encoding: 'utf8',
  }).trim();
  return committed || null;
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

const staticRoutes: Record<string, string[]> = {
  '/': ['src/app/page.tsx', 'src/components/Hero.tsx', 'src/app/layout.tsx'],
  '/catalogo': ['src/app/catalogo/page.tsx', 'src/components/CatalogResults.tsx'],
  '/marcas': ['src/app/marcas/page.tsx'],
  '/blog': ['src/app/blog/page.tsx', 'src/components/blog-proposal/ProposalIndex.tsx'],
  '/calculadora-ahorro': ['src/app/calculadora-ahorro/page.tsx'],
  '/acerca-de': ['src/app/acerca-de/page.tsx'],
  '/contacto': ['src/app/contacto/page.tsx'],
  '/terminos-condiciones': ['src/app/terminos-condiciones/page.tsx'],
  '/politica-privacidad': ['src/app/politica-privacidad/page.tsx'],
  '/politica-cookies': ['src/app/politica-cookies/page.tsx'],
  '/aviso-legal': ['src/app/aviso-legal/page.tsx'],
};

for (const [route, files] of Object.entries(staticRoutes)) {
  const date = latest(files);
  if (date) routes[route] = date;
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
