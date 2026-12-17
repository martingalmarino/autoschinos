import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import {
  MONTHLY_PRICES_SERIES,
  getPosts,
  latestMonthlyPricesPost,
  monthlyPricesLinkText,
  parsePost,
  type BlogPost,
  type BlogSeries,
} from '../src/lib/blog';
import { getAllModels } from '../src/lib/models';

const NOVEMBER_SLUG = 'precios-autos-chinos-argentina-noviembre-2026';

function draft(partial: Pick<BlogPost, 'slug' | 'date' | 'category'> & { series?: BlogSeries }): BlogPost {
  return {
    title: partial.slug,
    description: 'Resumen.',
    image: { src: '/blog/x/a.webp', alt: 'Auto', credit: 'Imagen: Marca', width: 1, height: 1 },
    sources: [],
    sections: [],
    ...partial,
  };
}

describe('enlace al relevamiento mensual de precios', () => {
  it('elige el post de la serie más nuevo y no una nota de un solo modelo', () => {
    const posts = getPosts();
    const november = posts.find((post) => post.slug === NOVEMBER_SLUG);
    assert.ok(november);
    assert.equal(november.series, MONTHLY_PRICES_SERIES);
    assert.equal(
      posts.filter((post) => post.series === MONTHLY_PRICES_SERIES).map((post) => post.slug).join(','),
      NOVEMBER_SLUG
    );
    assert.equal(latestMonthlyPricesPost(posts)?.slug, NOVEMBER_SLUG);
    assert.equal(
      monthlyPricesLinkText(november),
      'Precios de autos chinos en Argentina: lista actualizada de noviembre 2026'
    );

    const december = draft({
      slug: 'precios-autos-chinos-argentina-diciembre-2026',
      date: '2026-12-16',
      category: 'Precios',
      series: MONTHLY_PRICES_SERIES,
    });
    const singleModel = draft({
      slug: 'nota-de-un-modelo',
      date: '2026-12-20',
      category: 'Precios',
    });
    const older = draft({
      slug: 'precios-viejos',
      date: '2026-10-01',
      category: 'Precios',
      series: MONTHLY_PRICES_SERIES,
    });

    assert.equal(latestMonthlyPricesPost([november, singleModel, older])?.slug, NOVEMBER_SLUG);
    assert.equal(
      latestMonthlyPricesPost([november, december, singleModel])?.slug,
      december.slug
    );
    assert.equal(
      monthlyPricesLinkText(december),
      'Precios de autos chinos en Argentina: lista actualizada de diciembre 2026'
    );
    assert.equal(latestMonthlyPricesPost([singleModel]), undefined);
  });

  it('la home muestra el ancla descriptivo y el destino del post, sin URL visible', () => {
    const home = renderToStaticMarkup(
      createElement(FeaturedCatalog, { models: getAllModels() })
    );
    const label = 'Precios de autos chinos en Argentina: lista actualizada de noviembre 2026';
    assert.equal(home.includes(label), true);
    assert.match(home, new RegExp(`href="/blog/${NOVEMBER_SLUG}"`));
    assert.match(home, /Actualizado el 16 de noviembre de 2026/);
    assert.doesNotMatch(home, /https?:\/\//);
    assert.doesNotMatch(home, /USD|Lista del/);
  });

  it('rechaza una serie mal formada', () => {
    const base = {
      slug: 'nota',
      title: 'Nota',
      date: '2026-11-16',
      description: 'Resumen.',
      category: 'Precios',
      image: {
        src: '/blog/nota/portada.webp',
        alt: 'Auto de frente',
        credit: 'Imagen: Marca',
        width: 1600,
        height: 900,
      },
      sources: [{ title: 'Fuente' }],
      sections: [{ heading: 'Apartado', paragraphs: ['Párrafo.'] }],
    };
    assert.equal(parsePost({ ...base, series: MONTHLY_PRICES_SERIES }, 'nota.json').series, MONTHLY_PRICES_SERIES);
    assert.throws(() => parsePost({ ...base, series: 'Precios mensuales' }, 'nota.json'), /series inválida/);
  });
});
