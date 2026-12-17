import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ContentSections, { LinkedText } from '../src/components/ContentSections';
import { marcasIntroParagraphs, marcasSections } from '../src/data/editorial/marcas';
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
    assert.equal(hrefs.includes('/marcas/kaiyi'), false);
    assert.equal(hrefs.includes('/marcas/jaecoo'), false);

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
});
