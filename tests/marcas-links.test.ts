import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import fs from 'node:fs';
import path from 'node:path';
import ContentSections, { LinkedText } from '../src/components/ContentSections';
import { MARCAS_H1, marcasIntroParagraphs, marcasSections } from '../src/data/editorial/marcas';
import { linkifyParagraph } from '../src/lib/blog-links';
import { contentStrings } from '../src/lib/content-blocks';
import { getAllModels, getBrands, modelPath } from '../src/lib/models';

function internalPath(href: string): string | null {
  const raw = href.split(/[?#]/)[0];
  if (raw.startsWith('/')) return raw;
  try {
    const url = new URL(raw);
    const host = url.hostname.replace(/^www\./i, '');
    if (host === 'autoschinos.ar') return url.pathname || '/';
  } catch {
    return null;
  }
  return null;
}

describe('/marcas', () => {
  it('no enlaza fichas noindex ni marcas sin página', () => {
    const introHtml = renderToStaticMarkup(
      createElement(
        'div',
        null,
        marcasIntroParagraphs().map((paragraph) =>
          createElement('p', { key: paragraph }, createElement(LinkedText, { text: paragraph }))
        )
      )
    );
    const sectionsHtml = renderToStaticMarkup(
      createElement(ContentSections, { sections: marcasSections() })
    );
    const rendered = [...introHtml.matchAll(/href="([^"]+)"/g), ...sectionsHtml.matchAll(/href="([^"]+)"/g)].map(
      (match) => match[1]
    );
    const brandCards = getBrands().map((brand) => `/marcas/${brand.slug}`);
    const fromCopy = [...marcasIntroParagraphs(), ...contentStrings(marcasSections())].flatMap((text) =>
      linkifyParagraph(text).flatMap((part) => (part.kind === 'internal' ? [part.href] : []))
    );
    const hrefs = [...rendered, ...fromCopy, ...brandCards]
      .map(internalPath)
      .filter((href): href is string => Boolean(href));

    const noindex = new Set(
      getAllModels()
        .filter((model) => model.noindex === true)
        .map((model) => modelPath(model))
    );
    const brands = new Set(getBrands().map((brand) => brand.slug));

    assert.ok(hrefs.length > 0);
    assert.ok(hrefs.includes('/marcas/haval'));
    assert.ok(hrefs.includes('/marcas/omoda'));
    assert.ok(hrefs.includes('/marcas/kaiyi'));
    assert.equal(hrefs.includes('/marcas/jaecoo'), false);
    assert.equal(hrefs.includes('/marcas/byd'), true);
    assert.equal(hrefs.includes('/marcas/baic'), true);
    assert.equal(hrefs.includes('/marcas/geely'), true);
    assert.equal(hrefs.includes('/marcas/ora'), true);
    assert.equal(hrefs.includes('/blog/precios-autos-chinos-argentina-diciembre-2026'), true);
    assert.equal(hrefs.includes('/marcas/deepal'), false);

    for (const href of hrefs) {
      assert.equal(noindex.has(href), false, href);
      const brandOnly = href.match(/^\/marcas\/([^/]+)$/);
      if (brandOnly) assert.equal(brands.has(brandOnly[1]), true, href);
      const modelLink = href.match(/^\/marcas\/([^/]+)\/([^/]+)$/);
      if (modelLink) {
        assert.equal(brands.has(modelLink[1]), true, href);
        assert.equal(noindex.has(href), false, href);
      }
    }
  });

  it('el texto visible no dice lista ni logos, y no publica precios ni conteos fijos', () => {
    const pageSource = fs.readFileSync(path.join(__dirname, '../src/app/marcas/page.tsx'), 'utf8');
    assert.match(pageSource, /<h1[^>]*>\s*\{MARCAS_H1\}/);
    assert.match(pageSource, /name: 'Marcas', href: '\/marcas'/);
    assert.doesNotMatch(pageSource, /\blogos\b|\blista\b/i);
    assert.doesNotMatch(pageSource, /Información clara, sin promesas inventadas/);
    assert.doesNotMatch(pageSource, /Nuestro objetivo es ayudarte/);
    assert.doesNotMatch(pageSource, /Otras marcas chinas con representación oficial/);
    assert.doesNotMatch(pageSource, /Jaecoo comparte empresa/);

    const html = renderToStaticMarkup(
      createElement(
        'div',
        null,
        createElement('h1', null, MARCAS_H1),
        marcasIntroParagraphs().map((paragraph) =>
          createElement('p', { key: paragraph }, createElement(LinkedText, { text: paragraph }))
        ),
        createElement(ContentSections, { sections: marcasSections() })
      )
    );
    assert.match(html, new RegExp(`>${MARCAS_H1}<`));
    assert.equal((html.match(/<h1\b/g) || []).length, 1);

    const visible = html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    assert.match(visible, new RegExp(MARCAS_H1));
    assert.doesNotMatch(visible, /\blogos\b/i);
    assert.doesNotMatch(visible, /\blista\b/i);
    assert.doesNotMatch(visible, /Otras marcas chinas con representación oficial/);
    assert.doesNotMatch(visible, /Jaecoo comparte empresa/);
    assert.doesNotMatch(visible, /Información clara, sin promesas inventadas/);
    assert.doesNotMatch(visible, /Nuestro objetivo es ayudarte/);
    assert.equal(marcasSections().length, 1);

    assert.doesNotMatch(html, /US\$|\bUSD\b|U\$S|preciosPublicos|precioOrden|\$\d/);
    assert.doesNotMatch(html, /45\.360|1\.245/);
    assert.doesNotMatch(html, /Notas para Desarrollo|TODO|FIXME/);
    assert.doesNotMatch(html, /application\/ld\+json[^>]*>[^<]*(logos|lista)/i);

    const introHtml = renderToStaticMarkup(
      createElement(LinkedText, { text: marcasIntroParagraphs()[0] })
    );
    assert.match(introHtml, />AutodataAR</);
    assert.match(introHtml, /rel="noopener noreferrer nofollow"/);
    assert.match(introHtml, /href="https:\/\/www\.autodataar\.com\/nota\/autos-chinos-en-argentina"/);
    for (const href of [
      '/marcas/byd',
      '/marcas/baic',
      '/marcas/geely',
      '/marcas/ora',
      '/blog/precios-autos-chinos-argentina-diciembre-2026',
    ]) {
      const anchor = introHtml.match(new RegExp(`<a[^>]*href="${href}"[^>]*>`))?.[0];
      assert.ok(anchor, href);
      assert.equal(anchor.includes('nofollow'), false, href);
    }
    assert.match(introHtml, />BYD</);
    assert.match(introHtml, />BAIC</);
    assert.match(introHtml, />Geely</);
    assert.match(introHtml, />ORA</);
    assert.match(introHtml, />precios de autos chinos de diciembre de 2026</);
    assert.equal((introHtml.match(/<p\b/g) || []).length, 0);
  });
});
