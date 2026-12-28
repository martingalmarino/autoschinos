import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sitemap from '../src/app/sitemap';
import robots from '../src/app/robots';
import Breadcrumbs from '../src/components/Breadcrumbs';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { ProposalIndexBody } from '../src/components/blog-proposal/ProposalIndex';
import { getAllPosts, getPostBySlug, getPosts, parsePost } from '../src/lib/blog';
import { brandSlug, modelPath, modelSlug } from '../src/lib/catalog';
import { getModelBySlugs } from '../src/lib/models';
import { BLOG_INDEX_DESCRIPTION, BLOG_INDEX_TITLE, categoryIsIndexable, previousPricesLinkText, priceAnchor, priceMonthLinks } from '../src/lib/blog-seo';
import { pageTitle } from '../src/lib/site';
import { crumbSchema } from '../src/lib/blog-proposal';
import {
  articleCrumbs,
  articleSchemaCrumbs,
  blogPath,
  categoryPageExists,
  loadIndex,
  modelsInPost,
  postsAboutModel,
  presentArticle,
  proposalArticleSchema,
  proposalIndexMetadata,
  proposalPostMetadata,
} from '../src/lib/blog-proposal';
const base = {
  slug: 'nota',
  title: 'Nota',
  date: '2026-11-16',
  description: 'Resumen.',
  category: 'Novedades',
  image: {
    src: '/blog/nota/portada.webp',
    alt: 'Auto de frente',
    credit: 'Imagen: Marca',
    width: 1600,
    height: 900,
  },
  sources: [],
  sections: [{ heading: 'Apartado', paragraphs: ['Párrafo.'] }],
};

function renderArticle(slug: string) {
  const post = getPostBySlug(slug);
  assert.ok(post);
  const path = blogPath({ slug });
  return renderToStaticMarkup(createElement(ProposalArticleBody, { view: presentArticle(post), path }));
}

describe('propuesta de blog', () => {
  it('acepta los bloques nuevos y deja las notas publicadas como están', () => {
    const post = parsePost(
      {
        ...base,
        author: 'Redacción de autoschinos.ar',
        series: 'radar',
        updated: '2026-11-20',
        sections: [
          {
            heading: 'Apartado',
            blocks: [
              {
                type: 'keyfacts',
                title: 'Datos clave',
                items: [{ label: 'Fecha', value: '16 de noviembre de 2026' }],
              },
              { type: 'callout', title: 'Vigencia', text: 'El acuerdo sigue vigente.' },
              { type: 'models', items: [{ brand: 'baic', model: 'x55-ii' }] },
              {
                type: 'table',
                headers: ['Modelo', 'Precio (US$)'],
                rows: [['X55 II', '34.500']],
              },
            ],
          },
        ],
      },
      'nota.json'
    );
    assert.equal(post.series, 'radar');
    assert.equal(post.author, 'Redacción de autoschinos.ar');
    assert.equal(post.updated, '2026-11-20');
    assert.equal(post.sections[0].blocks[0].type, 'keyfacts');
    assert.equal(post.relatedModels, undefined);
    const withModels = parsePost({ ...base, relatedModels: ['haval-h6-2025', 'chery-tiggo-4-pro-2025'] }, 'nota.json');
    assert.deepEqual(withModels.relatedModels, ['haval-h6-2025', 'chery-tiggo-4-pro-2025']);
    assert.throws(() => parsePost({ ...base, series: 'semanal' }, 'nota.json'), /series inválida/);
    assert.throws(() => parsePost({ ...base, relatedModels: ['Haval H6'] }, 'nota.json'), /relatedModels/);
    assert.throws(
      () => parsePost({ ...base, image: { ...base.image, width: 800 } }, 'nota.json'),
      /1200/
    );
    assert.throws(
      () =>
        parsePost(
          {
            ...base,
            sections: [{ heading: 'Apartado', blocks: [{ type: 'models', items: [{ brand: 'BAIC', model: 'X55' }] }] }],
          },
          'nota.json'
        ),
      /slug de la ficha/
    );

    for (const published of getPosts()) {
      if (published.slug === 'precios-autos-chinos-argentina-noviembre-2026') {
        assert.equal(published.series, 'precios-mensuales');
        assert.equal(published.relatedModels?.length, 6);
      } else if (published.slug === 'precios-autos-chinos-argentina-diciembre-2026') {
        assert.equal(published.series, 'precios-mensuales');
      } else {
        assert.equal(published.series, undefined);
      }
      for (const section of published.sections) {
        for (const block of section.blocks) {
          assert.equal(
            ['paragraph', 'subheading', 'list', 'table', 'callout', 'keyfacts'].includes(block.type),
            true
          );
        }
      }
    }
  });

  it('indexa el blog, pagina a sí mismo y deja noindex las categorías chicas', () => {
    const urls = sitemap().map((item) => item.url);
    assert.equal(urls.some((url) => url.includes('propuesta-blog')), false);
    assert.equal(urls.filter((url) => url.endsWith('/blog')).length, 1);
    assert.equal(urls.some((url) => url.includes('/blog/page/')), false);
    assert.equal(urls.filter((url) => url.endsWith('/blog/categoria/precios')).length, 1);
    assert.equal(urls.some((url) => url.includes('/blog/categoria/novedades')), false);

    const rules = robots().rules;
    const rule = Array.isArray(rules) ? rules[0] : rules;
    assert.equal(rule.allow, '/');
    assert.equal(rule.disallow, undefined);

    const index = proposalIndexMetadata();
    const category = proposalIndexMetadata('precios');
    const thin = proposalIndexMetadata('novedades');
    const article = proposalPostMetadata('renault-geely-distribuidor-oficial-argentina');
    assert.deepEqual(index.robots, { index: true, follow: true });
    assert.deepEqual(index.title, {
      absolute: pageTitle(BLOG_INDEX_TITLE),
    });
    assert.equal(index.description, BLOG_INDEX_DESCRIPTION);
    assert.equal(
      index.openGraph && 'description' in index.openGraph ? index.openGraph.description : '',
      BLOG_INDEX_DESCRIPTION
    );
    assert.equal(index.twitter?.description, BLOG_INDEX_DESCRIPTION);
    assert.doesNotMatch(String(index.description), /semana|lunes|viernes|notas publicadas/i);
    assert.equal(
      index.alternates && 'canonical' in index.alternates ? index.alternates.canonical : '',
      'https://www.autoschinos.ar/blog'
    );
    const page = proposalIndexMetadata(undefined, '2');
    assert.equal(
      page.alternates && 'canonical' in page.alternates ? page.alternates.canonical : '',
      'https://www.autoschinos.ar/blog/page/2'
    );
    assert.deepEqual(category.robots, { index: true, follow: true });
    assert.deepEqual(thin.robots, { index: false, follow: true });
    assert.deepEqual(category.title, { absolute: 'Precios: notas de autos chinos en Argentina' });
    assert.equal(article.robots, undefined);
    assert.equal(article.title, 'Renault y Geely anuncian un acuerdo de distribución de vehículos de nuevas energías en Argentina');
    assert.equal(categoryIsIndexable(3), true);
    assert.equal(categoryIsIndexable(2), false);
  });

  it('arma el índice con destacado, filtros y página 2', () => {
    const home = loadIndex();
    assert.ok(home);
    assert.equal(home.featured?.slug, 'precios-autos-chinos-argentina-diciembre-2026');
    assert.equal(home.cards.length, 3);
    assert.equal(home.totalPages, 2);
    assert.deepEqual(
      home.facets.map((facet) => facet.slug),
      ['novedades', 'lanzamientos', 'precios']
    );

    const page = loadIndex(undefined, '2');
    assert.ok(page);
    assert.equal(page.featured, undefined);
    assert.equal(page.cards.length, 2);
    assert.equal(page.cards[0].slug, 'kaiyi-x3-pro-argentina-precio-oficial');
    assert.equal(page.cards[1].slug, 'baic-x55-ii-hybrid-argentina-lanzamiento-precio');

    const prices = loadIndex('precios');
    assert.ok(prices);
    assert.equal(prices.featured?.category, 'Precios');
    assert.equal(prices.cards.every((post) => post.category === 'Precios'), true);

    const html = renderToStaticMarkup(createElement(ProposalIndexBody, { view: home }));
    assert.match(html, /<h1[^>]*>Blog de autos chinos en Argentina<\/h1>/);
    assert.match(html, /Lanzamientos, precios por marca y versión y novedades de los autos chinos que se venden en Argentina\./);
    assert.match(html, /La lista vigente:/);
    assert.doesNotMatch(html, /Tres notas por semana|lunes, miércoles y viernes|por semana|cada semana|una vez por mes|actualizados por mes|Una nota por mes|No se reescribe/i);
    assert.match(html, /Precios de autos chinos en Argentina: lista actualizada de diciembre 2026/);
    assert.match(html, /href="\/blog\/page\/2"/);
    assert.match(html, /Precios del mes/);
    assert.match(html, /Radar de novedades/);
    assert.match(html, /Balance anual/);
    assert.match(html, new RegExp(`href="${blogPath({ slug: home.featured!.slug })}"`));
    assert.match(html, /alt="Logos de Renault Group y Geely/);
    assert.match(html, /Imagen: Renault Argentina/);
    assert.match(html, /href="\/blog\/categoria\/precios"/);
    assert.doesNotMatch(html, /lorem ipsum/i);

    const second = renderToStaticMarkup(createElement(ProposalIndexBody, { view: page }));
    assert.match(second, /Página 2 de 2/);
    assert.match(second, /aria-current="page"/);
    assert.match(second, /BAIC X55 II Hybrid/);
    assert.doesNotMatch(second, /Renault y Geely anuncian un acuerdo/);

    const news = renderToStaticMarkup(createElement(ProposalIndexBody, { view: loadIndex()! }));
    assert.doesNotMatch(news, /Lunes · Miércoles · Viernes/);
    assert.match(news, /aria-current="page"/);
  });

  it('maqueta la nota con hero, índice, datos, tabla, fichas y schema', () => {
    const slug = 'precios-autos-chinos-argentina-noviembre-2026';
    const post = getPostBySlug(slug);
    assert.ok(post);
    const article = presentArticle(post);
    assert.equal(article.series?.id, 'precios-mensuales');
    assert.equal(article.leadKeyfacts?.items[0].value, '16 de noviembre de 2026');
    assert.ok(article.sectionIds.includes('byd'));
    assert.ok(article.railModels.length >= 6);

    for (const model of article.railModels) {
      const found = getModelBySlugs(brandSlug(model.brand), modelSlug(model.nombre));
      assert.equal(found?.id, model.id);
      assert.equal(modelPath(model), `/marcas/${brandSlug(model.brand)}/${modelSlug(model.nombre)}`);
    }
    const paths = article.railModels.map((model) => modelPath(model));
    for (const path of ['/marcas/haval/h6', '/marcas/chery/tiggo-4-pro', '/marcas/mg/new-mg-3']) {
      assert.equal(paths.includes(path), true, path);
    }

    const html = renderArticle(slug);
    assert.match(html, /<h1[^>]*>Los precios de los autos chinos en la Argentina en noviembre de 2026<\/h1>/);
    assert.match(html, /alt="Haval H6 beige, de tres cuartos delanteros, sobre un paseo junto a un puente"/);
    assert.match(html, /Imagen: GWM Argentina/);
    assert.match(html, /href="#byd"/);
    assert.match(html, /data-section="keyfacts"/);
    assert.match(html, /data-block="table"/);
    assert.match(html, /data-label="Precio \(US\$\)"/);
    const crumbs = articleCrumbs(post, blogPath({ slug }));
    const schemaItems = articleSchemaCrumbs(post, blogPath({ slug }));
    assert.deepEqual(
      crumbs.map((item) => item.name),
      ['Inicio', 'Blog', 'Precios', post.title]
    );
    assert.equal(crumbs[1].href, '/blog');
    assert.equal(crumbs[3].href, blogPath({ slug }));
    assert.match(html, /data-section="share"/);
    assert.match(html, /Copiar enlace/);
    assert.doesNotMatch(html, /href="\/acerca-de"/);
    assert.match(html, /Redacción Autoschinos/);
    assert.doesNotMatch(html, /Martín Galmarino/);
    assert.doesNotMatch(html, /Una nota por mes|No se reescribe/);
    assert.match(html, /BlogPosting/);
    assert.match(html, /BreadcrumbList/);
    assert.match(html, /Modelos mencionados/);
    assert.doesNotMatch(html, /lorem ipsum/i);

    const models = html.split('data-section="models"')[1]?.split('Seguir leyendo')[0] || '';
    assert.match(models, /href="\/marcas\/haval\/h6"/);
    assert.match(models, /Ver ficha del Haval H6/);
    assert.match(models, /alt="Haval H6"/);
    assert.doesNotMatch(models, /Consultar precio/);
    assert.doesNotMatch(models, /US\$/);

    const schema = proposalArticleSchema(post, blogPath({ slug }), article.author);
    assert.equal(schema['@type'], 'BlogPosting');
    assert.equal(schema.datePublished, '2026-11-16T12:00:00-03:00');
    assert.equal(schema.dateModified, '2026-12-26T12:00:00-03:00');
    assert.equal(schema.author['@type'], 'Organization');
    assert.equal(schema.author.name, 'Autoschinos');
    assert.equal(schema.author.url, 'https://www.autoschinos.ar');
    assert.equal(schema.publisher['@id'], 'https://www.autoschinos.ar/#organization');
    assert.equal(schema.publisher.logo['@type'], 'ImageObject');
    assert.equal(schema.image.url.startsWith('https://www.autoschinos.ar/'), true);
    assert.equal(schema.image.width >= 1200, true);
    assert.equal(schema.mainEntityOfPage['@id'], `https://www.autoschinos.ar${blogPath({ slug })}`);
    assert.equal(schema.articleSection, 'Precios');
    const schemaCrumbs = crumbSchema(schemaItems);
    assert.deepEqual(
      schemaCrumbs.itemListElement.map((item) => item.name),
      schemaItems.map((item) => item.name)
    );
    assert.deepEqual(
      schemaCrumbs.itemListElement.map((item) => item.item),
      schemaItems.map((item) => `https://www.autoschinos.ar${item.href}`)
    );

    const news = renderArticle('renault-geely-distribuidor-oficial-argentina');
    assert.match(news, /<h1[^>]*>Renault y Geely anuncian/);
    assert.match(news, /Dos comunicados, una marca/);
    assert.match(news, /alt="Logos de Renault Group y Geely/);
    assert.match(news, /Imagen: Renault Argentina/);
    assert.match(news, /href="#el-anuncio-de-renault-y-geely"/);
    assert.equal(news.includes('data-section="models"'), false);
    assert.equal(modelsInPost(getPostBySlug('renault-geely-distribuidor-oficial-argentina')!).length, 0);
    assert.match(news, /https:\/\/www\.autoschinos\.ar\/blog\/renault-geely-distribuidor-oficial-argentina/);
    assert.doesNotMatch(news, /propuesta-blog/);
  });

  it('los posts de precios no muestran la nota interna ni la promesa de frecuencia', () => {
    const slugs = getPosts()
      .filter((post) => post.series === 'precios-mensuales')
      .map((post) => post.slug);
    assert.deepEqual(slugs.sort(), [
      'precios-autos-chinos-argentina-diciembre-2026',
      'precios-autos-chinos-argentina-noviembre-2026',
    ]);

    for (const slug of slugs) {
      const html = renderArticle(slug);
      assert.doesNotMatch(html, /Una nota por mes/);
      assert.doesNotMatch(html, /No se reescribe/);
    }

    const november = getPostBySlug('precios-autos-chinos-argentina-noviembre-2026');
    assert.ok(november);
    const label = previousPricesLinkText(november);
    assert.equal(label, 'Ver los precios de noviembre de 2026');

    const decemberHtml = renderArticle('precios-autos-chinos-argentina-diciembre-2026');
    assert.match(decemberHtml, new RegExp(`>${label}<`));
    assert.match(
      decemberHtml,
      /href="\/blog\/precios-autos-chinos-argentina-noviembre-2026"/
    );
    assert.equal(getPostBySlug('precios-autos-chinos-argentina-noviembre-2026')?.slug, november.slug);

    const novemberHtml = renderArticle(november.slug);
    assert.doesNotMatch(novemberHtml, /Ver los precios de/);
    assert.doesNotMatch(novemberHtml, /Mes anterior|Mes siguiente|Listas mensuales/);
  });

  it('arma la serie mensual, el ancla de precios y las notas de una ficha', () => {
    const november = parsePost(
      {
        ...base,
        slug: 'precios-noviembre',
        series: 'precios-mensuales',
        date: '2026-11-16',
        image: { ...base.image, src: '/blog/precios-noviembre/portada.webp' },
      },
      'noviembre.json'
    );
    const december = parsePost(
      {
        ...base,
        slug: 'precios-diciembre',
        series: 'precios-mensuales',
        date: '2026-12-16',
        image: { ...base.image, src: '/blog/precios-diciembre/portada.webp' },
      },
      'diciembre.json'
    );
    const links = priceMonthLinks(december, [november, december]);
    assert.equal(links?.previous?.slug, 'precios-noviembre');
    assert.equal(links?.next, undefined);
    assert.equal(priceMonthLinks(november, [november, december])?.next?.slug, 'precios-diciembre');
    assert.equal(
      priceAnchor(november),
      'Precios de autos chinos en Argentina: lista actualizada de noviembre 2026'
    );

    const h6 = getModelBySlugs('haval', 'h6');
    assert.ok(h6);
    const notes = postsAboutModel(h6);
    assert.equal(
      notes.some((post) => post.slug === 'precios-autos-chinos-argentina-noviembre-2026'),
      true
    );
    const song = getModelBySlugs('byd', 'song-pro-dm-i');
    assert.ok(song);
    assert.equal(
      postsAboutModel(song).some((post) => post.slug === 'byd-ti7-argentina-precio-oficial'),
      true
    );
  });

  it('no enlaza una categoría cuya página no existe', () => {
    const live = getPosts();
    const index = loadIndex();
    assert.ok(index);
    const indexHtml = renderToStaticMarkup(createElement(ProposalIndexBody, { view: index }));
    for (const href of categoryHrefs(indexHtml)) {
      const slug = href.slice('/blog/categoria/'.length).split('/')[0];
      assert.equal(categoryPageExists(slug, live), true, href);
      assert.notEqual(loadIndex(slug), null, href);
    }

    for (const post of getAllPosts()) {
      const path = blogPath({ slug: post.slug });
      const html = renderToStaticMarkup(
        createElement(ProposalArticleBody, { view: presentArticle(post), path })
      );
      const crumbs = articleCrumbs(post, path);
      const crumbHtml = renderToStaticMarkup(createElement(Breadcrumbs, { items: crumbs }));
      const schema = JSON.stringify(crumbSchema(articleSchemaCrumbs(post, path)));
      for (const href of [...categoryHrefs(html), ...categoryHrefs(crumbHtml)]) {
        const slug = href.slice('/blog/categoria/'.length).split('/')[0];
        assert.equal(categoryPageExists(slug, live), true, `${post.slug} ${href}`);
        assert.notEqual(loadIndex(slug), null, href);
      }
      for (const match of schema.matchAll(/\/blog\/categoria\/([a-z0-9-]+)/g)) {
        assert.equal(categoryPageExists(match[1], live), true, `${post.slug} ${match[0]}`);
      }
    }

    const scheduled = getAllPosts().find((post) => post.slug === 'haval-jolion-hev-vs-chery-tiggo-4-pro');
    assert.ok(scheduled);
    const path = blogPath({ slug: scheduled.slug });
    const html = renderToStaticMarkup(
      createElement(ProposalArticleBody, { view: presentArticle(scheduled), path })
    );
    assert.match(html, />Comparativas</);
    assert.doesNotMatch(html, /href="\/blog\/categoria\/comparativas"/);
    const crumbs = articleCrumbs(scheduled, path);
    assert.equal(crumbs[2]?.name, 'Comparativas');
    assert.equal(crumbs[2]?.href, undefined);
    const schemaCrumbs = articleSchemaCrumbs(scheduled, path);
    if (categoryPageExists('comparativas', live)) {
      assert.equal(schemaCrumbs[2]?.href, '/blog/categoria/comparativas');
      assert.equal(JSON.stringify(crumbSchema(schemaCrumbs)).includes('/blog/categoria/comparativas'), true);
    } else {
      assert.equal(schemaCrumbs.some((item) => item.name === 'Comparativas'), false);
      assert.equal(JSON.stringify(crumbSchema(schemaCrumbs)).includes('/blog/categoria/comparativas'), false);
    }
    const published = getPosts(Date.parse('2026-12-17T14:00:00-03:00'));
    assert.equal(loadIndex('comparativas', undefined, Date.parse('2026-12-17T14:00:00-03:00')) != null, true);
    assert.equal(articleCrumbs(scheduled, path, published)[2]?.name, 'Comparativas');
    assert.equal(articleCrumbs(scheduled, path, published)[2]?.href, undefined);
  });
});

function categoryHrefs(html: string): string[] {
  return [...html.matchAll(/href="(\/blog\/categoria\/[^"]+)"/g)].map((match) => match[1]);
}
