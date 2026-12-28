import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import {
  MONTHLY_PRICES_SERIES,
  editorialDateTime,
  getPosts,
  latestMonthlyPricesPost,
  monthlyPricesLinkText,
  parsePost,
  postModifiedDate,
  type BlogPost,
  type BlogSeries,
} from '../src/lib/blog';
import { catalogContentStamp, formatCatalogDate } from '../src/lib/content-dates';
import { getAllModels } from '../src/lib/models';

const NOVEMBER_SLUG = 'precios-autos-chinos-argentina-noviembre-2026';
const DECEMBER_SLUG = 'precios-autos-chinos-argentina-diciembre-2026';
const SINGLE_MODEL_SLUGS = [
  'kaiyi-x3-pro-argentina-precio-oficial',
  'byd-ti7-argentina-precio-oficial',
];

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
    const decemberPost = posts.find((post) => post.slug === DECEMBER_SLUG);
    assert.ok(decemberPost);
    assert.equal(decemberPost.series, MONTHLY_PRICES_SERIES);
    assert.equal(
      posts
        .filter((post) => post.series === MONTHLY_PRICES_SERIES)
        .map((post) => post.slug)
        .join(','),
      `${DECEMBER_SLUG},${NOVEMBER_SLUG}`
    );
    assert.equal(latestMonthlyPricesPost(posts)?.slug, DECEMBER_SLUG);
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
    const label = 'Precios de autos chinos en Argentina: lista actualizada de diciembre 2026';
    assert.equal(home.includes(label), true);
    assert.match(home, new RegExp(`href="/blog/${DECEMBER_SLUG}"`));
    assert.match(
      home,
      new RegExp(`Actualizado el ${formatCatalogDate(catalogContentStamp().at)}`)
    );
    assert.doesNotMatch(home, /https?:\/\//);
    assert.doesNotMatch(home, /USD|Lista del/);
  });

  it('fecha el relevamiento de diciembre el 16 y lo deja como nota vigente', () => {
    const posts = getPosts();
    const december = posts.find((post) => post.slug === DECEMBER_SLUG);
    assert.ok(december);
    assert.equal(december.date, '2026-12-16');
    assert.equal(december.updated, '2026-12-28');
    assert.equal(editorialDateTime(december.date), '2026-12-16T12:00:00-03:00');
    assert.equal(editorialDateTime(postModifiedDate(december)), '2026-12-28T12:00:00-03:00');
    assert.equal(latestMonthlyPricesPost(posts)?.slug, DECEMBER_SLUG);
    assert.equal(
      monthlyPricesLinkText(december),
      'Precios de autos chinos en Argentina: lista actualizada de diciembre 2026'
    );

    for (const slug of SINGLE_MODEL_SLUGS) {
      const post = posts.find((item) => item.slug === slug);
      assert.ok(post, slug);
      assert.equal(post.category, 'Precios');
      assert.equal(post.series, undefined);
      assert.notEqual(latestMonthlyPricesPost(posts)?.slug, slug);
    }
  });

  it('lista el Jolion HEV Supreme a US$ 28.990 y no dice que salió del sitio', () => {
    const december = getPosts().find((post) => post.slug === DECEMBER_SLUG);
    assert.ok(december);
    const text = JSON.stringify(december);
    assert.equal(text.includes('ya no aparece'), false);

    const gwm = december.sections.find((section) => section.heading.startsWith('GWM'));
    const table = gwm?.blocks.find((block) => block.type === 'table');
    assert.ok(table && table.type === 'table');
    assert.ok(
      table.rows.some(
        (row) => row[0] === 'Haval Jolion HEV' && row[1] === 'Supreme' && row[2] === '28.990'
      )
    );
    assert.equal(
      december.sources.some((source) => source.url === 'https://gwm.com.ar/modelos/jolion-hev'),
      true
    );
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
