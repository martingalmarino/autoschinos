import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it } from 'node:test';
import BrandPills from '../src/components/BrandPills';
import Hero from '../src/components/Hero';
import ModelDetail from '../src/components/ModelDetail';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { getPostBySlug } from '../src/lib/blog';
import { presentArticle } from '../src/lib/blog-proposal';
import { loadHomeEditorial, selectHomeSlides } from '../src/lib/home-destacados';
import { toListingCards } from '../src/lib/listing-card';
import { getModelBySlugs, publishedModels } from '../src/lib/models';

const MOBILE_SLOT = 'calc(100vw - 2rem)';

describe('prioridad de la imagen LCP', () => {
  it('prioriza la Tiggo 7 Pro, primer slide de la home, y reserva su ancho real', () => {
    const slides = toListingCards(selectHomeSlides(publishedModels(), loadHomeEditorial()));
    assert.equal(slides[0]?.id, 'chery-tiggo-7-pro-2026');
    const html = renderToStaticMarkup(createElement(Hero, { slides }));
    assert.match(html, /chery-tiggo-7-pro-2026\.jpg/);
    assert.match(html, /fetchpriority="high"/i);
    assert.match(html, /rel="preload"[\s\S]*chery-tiggo-7-pro-2026\.jpg/);
    assert.match(html, new RegExp(MOBILE_SLOT.replace(/[()]/g, '\\$&')));
    assert.doesNotMatch(html, /sizes="\(min-width: 768px\) 50vw, 100vw"/);
    const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
    assert.equal(images.length, 1);
    assert.match(images[0], /chery-tiggo-7-pro-2026\.jpg/);
    assert.match(images[0], /fetchpriority="high"/i);
    assert.doesNotMatch(images[0], /loading="lazy"/);
  });

  it('prioriza la foto principal de la ficha y deja el resto en lazy', () => {
    const model = getModelBySlugs('byd', 'dolphin-mini');
    assert.ok(model);
    const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
    const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
    assert.ok(images.length > 1);
    assert.match(images[0], /byd-dolphin-mini-2025\.jpg/);
    assert.match(images[0], /fetchpriority="high"/i);
    assert.match(images[0], /sizes="[^"]*calc\(100vw - 2rem\)"/);
    assert.doesNotMatch(images[0], /loading="lazy"/);
    assert.match(html, /rel="preload"[\s\S]*byd-dolphin-mini-2025\.jpg/);
    assert.match(html, /fetchpriority="high"/i);
    assert.ok(images.slice(1).every((image) => /loading="lazy"/.test(image)));
  });

  it('prioriza la portada del post y no las imágenes siguientes', () => {
    const post = getPostBySlug('byd-ti7-argentina-precio-oficial');
    assert.ok(post);
    const html = renderToStaticMarkup(createElement(ProposalArticleBody, {
      view: presentArticle(post),
      path: '/blog/byd-ti7-argentina-precio-oficial',
    }));
    const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
    assert.ok(images.length > 1);
    assert.match(images[0], /fetchpriority="high"/i);
    assert.match(images[0], /sizes="[^"]*588px/);
    assert.match(images[0], /calc\(100vw - 2rem\)/);
    assert.doesNotMatch(images[0], /loading="lazy"/);
    assert.match(html, /rel="preload"/);
    assert.ok(images.slice(1).every((image) => /loading="lazy"/.test(image)));
  });

  it('no precarga los logos de marca de la home', () => {
    const html = renderToStaticMarkup(createElement(BrandPills));
    const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
    assert.ok(images.length > 5);
    assert.ok(images.every((image) => /loading="lazy"/.test(image)));
    assert.doesNotMatch(html, /rel="preload"/);
  });
});
