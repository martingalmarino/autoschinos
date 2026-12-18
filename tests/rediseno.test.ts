import assert from 'node:assert/strict';
import { it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Hero from '../src/components/Hero';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { getAllPosts } from '../src/lib/blog';
import { presentArticle } from '../src/lib/blog-proposal';
import { toListingCards } from '../src/lib/listing-card';
import { publishedModels } from '../src/lib/models';

it('el destacado enlaza a la ficha y carga su imagen con prioridad', () => {
  const slides = toListingCards(publishedModels()).slice(0, 2);
  const html = renderToStaticMarkup(createElement(Hero, { slides }));
  assert.ok(html.includes('href="' + slides[0].href + '"'));
  assert.match(html, /fetchpriority="high"/i);
  assert.match(html, /Modelo siguiente/);
});

it('el selector mensual excluye los resúmenes y conserva las tablas completas', () => {
  for (const [month, count] of [['noviembre', 55], ['diciembre', 69]] as const) {
    const slug = 'precios-autos-chinos-argentina-' + month + '-2026';
    const post = getAllPosts().find((item) => item.slug === slug);
    assert.ok(post);
    const html = renderToStaticMarkup(createElement(ProposalArticleBody, {
      view: presentArticle(post), path: '/blog/' + slug,
    }));
    assert.ok(html.includes(count + ' registros en dólares'));
    assert.match(html, /<option>MG<\/option>/);
    assert.doesNotMatch(html, /<option>Los /);
    assert.match(html, /data-block="table"/);
  }
});
