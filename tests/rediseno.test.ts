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
  const noviembre = getAllPosts().find((item) => item.slug === 'precios-autos-chinos-argentina-noviembre-2026');
  assert.ok(noviembre);
  const noviembreHtml = renderToStaticMarkup(createElement(ProposalArticleBody, {
    view: presentArticle(noviembre),
    path: '/blog/' + noviembre.slug,
  }));
  assert.ok(noviembreHtml.includes('55 registros en dólares'));
  assert.match(noviembreHtml, /<option>MG<\/option>/);
  assert.doesNotMatch(noviembreHtml, /<option>Los /);
  assert.match(noviembreHtml, /data-block="table"/);

  // Diciembre lleva la moneda dentro de la celda y el encabezado «Precio».
  // El selector solo lee «Precio (US$)» y un número pelado, así que no arma filas.
  const diciembre = getAllPosts().find((item) => item.slug === 'precios-autos-chinos-argentina-diciembre-2026');
  assert.ok(diciembre);
  const diciembreHtml = renderToStaticMarkup(createElement(ProposalArticleBody, {
    view: presentArticle(diciembre),
    path: '/blog/' + diciembre.slug,
  }));
  assert.equal(diciembreHtml.includes('registros en dólares'), false);
  assert.match(diciembreHtml, /data-block="table"/);
  assert.match(diciembreHtml, /US\$ 34\.500/);
});
