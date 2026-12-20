import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import SourceList from '../src/components/SourceList';
import TechnicalSheet from '../src/components/TechnicalSheet';
import { getSheet } from '../src/data/technical';
import { fuente, hecho, seccion } from '../src/data/technical/helpers';
import { getPostBySlug, type BlogPost } from '../src/lib/blog';
import { presentArticle } from '../src/lib/blog-proposal';
import { getAllModels, type CarModel } from '../src/lib/models';
import { publicPrices, publicSections, sourceLabel } from '../src/lib/technical/editorial';
import { CONSULTA_FECHA_DIC, type ModelSheet, type Source } from '../src/lib/technical/types';

function sourceListHtml(html: string): string {
  const marker = html.search(/Fuentes \(\d+\)/);
  assert.notEqual(marker, -1, 'falta el texto Fuentes (N)');
  const start = html.lastIndexOf('<details', marker);
  assert.notEqual(start, -1);
  const end = html.indexOf('</details>', marker);
  assert.notEqual(end, -1);
  return html.slice(start, end + '</details>'.length);
}

function assertStartsOpen(html: string, open: boolean) {
  const tag = sourceListHtml(html).match(/^<details\b[^>]*>/)?.[0] ?? '';
  assert.notEqual(tag, '');
  if (open) assert.match(tag, /\sopen=""/);
  else assert.equal(/\sopen(?:\s|=|>)/.test(tag), false, tag);
}

function assertSummary(html: string, count: number) {
  const block = sourceListHtml(html);
  assert.match(block, new RegExp(`Fuentes \\(${count}\\)`));
  const summary = block.match(/<summary\b[^>]*>/)?.[0] ?? '';
  assert.match(summary, /focus-visible:ring-primary-500/);
  assert.match(summary, /text-primary-700/);
  assert.equal(summary.includes('tabindex'), false);
  assert.match(block, /aria-hidden="true"/);
  assert.match(block, /group-open\/sources:rotate-45/);
  assert.match(block, /border-gray-200/);
  assert.match(block, /bg-gray-50/);
}

function hrefsIn(html: string): string[] {
  return [...html.matchAll(/href="([^"]*)"/g)].map((match) => match[1]);
}

function linkList(urls: string[]): ReactElement {
  return createElement(
    'ul',
    null,
    urls.map((url) =>
      createElement(
        'li',
        { key: url },
        createElement(
          'a',
          { href: url, target: '_blank', rel: 'noopener noreferrer' },
          url
        )
      )
    )
  );
}

function renderPost(post: BlogPost): string {
  return renderToStaticMarkup(
    createElement(ProposalArticleBody, {
      view: presentArticle(post),
      path: `/blog/${post.slug}`,
    })
  );
}

function citedSources(sheet: ModelSheet): Source[] {
  const secciones = publicSections(sheet);
  const precios = publicPrices(sheet);
  const cited = new Set(secciones.flatMap((section) => section.hechos.map((fact) => fact.fuenteId)));
  for (const price of sheet.precios) {
    if (precios.some((item) => item.version === price.version)) cited.add(price.fuenteId);
  }
  return sheet.fuentes.filter((source) => cited.has(source.id));
}

function withCitedTotal(sheet: ModelSheet, total: number): ModelSheet {
  const current = citedSources(sheet).length;
  const extraCount = total - current;
  assert.ok(extraCount > 0, `la ficha ya tiene ${current} fuentes`);
  const extras = Array.from({ length: extraCount }, (_, index) =>
    fuente(
      `extra-fuente-${index}`,
      `Documento extra ${index + 1}`,
      `https://example.com/fuentes/${index + 1}`,
      'primaria',
      'diciembre 2026',
      undefined,
      CONSULTA_FECHA_DIC
    )
  );
  return {
    ...sheet,
    fuentes: [...sheet.fuentes, ...extras],
    secciones: [
      ...sheet.secciones,
      seccion(
        'extra-fuentes',
        'Medidas extra',
        extras.map((source, index) => hecho(`Cota ${index + 1}`, `${120 + index} cm`, source.id))
      ),
    ],
  };
}

function modelById(id: string): CarModel {
  const model = getAllModels().find((item) => item.id === id);
  assert.ok(model, id);
  return model;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

describe('lista de fuentes plegable', () => {
  it('muestra Fuentes (N), abre hasta 5 y deja todos los href en el HTML', () => {
    for (const count of [1, 5]) {
      const urls = Array.from({ length: count }, (_, index) => `https://example.com/fuente-${index}`);
      const html = renderToStaticMarkup(
        createElement(SourceList, { count, children: linkList(urls) })
      );
      assertSummary(html, count);
      assertStartsOpen(html, true);
      assert.deepEqual(hrefsIn(sourceListHtml(html)), urls);
    }

    const urls = Array.from({ length: 6 }, (_, index) => `https://example.com/fuente-${index}`);
    const html = renderToStaticMarkup(
      createElement(SourceList, { count: 6, children: linkList(urls) })
    );
    assertSummary(html, 6);
    assertStartsOpen(html, false);
    assert.deepEqual(hrefsIn(sourceListHtml(html)), urls);
  });

  it('pliega la nota de diciembre y abre las notas de hasta 5 fuentes', () => {
    const diciembre = getPostBySlug('precios-autos-chinos-argentina-diciembre-2026');
    assert.ok(diciembre);
    assert.ok(diciembre.sources.length > 15);
    const longHtml = renderPost(diciembre);
    assertSummary(longHtml, diciembre.sources.length);
    assertStartsOpen(longHtml, false);
    for (const source of diciembre.sources) {
      if (!source.url) {
        assert.equal(longHtml.includes(source.title), true, source.title);
        continue;
      }
      assert.equal(longHtml.includes(`href="${source.url}"`), true, source.url);
      assert.match(
        longHtml,
        new RegExp(
          `<a href="${escapeRegExp(source.url)}" class="font-medium text-primary-700 underline decoration-primary-300 underline-offset-2" target="_blank" rel="noopener noreferrer nofollow">${escapeRegExp(source.title)}</a>`
        )
      );
    }

    const corto = getPostBySlug('byd-ti7-argentina-precio-oficial');
    assert.ok(corto);
    assert.ok(corto.sources.length > 0);
    assert.ok(corto.sources.length <= 5);
    const shortHtml = renderPost(corto);
    assertSummary(shortHtml, corto.sources.length);
    assertStartsOpen(shortHtml, true);
    for (const source of corto.sources) {
      assert.ok(source.url);
      assert.equal(shortHtml.includes(`href="${source.url}"`), true, source.url);
    }

    for (const count of [5, 6]) {
      const post: BlogPost = { ...diciembre, sources: diciembre.sources.slice(0, count) };
      const html = renderPost(post);
      assertSummary(html, count);
      assertStartsOpen(html, count <= 5);
      for (const source of post.sources) {
        assert.ok(source.url);
        assert.equal(html.includes(`href="${source.url}"`), true, source.url);
      }
    }
  });

  it('pliega la ficha según la cantidad de fuentes citadas y conserva los enlaces', () => {
    const model = modelById('chery-tiggo-8-pro-2023');
    const sheet = getSheet(model.id);
    assert.ok(sheet);
    const visible = citedSources(sheet);
    assert.ok(visible.length > 0);
    assert.ok(visible.length <= 5);

    const html = renderToStaticMarkup(createElement(TechnicalSheet, { model, sheet }));
    assertSummary(html, visible.length);
    assertStartsOpen(html, true);
    for (const source of visible) {
      assert.ok(source.url);
      assert.match(
        html,
        new RegExp(
          `<a href="${escapeRegExp(source.url)}" class="font-medium text-primary-600 underline break-all" target="_blank" rel="noopener noreferrer nofollow">${escapeRegExp(sourceLabel(source))}</a>`
        )
      );
    }

    for (const total of [5, 6]) {
      const expanded = withCitedTotal(sheet, total);
      const sources = citedSources(expanded);
      assert.equal(sources.length, total);
      const expandedHtml = renderToStaticMarkup(
        createElement(TechnicalSheet, { model, sheet: expanded })
      );
      assertSummary(expandedHtml, total);
      assertStartsOpen(expandedHtml, total <= 5);
      for (const source of sources) {
        assert.ok(source.url);
        assert.equal(expandedHtml.includes(`href="${source.url}"`), true, source.url);
      }
    }
  });
});
