import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sitemap from '../src/app/sitemap';
import Footer from '../src/components/Footer';
import { SITE_URL } from '../src/lib/site';

const MOTOGUIA = 'https://www.motoguia.com.ar/motos-chinas/';
const FORBIDDEN = [
  '/marcas/deepal',
  '/marcas/foton/v9',
  '/marcas/mg/mg-4',
  '/marcas/great-wall/wingle-7',
  '/marcas/dongfeng/captain-d',
  '/marcas/lifan',
  '/marcas/jaecoo',
];

type Anchor = { href: string; rel: string; text: string };

function decodeAttr(value: string): string {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}

function footerAnchors(html: string): Anchor[] {
  const found: Anchor[] = [];
  for (const match of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const attrs = match[1] ?? '';
    const href = attrs.match(/(?:^|\s)href="([^"]*)"/i)?.[1];
    if (!href) continue;
    const rel = attrs.match(/(?:^|\s)rel="([^"]*)"/i)?.[1] ?? '';
    const text = (match[2] ?? '').replace(/<[^>]+>/g, '').trim();
    found.push({ href: decodeAttr(href), rel: decodeAttr(rel), text });
  }
  return found;
}

function isInternalHref(href: string): boolean {
  return href.startsWith('/') && !href.startsWith('//');
}

function sitemapPath(href: string): string {
  const path = href.split('#')[0] || '/';
  return path === '' ? '/' : path;
}

function sitemapUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

async function withClock<T>(value: string, run: () => T | Promise<T>): Promise<T> {
  const previous = process.env.BLOG_AS_OF;
  process.env.BLOG_AS_OF = value;
  try {
    return await run();
  } finally {
    if (previous == null) delete process.env.BLOG_AS_OF;
    else process.env.BLOG_AS_OF = previous;
  }
}

describe('footer SEO', () => {
  it('enlaza solo URLs internas del sitemap, sin duplicados ni prohibidos', async () => {
    await withClock('2026-12-21T12:00:00-03:00', () => {
      const html = renderToStaticMarkup(createElement(Footer));
      const links = footerAnchors(html);
      const internal = links.filter((link) => isInternalHref(link.href));
      const sitemapUrls = new Set(sitemap().map((item) => item.url));

      assert.ok(internal.length > 0, 'el footer no tiene enlaces internos');
      assert.ok(links.length <= 80, `el footer tiene ${links.length} enlaces`);

      const seen = new Set<string>();
      for (const link of internal) {
        assert.equal(link.href.startsWith('/'), true, link.href);
        assert.equal(link.href.endsWith('/') && link.href !== '/', false, link.href);
        assert.equal(link.rel.split(/\s+/).includes('nofollow'), false, link.href);
        assert.equal(/\bprecios?\b/i.test(link.text), false, link.text);

        const path = sitemapPath(link.href);
        assert.equal(
          sitemapUrls.has(sitemapUrl(path)),
          true,
          `${link.href} no está en el sitemap`
        );

        assert.equal(seen.has(link.href), false, `duplicado ${link.href}`);
        seen.add(link.href);

        for (const banned of FORBIDDEN) {
          assert.equal(
            link.href === banned || link.href.startsWith(`${banned}/`),
            false,
            link.href
          );
        }
        assert.equal(/jaecoo/i.test(link.href), false, link.href);
      }

      const motoguia = links.filter((link) => link.href === MOTOGUIA);
      assert.equal(motoguia.length, 1);
      assert.equal(motoguia[0]?.rel, 'noopener');
      assert.equal(motoguia[0]?.text, 'Motos Chinas en Argentina');

      const external = links.filter(
        (link) => !isInternalHref(link.href) && !/^mailto:/i.test(link.href)
      );
      assert.deepEqual(
        external.map((link) => link.href),
        [MOTOGUIA]
      );

      for (const label of [
        'Marcas de autos chinos',
        'Guías de autos chinos',
        'Herramientas',
        'Guías y comparativas',
        'Explorar',
        'Institucional',
        'Sitios relacionados',
        'Legal',
      ]) {
        assert.match(html, new RegExp(`<nav aria-label="${label}">`));
      }

      assert.match(html, /href="\/marcas\/byd"/);
      assert.match(html, />Autos BYD</);
      assert.match(html, /href="\/marcas"/);
      assert.match(html, />Todas las marcas chinas y sus representantes</);
      assert.doesNotMatch(html, /href="\/marcas\/lifan"/);
      assert.doesNotMatch(html, /'use client'/);

      const suv = links.find((link) => link.href === '/suv-chinos-argentina');
      const pickups = links.find((link) => link.href === '/pick-ups-chinas-argentina');
      assert.ok(suv, 'falta /suv-chinos-argentina en el footer');
      assert.ok(pickups, 'falta /pick-ups-chinas-argentina en el footer');
      assert.equal(suv.text, 'SUV chinos en Argentina');
      assert.equal(pickups.text, 'Pick-ups chinas en Argentina');
      assert.equal(suv.rel.split(/\s+/).includes('nofollow'), false);
      assert.equal(pickups.rel.split(/\s+/).includes('nofollow'), false);
      assert.equal(suv.href.startsWith('/'), true);
      assert.equal(pickups.href.startsWith('/'), true);
    });
  });
});
