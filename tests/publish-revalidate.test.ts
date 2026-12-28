import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'src/app');
const SRC = path.join(ROOT, 'src');

const ROUTE_FILE = /^(page|layout|route|sitemap|robots)\.(tsx|ts)$/;
const PUBLISH_READ =
  /\b(getPosts|getPostBySlug|isPostLive|hasPendingPosts|blogNow|latestMonthlyPricesPost|notesForModel|postsAboutModel|landingView|landingMetadata|loadIndex|loadTagIndex|llmsTxt|llmsFullTxt|homeTeaserPosts|syncPublishClock|proposalIndexMetadata|proposalTagMetadata|proposalPostMetadata)\b/;
const REVALIDATE = /export const revalidate\s*=\s*(\d+)/;
const FORCE_DYNAMIC = /export const dynamic\s*=\s*['"]force-dynamic['"]/;
const REQUEST_DYNAMIC = /\b(syncPublishClock|connection\s*\(|searchParams|cookies\s*\(|headers\s*\(|draftMode\s*\()/;

function walk(dir: string, files: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function routeFiles(): string[] {
  return walk(APP).filter((file) => ROUTE_FILE.test(path.basename(file)));
}

function resolveImport(fromFile: string, spec: string): string | null {
  let base: string;
  if (spec.startsWith('@/')) base = path.join(SRC, spec.slice(2));
  else if (spec.startsWith('.')) base = path.resolve(path.dirname(fromFile), spec);
  else return null;

  const candidates = [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    path.join(base, 'index.ts'),
    path.join(base, 'index.tsx'),
  ];
  return candidates.find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile()) ?? null;
}

function importedFiles(file: string): string[] {
  const source = fs.readFileSync(file, 'utf8');
  const specs = [...source.matchAll(/from\s+['"]([^'"]+)['"]/g)].map((match) => match[1] ?? '');
  return specs
    .map((spec) => resolveImport(file, spec))
    .filter((resolved): resolved is string => resolved != null && resolved.startsWith(SRC));
}

function readsPublishAt(file: string, seen = new Set<string>()): boolean {
  if (seen.has(file)) return false;
  seen.add(file);
  const source = fs.readFileSync(file, 'utf8');
  if (PUBLISH_READ.test(source)) return true;
  return importedFiles(file).some((dep) => readsPublishAt(dep, seen));
}

function revalidateOf(file: string): number | null {
  const match = fs.readFileSync(file, 'utf8').match(REVALIDATE);
  return match ? Number(match[1]) : null;
}

function ancestorLayouts(file: string): string[] {
  const layouts: string[] = [];
  let dir = path.dirname(file);
  while (dir.startsWith(APP)) {
    const layoutTsx = path.join(dir, 'layout.tsx');
    const layoutTs = path.join(dir, 'layout.ts');
    if (fs.existsSync(layoutTsx)) layouts.push(layoutTsx);
    else if (fs.existsSync(layoutTs)) layouts.push(layoutTs);
    if (dir === APP) break;
    dir = path.dirname(dir);
  }
  return layouts;
}

function isDynamic(file: string): boolean {
  const source = fs.readFileSync(file, 'utf8');
  return FORCE_DYNAMIC.test(source) || REQUEST_DYNAMIC.test(source);
}

function hasHourlyRevalidate(file: string): boolean {
  if (revalidateOf(file) === 3600) return true;
  return ancestorLayouts(file).some((layout) => revalidateOf(layout) === 3600);
}

describe('ISR de publishAt', () => {
  it('cada ruta que lee publishAt exporta revalidate 3600 o es dinámica', () => {
    const missing: string[] = [];
    for (const file of routeFiles()) {
      if (!readsPublishAt(file) && path.basename(file) !== 'layout.tsx') continue;
      if (path.basename(file) === 'layout.tsx' && file !== path.join(APP, 'layout.tsx')) {
        if (!readsPublishAt(file)) continue;
      }
      if (isDynamic(file) || hasHourlyRevalidate(file)) continue;
      missing.push(path.relative(ROOT, file));
    }
    assert.deepEqual(missing, [], `rutas sin revalidate ni modo dinámico:\n${missing.join('\n')}`);
  });

  it('el layout raíz revalida cada hora por el footer', () => {
    assert.equal(revalidateOf(path.join(APP, 'layout.tsx')), 3600);
  });

  it('la home revalida cada hora y filtra posts con el reloj actual', () => {
    const home = fs.readFileSync(path.join(APP, 'page.tsx'), 'utf8');
    const blog = fs.readFileSync(path.join(SRC, 'lib/blog.ts'), 'utf8');
    assert.equal(revalidateOf(path.join(APP, 'page.tsx')), 3600);
    assert.match(home, /homeTeaserPosts\(getPosts\(\)\)/);
    assert.doesNotMatch(home, /syncPublishClock|BLOG_AS_OF/);
    assert.match(blog, /export function getPosts\(now: number = blogNow\(\)\)/);
    assert.match(blog, /if \(!raw\) return Date\.now\(\)/);
  });

  it('las landings de segmento revalidan cada hora', () => {
    const landings = [
      'autos-chinos-chicos-argentina',
      'autos-chinos-electricos-argentina',
      'autos-chinos-hibridos-argentina',
      'autos-chinos-mas-baratos-argentina',
      'pick-ups-chinas-argentina',
      'suv-chinos-argentina',
    ];
    for (const slug of landings) {
      const file = path.join(APP, slug, 'page.tsx');
      assert.equal(revalidateOf(file), 3600, slug);
      assert.equal(isDynamic(file), false, `${slug} no tiene que ser dinámica`);
    }
  });
});
