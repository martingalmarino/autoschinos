import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ContentSections, { LinkedText } from '../src/components/ContentSections';
import Footer from '../src/components/Footer';
import TechnicalSheet from '../src/components/TechnicalSheet';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { brandEditorial } from '../src/data/editorial/brands';
import { marcasIntroParagraphs, marcasSections } from '../src/data/editorial/marcas';
import { modelEditorial } from '../src/data/editorial/models';
import { getSheet } from '../src/data/technical';
import { getAllPosts, getPosts, type BlogPost } from '../src/lib/blog';
import { externalRel, NOFOLLOW_EXCEPTIONS } from '../src/lib/external-rel';
import { presentArticle } from '../src/lib/blog-proposal';
import { getAllModels } from '../src/lib/models';

const DECEMBER = 'precios-autos-chinos-argentina-diciembre-2026';
const COMPARE = 'haval-jolion-hev-vs-chery-tiggo-4-pro';
const SHEET_WITH_SOURCES = 'chery-tiggo-8-pro-2023';
const KAIYI_SHEETS = ['kaiyi-x3-2026', 'kaiyi-x3-pro-2026', 'kaiyi-x7-pro-2026', 'kaiyi-x7-hybrid-2026'];
const MOTOGUIA = 'https://www.motoguia.com.ar/motos-chinas/';
const COMPARE_SOURCES = [
  'https://gwm.com.ar/modelos/jolion-hev',
  'https://gwm.com.ar/FT-Jolion-HEV.pdf',
  'https://gwm.com.ar/modelos/jolion-pro-hev',
  'https://chery.com.ar/lista_de_precios',
  'https://chery.com.ar/storage/uploads/version/xYVANOcrdeXKTMtilOoegrYAhQgbhFnadAYTosIu.pdf',
  'https://chery.com.ar/tiggo4pro',
];

function isExternalHref(href: string): boolean {
  const value = href.trim();
  if (!value || value.startsWith('#') || value.startsWith('?')) return false;
  if (value.startsWith('/') && !value.startsWith('//')) return false;
  if (/^(mailto:|tel:)/i.test(value)) return false;
  let url: URL;
  try {
    url = new URL(value, 'https://autoschinos.ar');
  } catch {
    return false;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
  return url.hostname.replace(/^www\./, '') !== 'autoschinos.ar';
}

function decodeAttr(value: string): string {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}

type Anchor = { href: string; rel: string; where: string };

function anchors(html: string, where: string): Anchor[] {
  const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const found: Anchor[] = [];
  for (const match of visible.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = match[1] ?? '';
    const href = attrs.match(/(?:^|\s)href="([^"]*)"/i)?.[1];
    if (!href) continue;
    const rel = attrs.match(/(?:^|\s)rel="([^"]*)"/i)?.[1] ?? '';
    found.push({ href: decodeAttr(href), rel: decodeAttr(rel), where });
  }
  return found;
}

function articleHtml(post: BlogPost): string {
  return renderToStaticMarkup(
    createElement(ProposalArticleBody, {
      view: presentArticle(post),
      path: `/blog/${post.slug}`,
    })
  );
}

describe('nofollow en enlaces externos', () => {
  it('pone nofollow en cada <a> externo de posts y fichas, y no en los internos', () => {
    const posts = getPosts();
    const december = posts.find((post) => post.slug === DECEMBER);
    assert.ok(december, DECEMBER);
    const compare = getAllPosts().find((post) => post.slug === COMPARE);
    assert.ok(compare, COMPARE);
    assert.deepEqual(
      compare.sources.map((source) => source.url),
      COMPARE_SOURCES
    );

    const found: Anchor[] = [];
    for (const post of posts) {
      found.push(...anchors(articleHtml(post), `/blog/${post.slug}`));
    }
    found.push(...anchors(articleHtml(compare), `/blog/${COMPARE}`));

    const models = getAllModels();
    const sheetModel = models.find((model) => model.id === SHEET_WITH_SOURCES);
    assert.ok(sheetModel, SHEET_WITH_SOURCES);
    assert.ok(getSheet(sheetModel.id)?.fuentes.length, SHEET_WITH_SOURCES);

    for (const model of models) {
      const sheet = getSheet(model.id);
      if (!sheet) continue;
      const html = renderToStaticMarkup(createElement(TechnicalSheet, { model, sheet }));
      found.push(...anchors(html, `ficha ${model.id}`));
    }

    for (const [id, entry] of Object.entries(modelEditorial)) {
      if (!entry.sections?.length) continue;
      found.push(
        ...anchors(
          renderToStaticMarkup(createElement(ContentSections, { sections: entry.sections })),
          `editorial ${id}`
        )
      );
    }
    for (const [id, entry] of Object.entries(brandEditorial)) {
      if (!entry.sections?.length) continue;
      found.push(
        ...anchors(
          renderToStaticMarkup(createElement(ContentSections, { sections: entry.sections })),
          `marca ${id}`
        )
      );
    }
    found.push(
      ...anchors(
        renderToStaticMarkup(createElement(ContentSections, { sections: marcasSections() })),
        'marcas'
      )
    );
    found.push(
      ...anchors(
        renderToStaticMarkup(
          createElement(
            'div',
            null,
            marcasIntroParagraphs().map((paragraph) =>
              createElement('p', { key: paragraph }, createElement(LinkedText, { text: paragraph }))
            )
          )
        ),
        'intro marcas'
      )
    );
    found.push(...anchors(renderToStaticMarkup(createElement(Footer)), 'footer'));

    assert.deepEqual([...NOFOLLOW_EXCEPTIONS], [MOTOGUIA]);
    assert.equal(externalRel(MOTOGUIA, 'noopener', true), 'noopener');
    assert.equal(externalRel(MOTOGUIA, 'noopener'), 'noopener nofollow');
    assert.equal(externalRel('https://www.motoguia.com.ar/otra/', 'noopener', true), 'noopener nofollow');
    assert.equal(
      externalRel('https://policies.google.com/technologies/partner-sites', 'noopener noreferrer', true),
      'noopener noreferrer nofollow'
    );
    assert.equal(
      externalRel('https://adssettings.google.com/', 'noopener noreferrer', true),
      'noopener noreferrer nofollow'
    );

    const failures: string[] = [];
    let external = 0;
    let internal = 0;
    for (const link of found) {
      const tokens = link.rel.split(/\s+/).filter(Boolean);
      const motoguiaFooter = link.where === 'footer' && link.href === MOTOGUIA;
      if (isExternalHref(link.href)) {
        external += 1;
        if (motoguiaFooter) {
          if (tokens.includes('nofollow') || link.rel !== 'noopener') {
            failures.push(`el footer de Motoguía debe quedar en rel="noopener": rel="${link.rel}"`);
          }
        } else if (!tokens.includes('nofollow')) {
          failures.push(`externo sin nofollow en ${link.where}: ${link.href} rel="${link.rel}"`);
        }
      } else if (tokens.includes('nofollow')) {
        internal += 1;
        failures.push(`interno con nofollow en ${link.where}: ${link.href} rel="${link.rel}"`);
      } else {
        internal += 1;
      }
    }

    assert.deepEqual(failures, []);
    assert.ok(external > 0, 'no hubo enlaces externos para revisar');
    assert.ok(internal > 0, 'no hubo enlaces internos para revisar');

    const decemberLinks = found.filter((link) => link.where === `/blog/${DECEMBER}`);
    const decemberExternal = decemberLinks.filter((link) => isExternalHref(link.href));
    const decemberInternal = decemberLinks.filter((link) => !isExternalHref(link.href));
    assert.ok(decemberExternal.length > 1, 'el post de diciembre no muestra enlaces externos');
    assert.ok(
      decemberInternal.some((link) => link.href.startsWith('/')),
      'el post de diciembre no muestra enlaces internos'
    );

    const decemberHtml = articleHtml(december);
    assert.match(decemberHtml, /catálogo de Autocosmos/);
    assert.doesNotMatch(decemberHtml, /href="[^"]*autocosmos\.com\.ar/i);
    assert.equal(
      decemberExternal.some((link) => /autocosmos\.com\.ar/i.test(link.href)),
      false,
      'el post de diciembre no debe enlazar Autocosmos'
    );

    const sourceUrl = december.sources.find((source) => source.url)?.url;
    assert.ok(sourceUrl);
    const sourceLink = decemberExternal.find((link) => link.href === sourceUrl);
    assert.ok(sourceLink, sourceUrl);
    assert.equal(sourceLink.rel, 'noopener noreferrer nofollow');

    const sheetLinks = found.filter(
      (link) => link.where === `ficha ${SHEET_WITH_SOURCES}` && isExternalHref(link.href)
    );
    assert.ok(sheetLinks.length > 0, 'la ficha del Tiggo 8 Pro no muestra fuentes');
    for (const link of sheetLinks) {
      assert.equal(link.rel, 'noopener noreferrer nofollow', link.href);
    }

    const jolion = found.filter(
      (link) => link.where === 'editorial haval-jolion-2025' && isExternalHref(link.href)
    );
    assert.ok(jolion.length > 0, 'la ficha editorial del Jolion no muestra fuentes');
    for (const link of jolion) assert.equal(link.rel, 'noopener noreferrer nofollow', link.href);

    const withoutNofollow = found.filter(
      (link) => isExternalHref(link.href) && !link.rel.split(/\s+/).includes('nofollow')
    );
    assert.deepEqual(
      withoutNofollow.map((link) => ({ href: link.href, rel: link.rel, where: link.where })),
      [{ href: MOTOGUIA, rel: 'noopener', where: 'footer' }]
    );

    const compareLinks = found.filter((link) => link.where === `/blog/${COMPARE}`);
    assert.deepEqual(
      compareLinks.filter((link) => isExternalHref(link.href)).map((link) => link.href).sort(),
      [...COMPARE_SOURCES].sort()
    );
    for (const url of COMPARE_SOURCES) {
      const link = compareLinks.find((item) => item.href === url);
      assert.ok(link, url);
      assert.equal(link.rel, 'noopener noreferrer nofollow', url);
    }
    assert.ok(
      compareLinks.some((link) => link.href.startsWith('/marcas/') && !link.rel.split(/\s+/).includes('nofollow'))
    );

    const introLinks = found.filter((link) => link.where === 'intro marcas');
    const autodata = introLinks.find((link) => link.href.includes('autodataar.com'));
    assert.ok(autodata, 'falta el enlace a AutodataAR en la intro de /marcas');
    assert.equal(autodata.rel, 'noopener noreferrer nofollow');
    const introInternal = introLinks.filter((link) => !isExternalHref(link.href));
    assert.deepEqual(
      introInternal.map((link) => link.href).sort(),
      [
        '/blog/precios-autos-chinos-argentina-diciembre-2026',
        '/marcas/baic',
        '/marcas/byd',
        '/marcas/geely',
        '/marcas/ora',
      ]
    );
    for (const link of introInternal) {
      assert.equal(link.rel.includes('nofollow'), false, link.href);
      assert.equal(link.href.startsWith('/'), true, link.href);
    }

    for (const id of KAIYI_SHEETS) {
      const links = found.filter((link) => link.where === `ficha ${id}` && isExternalHref(link.href));
      assert.ok(links.length > 0, `la ficha ${id} no muestra fuentes`);
      for (const link of links) {
        assert.equal(link.rel, 'noopener noreferrer nofollow', `${id} ${link.href}`);
      }
    }
  });
});
