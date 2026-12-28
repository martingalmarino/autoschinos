import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it } from 'node:test';
import Hero from '../src/components/Hero';
import ModelDetail from '../src/components/ModelDetail';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { getPostBySlug } from '../src/lib/blog';
import { presentArticle } from '../src/lib/blog-proposal';
import { loadHomeEditorial, selectHomeSlides } from '../src/lib/home-destacados';
import { toListingCards } from '../src/lib/listing-card';
import { getModelBySlugs, publishedModels } from '../src/lib/models';

const HERO_SIZES = '(min-width: 768px) 50vw, 100vw';

describe('prioridad de la imagen LCP', () => {
  it('prioriza la imagen del primer slide de la home con los sizes de producción', () => {
    const slides = toListingCards(selectHomeSlides(publishedModels(), loadHomeEditorial()));
    const firstImage = slides[0]?.imagen;
    assert.ok(firstImage);
    const encodedImage = encodeURIComponent(firstImage);
    const html = renderToStaticMarkup(createElement(Hero, { slides }));
    assert.ok(html.includes(firstImage) || html.includes(encodedImage));
    assert.match(html, /fetchpriority="high"/i);
    const preload = html.match(/<link\b[^>]*rel="preload"[^>]*>/)?.[0] ?? '';
    assert.ok(preload.includes(firstImage) || preload.includes(encodedImage));
    assert.match(preload, /fetchpriority="high"/i);
    assert.match(html, new RegExp(`sizes="${HERO_SIZES.replace(/[()]/g, '\\$&')}"`));
    const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
    assert.equal(images.length, 1);
    assert.ok(images[0].includes(firstImage) || images[0].includes(encodedImage));
    assert.match(images[0], /fetchpriority="high"/i);
    assert.doesNotMatch(images[0], /loading="lazy"/);
  });

  it('precarga la imagen del slide renderizado aunque cambie la ruta', () => {
    const slides = toListingCards(selectHomeSlides(publishedModels(), loadHomeEditorial()));
    const first = slides[0];
    assert.ok(first);
    const renderedImage = '/home/slider/chery-tiggo-7-pro-2026.webp';
    const html = renderToStaticMarkup(createElement(Hero, {
      slides: [{ ...first, imagen: renderedImage }, ...slides.slice(1)],
    }));
    const encodedImage = encodeURIComponent(renderedImage);
    const encodedPrevious = encodeURIComponent(first.imagen);
    const preload = html.match(/<link\b[^>]*rel="preload"[^>]*>/)?.[0] ?? '';
    assert.ok(preload.includes(renderedImage) || preload.includes(encodedImage));
    assert.match(preload, /fetchpriority="high"/i);
    if (first.imagen !== renderedImage) {
      assert.equal(preload.includes(first.imagen) || preload.includes(encodedPrevious), false);
    }
    const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
    assert.equal(images.length, 1);
    assert.ok(images[0].includes(renderedImage) || images[0].includes(encodedImage));
    assert.match(images[0], /fetchpriority="high"/i);
    assert.doesNotMatch(images[0], /loading="lazy"/);
  });

  it('prioriza la foto principal de la ficha y deja el resto en lazy', () => {
    const model = getModelBySlugs('byd', 'dolphin-mini');
    assert.ok(model);
    const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
    const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
    assert.ok(images.length > 1);
    assert.match(images[0], /byd-dolphin-mini-2025\.webp/);
    assert.match(images[0], /fetchpriority="high"/i);
    assert.doesNotMatch(images[0], /srcset=/i);
    assert.doesNotMatch(images[0], /sizes=/i);
    assert.doesNotMatch(images[0], /loading="lazy"/);
    assert.match(html, /rel="preload"[\s\S]*byd-dolphin-mini-2025\.webp/);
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
    assert.match(images[0], /decoding="sync"/);
    assert.match(
      images[0],
      /sizes="\(min-width: 1024px\) 600px, \(min-width: 640px\) calc\(100vw - 3rem\), calc\(100vw - 2rem\)"/
    );
    assert.doesNotMatch(images[0], /loading="lazy"/);
    assert.match(html, /rel="preload"/);
    assert.ok(images.slice(1).every((image) => /loading="lazy"/.test(image)));
  });

  it('prioriza la portada de furgones y deja el blog en ISR, sin la serif sin uso', () => {
    const post = getPostBySlug(
      'furgones-utilitarios-chinos-argentina',
      Date.parse('2026-12-20T12:00:00-03:00')
    );
    assert.ok(post);
    const html = renderToStaticMarkup(createElement(ProposalArticleBody, {
      view: presentArticle(post),
      path: '/blog/furgones-utilitarios-chinos-argentina',
    }));
    const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
    assert.match(images[0], /furgones-utilitarios-chinos-argentina/);
    assert.match(images[0], /fetchpriority="high"/i);
    assert.match(images[0], /decoding="sync"/);
    assert.doesNotMatch(images[0], /loading="lazy"/);
    assert.match(html, /rel="preload"[\s\S]*furgones-utilitarios-chinos-argentina/);
    assert.match(html, /fetchpriority="high"/i);
    assert.ok(images.slice(1).every((image) => /loading="lazy"/.test(image)));

    const root = path.resolve(__dirname, '..');
    const clock = fs.readFileSync(path.join(root, 'src/lib/publish-clock.ts'), 'utf8');
    assert.doesNotMatch(clock, /await connection/);
    assert.doesNotMatch(clock, /from 'next\/server'/);
    const page = fs.readFileSync(path.join(root, 'src/app/blog/[slug]/page.tsx'), 'utf8');
    assert.match(page, /export const revalidate = 60/);
    assert.doesNotMatch(page, /connection\s*\(/);
    const layout = fs.readFileSync(path.join(root, 'src/app/blog/layout.tsx'), 'utf8');
    assert.doesNotMatch(layout, /Source_Serif|next\/font/);
    const rootLayout = fs.readFileSync(path.join(root, 'src/app/layout.tsx'), 'utf8');
    assert.match(rootLayout, /display:\s*'swap'/);
    assert.match(rootLayout, /subsets:\s*\['latin'\]/);
    assert.match(rootLayout, /preload:\s*true/);
  });
});
