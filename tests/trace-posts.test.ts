import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'src/app');
const SRC = path.join(ROOT, 'src');
const NFT_ROOT = path.join(ROOT, '.next/server/app');
const POSTS_DIR = path.join(ROOT, 'src/data/blog/posts');

const ROUTE_FILE = /^(page|route|sitemap)\.(tsx|ts)$/;
const POST_READ =
  /\b(getPosts|getPostBySlug|getAllPosts|getPostForPreview|getPreviewOnlyPosts|hasPendingPosts|latestMonthlyPricesPost|notesForModel|postsAboutModel|landingView|loadIndex|loadTagIndex|llmsTxt|llmsFullTxt|homeTeaserPosts|syncPublishClock|currentPricePost|categoryPageExists|categoryIsLinked|tagPageExists|tagIsLinked)\b/;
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

  const candidates = [base, `${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts'), path.join(base, 'index.tsx')];
  return candidates.find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile()) ?? null;
}

function importedFiles(file: string): string[] {
  const source = fs.readFileSync(file, 'utf8');
  const specs = [...source.matchAll(/from\s+['"]([^'"]+)['"]/g)].map((match) => match[1] ?? '');
  return specs
    .map((spec) => resolveImport(file, spec))
    .filter((resolved): resolved is string => resolved != null && resolved.startsWith(SRC));
}

function readsPosts(file: string, seen = new Set<string>()): boolean {
  if (seen.has(file)) return false;
  seen.add(file);
  const source = fs.readFileSync(file, 'utf8');
  if (POST_READ.test(source)) return true;
  return importedFiles(file).some((dep) => readsPosts(dep, seen));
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

function isRuntimeRoute(file: string): boolean {
  const source = fs.readFileSync(file, 'utf8');
  if (FORCE_DYNAMIC.test(source) || REQUEST_DYNAMIC.test(source) || REVALIDATE.test(source)) return true;
  return ancestorLayouts(file).some((layout) => REVALIDATE.test(fs.readFileSync(layout, 'utf8')));
}

function nftPathFor(file: string): string {
  const rel = path.relative(APP, file);
  if (rel === 'sitemap.ts') return path.join(NFT_ROOT, 'sitemap.xml/route.js.nft.json');
  if (rel.endsWith('route.ts')) return path.join(NFT_ROOT, rel.replace(/route\.ts$/, 'route.js.nft.json'));
  return path.join(NFT_ROOT, rel.replace(/page\.tsx$/, 'page.js.nft.json'));
}

function tracedPosts(nftPath: string): string[] {
  const nft = JSON.parse(fs.readFileSync(nftPath, 'utf8')) as { files: string[] };
  return nft.files.filter((file) => file.includes('src/data/blog/posts/') && file.endsWith('.json'));
}

describe('trace de notas en rutas ISR y dinámicas', () => {
  it('después del build, cada ruta runtime que lee posts incluye los JSON en su trace', () => {
    assert.equal(fs.existsSync(NFT_ROOT), true, 'hace falta npm run build antes de este test');
    const expected = fs.readdirSync(POSTS_DIR).filter((name) => name.endsWith('.json')).length;
    assert.ok(expected >= 50, `posts en disco: ${expected}`);

    const missing: string[] = [];
    for (const file of routeFiles()) {
      if (!readsPosts(file) || !isRuntimeRoute(file)) continue;
      const nftPath = nftPathFor(file);
      if (!fs.existsSync(nftPath)) {
        missing.push(`${path.relative(ROOT, file)}: no hay ${path.relative(ROOT, nftPath)}`);
        continue;
      }
      const posts = tracedPosts(nftPath);
      if (posts.length < expected) {
        missing.push(`${path.relative(ROOT, file)}: ${posts.length}/${expected} notas`);
      }
      const nft = JSON.parse(fs.readFileSync(nftPath, 'utf8')) as { files: string[] };
      const images = nft.files.filter((entry) => entry.includes('public/blog/'));
      if (images.length < 50) {
        missing.push(`${path.relative(ROOT, file)}: ${images.length} archivos de public/blog`);
      }
    }
    assert.deepEqual(missing, [], `rutas sin notas en el trace:\n${missing.join('\n')}`);
  });

  it('la home incluye el JSON editorial y los recortes del slider', () => {
    const nftPath = path.join(NFT_ROOT, 'page.js.nft.json');
    assert.equal(fs.existsSync(nftPath), true, 'hace falta npm run build antes de este test');
    const nft = JSON.parse(fs.readFileSync(nftPath, 'utf8')) as { files: string[] };
    assert.ok(nft.files.some((file) => file.includes('src/data/editorial/home-destacados.json')));
    const slider = nft.files.filter((file) => file.includes('public/home/slider/'));
    const expected = fs.readdirSync(path.join(ROOT, 'public/home/slider')).length;
    assert.equal(slider.length, expected);
  });
});
