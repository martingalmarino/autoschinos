import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { GET as getLlmsFull } from '../src/app/llms-full.txt/route';
import { GET as getLlms } from '../src/app/llms.txt/route';
import sitemap from '../src/app/sitemap';
import { getAllPosts, getPosts, getPreviewOnlyPosts } from '../src/lib/blog';
import { llmsFullTxt } from '../src/lib/llms-full';
import { llmsTxt } from '../src/lib/llms';
import { LANDING_PATHS } from '../src/lib/landings';
import { getAllModels, modelPath } from '../src/lib/models';

const BANNED_URLS = [
  '/marcas/foton/v9',
  '/marcas/mg/mg-4',
  '/marcas/great-wall/wingle-7',
  '/marcas/dongfeng/captain-d',
  '/marcas/jaecoo',
  '/marcas/deepal',
];

const BANNED_NAMES = [/Foton V9/i, /\bMG 4\b/, /Wingle 7/i, /Dongfeng Captain D/i, /Jaecoo/i];

const PLACEHOLDER = /a confirmar|sin confirmar|sin datos|pendiente|consultar precio/i;

function markdownUrls(text: string): string[] {
  return [...text.matchAll(/\[[^\]]+\]\((https:\/\/www\.autoschinos\.ar[^)]+)\)/g)].map(
    (match) => match[1] ?? ''
  );
}

function section(text: string, heading: string): string {
  const start = text.indexOf(`## ${heading}`);
  assert.ok(start >= 0, heading);
  const rest = text.slice(start + heading.length + 3);
  const next = rest.search(/\n## /);
  return next >= 0 ? rest.slice(0, next) : rest;
}

describe('llms-full.txt', () => {
  it('responde 200 con text/plain; charset=utf-8', async () => {
    const response = getLlmsFull();
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('content-type'), 'text/plain; charset=utf-8');
    const body = await response.text();
    assert.equal(body, llmsFullTxt());
    assert.match(body, /^# autoschinos\.ar/);
    assert.match(body, /## Marcas/);
    assert.match(body, /## Fichas/);
    assert.match(body, /## Landings/);
    assert.match(body, /## Blog/);
  });

  it('omite notas con publishAt futuro y las previewOnly', () => {
    const text = llmsFullTxt();
    const live = new Set(getPosts().map((post) => post.slug));
    const pending = getAllPosts().filter((post) => !live.has(post.slug));
    assert.ok(pending.length > 0, 'hace falta al menos una nota programada para este test');
    for (const post of pending) {
      assert.equal(text.includes(`/blog/${post.slug}`), false, post.slug);
      assert.equal(text.includes(post.title), false, post.slug);
    }
    for (const post of getPreviewOnlyPosts()) {
      assert.equal(text.includes(`/blog/${post.slug}`), false, post.slug);
      assert.equal(text.includes(post.title), false, post.slug);
    }
    for (const post of getPosts()) {
      assert.equal(text.includes(`https://www.autoschinos.ar/blog/${post.slug}`), true, post.slug);
    }
  });

  it('no incluye URLs prohibidas ni textos tipo «a confirmar»', () => {
    const text = llmsFullTxt();
    for (const path of BANNED_URLS) {
      assert.equal(text.includes(path), false, path);
    }
    for (const name of BANNED_NAMES) {
      assert.doesNotMatch(text, name);
    }
    assert.doesNotMatch(text, PLACEHOLDER);
    for (const model of getAllModels()) {
      if (model.noindex === true) {
        assert.equal(text.includes(modelPath(model)), false, model.id);
      }
    }
    assert.equal(text.includes('/marcas/haval/jolion)'), false);
    assert.equal(text.includes('/marcas/foton/gratour-t3-cabina-doble'), false);
    assert.doesNotMatch(text, /docs\//);
  });

  it('lista solo URLs que están en el sitemap', () => {
    const sitemapUrls = new Set(sitemap().map((item) => item.url));
    const listed = markdownUrls(llmsFullTxt());
    assert.ok(listed.length > 50, `urls ${listed.length}`);
    const missing = listed.filter((url) => !sitemapUrls.has(url));
    assert.deepEqual(missing, []);
  });

  it('incluye marcas, fichas indexables, landings y posts publicados', () => {
    const text = llmsFullTxt();
    const sitemapUrls = sitemap().map((item) => item.url);
    const fichas = markdownUrls(section(text, 'Fichas'));
    const landings = markdownUrls(section(text, 'Landings'));
    const posts = markdownUrls(section(text, 'Blog'));
    const sitemapFichas = sitemapUrls.filter((url) => /\/marcas\/[^/]+\/[^/]+$/.test(url));
    const sitemapPosts = sitemapUrls.filter((url) => /\/blog\/[^/]+$/.test(url) && !url.includes('/categoria/') && !url.includes('/tag/'));

    assert.ok(fichas.length > 0);
    assert.ok(fichas.length <= sitemapFichas.length);
    assert.equal(posts.length, getPosts().length);
    assert.equal(posts.length, sitemapPosts.length);
    for (const path of LANDING_PATHS) {
      assert.equal(text.includes(`https://www.autoschinos.ar${path}`), true, path);
    }
    assert.equal(landings.length >= LANDING_PATHS.length, true);
    assert.match(section(text, 'Fichas'), /Segmento:/);
    assert.match(section(text, 'Fichas'), /US\$/);
    assert.doesNotMatch(section(text, 'Marcas'), /US\$/);
    assert.doesNotMatch(section(text, 'Landings'), /US\$\s*\d/);
  });

  it('llms.txt enlaza a llms-full.txt', async () => {
    const text = llmsTxt();
    assert.match(text, /\[Versión completa\]\(https:\/\/www\.autoschinos\.ar\/llms-full\.txt\)/);
    const response = getLlms();
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('content-type'), 'text/plain; charset=utf-8');
    assert.match(await response.text(), /https:\/\/www\.autoschinos\.ar\/llms-full\.txt/);
  });
});
