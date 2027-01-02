import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sharp from 'sharp';
import sitemap from '../src/app/sitemap';
import { generateMetadata as postMetadata } from '../src/app/blog/[slug]/page';
import { generateMetadata as previewMetadata } from '../src/app/blog/preview/[slug]/page';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { ProposalIndexBody } from '../src/components/blog-proposal/ProposalIndex';
import {
  MAX_BODY_IMAGE_BYTES,
  MIN_BODY_IMAGE_WIDTH,
  MONTHLY_PRICES_SERIES,
  bodyImagesOf,
  charLength,
  getAllPosts,
  getPostBySlug,
  getPostForPreview,
  getPosts,
  getPreviewOnlyPosts,
  monthlyPricesSeoTitle,
  parsePost,
  postSeoTitle,
  publishedImagePath,
  type BlogPost,
} from '../src/lib/blog';
import { inspectImageFile } from '../src/lib/blog-image-file';
import { loadIndex, loadTagIndex, presentArticle, tagIsLinked, tagPageExists } from '../src/lib/blog-proposal';
import { tagGroups, tagIsIndexable, tagPath } from '../src/lib/blog-seo';
import { SITE_NAME } from '../src/lib/site';

const PREVIEW_SLUG = 'prueba-formato-blog-enero';
const ELECTRICOS = 'autos-chinos-electricos-argentina';
const SAMPLE_SLUGS = [
  'baic-x55-ii-hybrid-argentina-lanzamiento-precio',
  'kaiyi-x3-pro-argentina-precio-oficial',
  ELECTRICOS,
  'precios-autos-chinos-argentina-diciembre-2026',
  'haval-jolion-hev-vs-chery-tiggo-4-pro',
  'chery-q-preventa-argentina',
];

const bodyImage = {
  type: 'image' as const,
  src: '/blog/nota-enero/cuerpo-1.webp',
  alt: 'Puerto de carga visto de costado',
  credit: 'Imagen: BYD Argentina',
  width: 1200,
  height: 675,
};

const base = {
  slug: 'nota-enero',
  title: 'BYD Dolphin Mini en Argentina: autonomía y carga',
  seoTitle: 'BYD Dolphin Mini: autonomía, carga y precios en Argentina 2027',
  date: '2027-01-15',
  description: 'Resumen de prueba para el formato de enero, sin publicar.',
  category: 'Novedades',
  tags: ['BYD', 'Dolphin Mini', 'eléctricos'],
  image: {
    src: '/blog/nota-enero/portada.webp',
    alt: 'Auto de frente en la calle',
    credit: 'Imagen: Marca',
    width: 1600,
    height: 900,
  },
  sources: [],
  sections: [{ heading: 'Apartado', paragraphs: ['Párrafo de prueba.'], blocks: [bodyImage] }],
};

function previewPost(): BlogPost {
  const post = getPostForPreview(PREVIEW_SLUG, Date.parse('2099-01-01T00:00:00-03:00'));
  assert.ok(post);
  return post;
}

function articleHtml(post: BlogPost): string {
  return renderToStaticMarkup(
    createElement(ProposalArticleBody, { view: presentArticle(post), path: `/blog/${post.slug}` })
  );
}

describe('formato de enero: seoTitle, tags e imágenes', () => {
  it('valida el largo del seoTitle, el prefijo de marca o modelo y el mínimo de tags', () => {
    const seoTitle = 'BYD Dolphin Mini: autonomía, carga y precios en Argentina 2027';
    assert.equal(charLength(seoTitle), 62);
    const post = parsePost({ ...base, seoTitle }, 'nota-enero.json');
    assert.equal(post.seoTitle, seoTitle);
    assert.deepEqual(post.tags, base.tags);

    assert.throws(
      () => parsePost({ ...base, seoTitle: 'BYD Dolphin Mini: autonomía y carga' }, 'nota-enero.json'),
      /60 y 65/
    );
    assert.throws(
      () =>
        parsePost(
          {
            ...base,
            seoTitle: 'BYD Dolphin Mini: autonomía, carga, precios y versiones en Argentina 2027',
          },
          'nota-enero.json'
        ),
      /60 y 65/
    );
    assert.throws(
      () =>
        parsePost(
          { ...base, seoTitle: 'Autonomía, carga y precios del Dolphin Mini en Argentina 2027' },
          'nota-enero.json'
        ),
      /marca o un modelo del catálogo/
    );
    assert.throws(() => parsePost({ ...base, seoTitle, tags: ['BYD', 'Dolphin Mini'] }, 'nota-enero.json'), /tags/);
    assert.throws(
      () => parsePost({ ...base, title: 'BYD Dolphin Mini en Argentina: autonomía, carga, versiones, precios y equipamiento' }, 'nota-enero.json'),
      /80 caracteres/
    );

    const legacy = parsePost(
      {
        ...base,
        date: '2026-12-19',
        title: 'Autonomía, carga y precios de los autos chinos eléctricos en Argentina',
        seoTitle: 'Autos chinos eléctricos: autonomía, carga y precios en Argentina',
        tags: undefined,
        sections: [{ heading: 'Apartado', paragraphs: ['Párrafo de prueba.'] }],
      },
      'nota-enero.json'
    );
    assert.equal(legacy.seoTitle, 'Autos chinos eléctricos: autonomía, carga y precios en Argentina');
    assert.equal(legacy.tags, undefined);
  });

  it('acepta un seoTitle que empieza por una marca o un modelo del catálogo, y rechaza el que no', () => {
    const byBrand = 'BYD Dolphin Mini: autonomía, carga y precios en Argentina 2027';
    const byModel = 'Dolphin Mini: autonomía, carga y precios publicados en Argentina';
    assert.equal(charLength(byBrand), 62);
    assert.equal(charLength(byModel), 64);

    const branded = parsePost({ ...base, seoTitle: byBrand }, 'nota-enero.json');
    assert.equal(branded.seoTitle, byBrand);

    const modeled = parsePost(
      { ...base, seoTitle: byModel, tags: ['eléctricos', 'autonomía', 'carga'] },
      'nota-enero.json'
    );
    assert.equal(modeled.seoTitle, byModel);

    const comparisonTitle = 'Haval Jolion vs Chery Tiggo 4 Pro: consumo, motor y precios 2027';
    assert.equal(charLength(comparisonTitle), 64);
    const comparison = parsePost(
      {
        ...base,
        seoTitle: comparisonTitle,
        tags: ['Haval', 'Chery', 'comparativa'],
      },
      'nota-enero.json'
    );
    assert.equal(comparison.seoTitle, comparisonTitle);

    const topicTitle = 'Eléctricos: autonomía, carga y precios publicados en Argentina';
    const inventedTitle = 'Acme Roadster: autonomía, carga y precios publicados en Argentina';
    assert.equal(charLength(topicTitle), 62);
    assert.equal(charLength(inventedTitle), 65);
    assert.throws(
      () =>
        parsePost(
          {
            ...base,
            seoTitle: topicTitle,
            tags: ['eléctricos', 'autonomía', 'carga'],
          },
          'nota-enero.json'
        ),
      /catálogo/
    );
    assert.throws(
      () =>
        parsePost(
          {
            ...base,
            seoTitle: inventedTitle,
            tags: ['Acme', 'Roadster', 'eléctricos'],
          },
          'nota-enero.json'
        ),
      /catálogo/
    );
  });

  it('en los posts mensuales de precios valida el seoTitle con la forma fija, no el largo ni el prefijo', () => {
    const monthlySeoTitle = 'Precios de autos chinos en Argentina, enero 2027';
    assert.equal(monthlyPricesSeoTitle('2027-01-02'), monthlySeoTitle);
    assert.equal(charLength(monthlySeoTitle), 48);

    const monthly = {
      ...base,
      slug: 'precios-autos-chinos-argentina-enero-2027',
      title: 'Precios de autos chinos en Argentina: enero 2027',
      seoTitle: monthlySeoTitle,
      date: '2027-01-02',
      category: 'Precios',
      series: MONTHLY_PRICES_SERIES,
      image: {
        ...base.image,
        src: '/blog/precios-autos-chinos-argentina-enero-2027/portada.webp',
      },
      sections: [
        {
          heading: 'Apartado',
          paragraphs: ['Párrafo de prueba.'],
          blocks: [
            {
              ...bodyImage,
              src: '/blog/precios-autos-chinos-argentina-enero-2027/cuerpo-1.webp',
            },
          ],
        },
      ],
    };

    const parsed = parsePost(monthly, 'precios-autos-chinos-argentina-enero-2027.json');
    assert.equal(parsed.seoTitle, monthlySeoTitle);

    assert.throws(
      () =>
        parsePost(
          {
            ...monthly,
            seoTitle: 'BYD, Chery y MG: precios de autos chinos en Argentina, enero 2027',
          },
          'precios-autos-chinos-argentina-enero-2027.json'
        ),
      /post mensual de precios/
    );
    assert.throws(
      () =>
        parsePost(
          { ...monthly, seoTitle: 'Precios de autos chinos en Argentina, febrero 2027' },
          'precios-autos-chinos-argentina-enero-2027.json'
        ),
      /post mensual de precios/
    );
    assert.throws(
      () => parsePost({ ...monthly, seoTitle: monthly.title }, 'precios-autos-chinos-argentina-enero-2027.json'),
      /post mensual de precios/
    );

    assert.throws(() => parsePost({ ...base, seoTitle: monthlySeoTitle }, 'nota-enero.json'), /60 y 65/);
    assert.throws(
      () => parsePost({ ...base, category: 'Precios', seoTitle: monthlySeoTitle }, 'nota-enero.json'),
      /60 y 65/
    );
    assert.throws(
      () => parsePost({ ...base, series: MONTHLY_PRICES_SERIES, seoTitle: monthlySeoTitle }, 'nota-enero.json'),
      /60 y 65/
    );

    const published = getAllPosts().find((post) => post.slug === 'precios-autos-chinos-argentina-enero-2027');
    assert.ok(published);
    assert.equal(published.category, 'Precios');
    assert.equal(published.series, MONTHLY_PRICES_SERIES);
    assert.equal(published.seoTitle, monthlyPricesSeoTitle(published.date));
  });

  it('desde 2027 exige seoTitle, tags e imágenes, y deja opcionales los posts anteriores', () => {
    const seoTitle = 'BYD Dolphin Mini: autonomía, carga y precios en Argentina 2027';
    const image = {
      type: 'image',
      src: '/blog/nota-enero/cuerpo-1.webp',
      alt: 'Puerto de carga visto de costado',
      credit: 'Imagen: BYD Argentina',
      width: 1200,
      height: 675,
    };
    const january = {
      ...base,
      seoTitle,
      publishAt: '2027-01-15T10:00:00-03:00',
      sections: [{ heading: 'Apartado', paragraphs: ['Párrafo de prueba.'], blocks: [image] }],
    };

    const valid = parsePost(january, 'nota-enero.json');
    assert.equal(valid.seoTitle, seoTitle);
    assert.equal(valid.tags?.length, 3);
    assert.equal(bodyImagesOf(valid).length, 1);

    assert.throws(() => parsePost({ ...january, seoTitle: undefined }, 'nota-enero.json'), /seoTitle/);
    assert.throws(() => parsePost({ ...january, tags: ['BYD', 'Dolphin Mini'] }, 'nota-enero.json'), /tags/);
    assert.throws(
      () => parsePost({ ...january, sections: [{ heading: 'Apartado', paragraphs: ['Párrafo de prueba.'] }] }, 'nota-enero.json'),
      /entre 1 y 3/
    );
    assert.throws(
      () =>
        parsePost(
          { ...january, sections: [{ heading: 'Apartado', blocks: [{ ...image, alt: '' }] }] },
          'nota-enero.json'
        ),
      /alt/
    );
    assert.throws(
      () =>
        parsePost(
          { ...january, sections: [{ heading: 'Apartado', blocks: [{ ...image, credit: '' }] }] },
          'nota-enero.json'
        ),
      /credit/
    );

    const earlier = parsePost(
      {
        ...base,
        date: '2026-12-31',
        publishAt: '2026-12-31T23:59:59-03:00',
        seoTitle: undefined,
        tags: undefined,
        sections: [{ heading: 'Apartado', paragraphs: ['Párrafo de prueba.'] }],
      },
      'nota-enero.json'
    );
    assert.equal(earlier.seoTitle, undefined);
    assert.equal(earlier.tags, undefined);
    assert.equal(bodyImagesOf(earlier).length, 0);

    assert.throws(
      () =>
        parsePost(
          {
            ...base,
            date: '2027-01-15',
            publishAt: undefined,
            seoTitle: undefined,
          },
          'nota-enero.json'
        ),
      /seoTitle/
    );

    const dated = parsePost({ ...base, publishAt: undefined }, 'nota-enero.json');
    assert.equal(dated.publishAt, undefined);
    assert.equal(dated.seoTitle, base.seoTitle);
    assert.equal(dated.tags?.length, 3);
    assert.equal(bodyImagesOf(dated).length, 1);
  });

  it('los posts publicados o programados actuales siguen pasando sin los campos de enero', () => {
    const posts = getAllPosts();
    assert.ok(posts.length > 0);
    for (const post of posts) {
      const january =
        (post.publishAt != null && post.publishAt >= '2027-01-01T00:00:00-03:00') ||
        (post.publishAt == null && post.date >= '2027-01-01');
      if (january) {
        assert.ok(post.seoTitle, post.slug);
        if (post.category === 'Precios' && post.series === MONTHLY_PRICES_SERIES) {
          assert.equal(post.seoTitle, monthlyPricesSeoTitle(post.date), post.slug);
        } else {
          assert.ok(charLength(post.seoTitle) >= 60 && charLength(post.seoTitle) <= 65, post.slug);
        }
        assert.ok((post.tags?.length ?? 0) >= 3, post.slug);
        assert.ok(bodyImagesOf(post).length >= 1 && bodyImagesOf(post).length <= 3, post.slug);
        continue;
      }
      assert.ok(post.date < '2027-01-01', post.slug);
      if (post.publishAt) assert.ok(post.publishAt < '2027-01-01T00:00:00-03:00', post.slug);
      if (post.tags || bodyImagesOf(post).length > 0) {
        assert.ok((post.tags?.length ?? 0) >= 3, post.slug);
        continue;
      }
      assert.equal(post.tags, undefined, post.slug);
      assert.equal(bodyImagesOf(post).length, 0, post.slug);
    }
  });

  it('exige alt en español, crédito, ancho y peso de las imágenes del cuerpo', async () => {
    const image = {
      type: 'image',
      src: '/blog/nota-enero/cuerpo-1.webp',
      alt: 'Puerto de carga visto de costado',
      credit: 'Imagen: BYD Argentina',
      width: 1200,
      height: 675,
    };
    const post = parsePost(
      { ...base, sections: [{ heading: 'Apartado', blocks: [image] }] },
      'nota-enero.json'
    );
    assert.equal(bodyImagesOf(post).length, 1);

    assert.throws(
      () =>
        parsePost(
          { ...base, sections: [{ heading: 'Apartado', blocks: [{ ...image, alt: '' }] }] },
          'nota-enero.json'
        ),
      /alt/
    );
    assert.throws(
      () =>
        parsePost(
          { ...base, sections: [{ heading: 'Apartado', blocks: [{ ...image, alt: 'Front view of the car' }] }] },
          'nota-enero.json'
        ),
      /español/
    );
    assert.throws(
      () =>
        parsePost(
          { ...base, sections: [{ heading: 'Apartado', blocks: [{ ...image, credit: '' }] }] },
          'nota-enero.json'
        ),
      /credit/
    );
    assert.throws(
      () =>
        parsePost(
          {
            ...base,
            sections: [
              {
                heading: 'Apartado',
                blocks: [image, { ...image, src: '/blog/nota-enero/cuerpo-2.webp' }, { ...image, src: '/blog/nota-enero/cuerpo-3.webp' }, { ...image, src: '/blog/nota-enero/cuerpo-4.webp' }],
              },
            ],
          },
          'nota-enero.json'
        ),
      /entre 1 y 3/
    );

    const preview = previewPost();
    for (const body of bodyImagesOf(preview)) {
      const file = publishedImagePath(body.src);
      const info = inspectImageFile(file);
      const meta = await sharp(file).metadata();
      assert.equal(meta.width, info.width);
      assert.ok((meta.width ?? 0) >= MIN_BODY_IMAGE_WIDTH, body.src);
      assert.ok(info.bytes < MAX_BODY_IMAGE_BYTES, body.src);
      assert.ok(body.alt.trim());
      assert.ok(body.credit.trim());
      assert.equal(body.src.startsWith(`/blog/${preview.slug}/`), true);
    }
  });

  it('un post existente sin campos nuevos conserva title y og:title', async () => {
    for (const slug of SAMPLE_SLUGS) {
      const post = getAllPosts().find((item) => item.slug === slug);
      assert.ok(post, slug);
      const expected = post.seoTitle ?? post.title;
      assert.equal(postSeoTitle(post), expected, slug);
      if (getPostBySlug(slug)) {
        const meta = await postMetadata({ params: Promise.resolve({ slug }) });
        assert.equal(meta.title, expected, slug);
        assert.equal(
          meta.openGraph && 'title' in meta.openGraph ? meta.openGraph.title : '',
          `${expected} | ${SITE_NAME}`,
          slug
        );
        assert.equal(meta.twitter && 'title' in meta.twitter ? meta.twitter.title : undefined, undefined, slug);
      }
      const html = articleHtml(post);
      assert.doesNotMatch(html, /\/blog\/tag\//, slug);
      assert.equal(post.tags, undefined, slug);
      assert.equal(bodyImagesOf(post).length, 0, slug);
    }

    const electric = getAllPosts().find((item) => item.slug === ELECTRICOS);
    assert.ok(electric);
    assert.equal(electric.seoTitle, 'Autos chinos eléctricos: autonomía, carga y precios en Argentina');
    assert.equal(postSeoTitle(electric), electric.seoTitle);
  });

  it('el HTML de publicados y programados no suma tags ni imágenes de cuerpo', () => {
    for (const post of getAllPosts()) {
      const html = articleHtml(post);
      assert.match(html, new RegExp(post.image.src.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), post.slug);
      const january =
        (post.publishAt != null && post.publishAt >= '2027-01-01T00:00:00-03:00') ||
        (post.publishAt == null && post.date >= '2027-01-01');
      if (january) {
        assert.ok((post.tags?.length ?? 0) >= 3, post.slug);
        assert.ok(bodyImagesOf(post).length >= 1, post.slug);
      }
      if (post.tags || bodyImagesOf(post).length > 0) {
        for (const image of bodyImagesOf(post)) {
          const file = image.src.split('/').pop() ?? image.src;
          assert.match(html, new RegExp(file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `${post.slug} ${image.src}`);
          assert.match(html, new RegExp(image.credit.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `${post.slug} ${image.credit}`);
        }
        continue;
      }
      assert.equal(bodyImagesOf(post).length, 0, post.slug);
      assert.equal(post.tags, undefined, post.slug);
      assert.doesNotMatch(html, /\/blog\/tag\//, post.slug);
      assert.doesNotMatch(html, /cuerpo-\d+\.webp/, post.slug);
    }
  });

  it('el post de prueba solo existe en preview y no entra a listados ni al sitemap', async () => {
    const preview = previewPost();
    assert.equal(preview.previewOnly, true);
    assert.equal(preview.seoTitle, 'BYD Dolphin Mini: autonomía, carga y precios en Argentina 2027');
    assert.equal(getAllPosts().some((post) => post.slug === PREVIEW_SLUG), false);
    assert.equal(getPosts().some((post) => post.slug === PREVIEW_SLUG), false);
    assert.equal(getPosts(Date.parse('2099-01-01T00:00:00-03:00')).some((post) => post.slug === PREVIEW_SLUG), false);
    assert.equal(getPostBySlug(PREVIEW_SLUG), undefined);
    assert.equal(getPreviewOnlyPosts().some((post) => post.slug === PREVIEW_SLUG), true);

    const urls = sitemap().map((entry) => entry.url);
    assert.equal(urls.some((url) => url.includes(PREVIEW_SLUG)), false);
    assert.equal(urls.some((url) => url.includes('/blog/tag/')), false);

    const index = loadIndex();
    assert.ok(index);
    const indexHtml = renderToStaticMarkup(createElement(ProposalIndexBody, { view: index }));
    assert.doesNotMatch(indexHtml, new RegExp(PREVIEW_SLUG));
    assert.equal(index.posts.some((post) => post.slug === PREVIEW_SLUG), false);

    for (const tag of preview.tags ?? []) {
      const slug = tag.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');
      assert.equal(tagPageExists(slug), false, slug);
      assert.equal(tagIsLinked(slug), false, slug);
      assert.equal(loadTagIndex(slug), null, slug);
    }

    const html = articleHtml(preview);
    assert.match(html, /<h1[^>]*>BYD Dolphin Mini en Argentina: nota de prueba del formato<\/h1>/);
    assert.match(html, /BYD/);
    assert.match(html, /Dolphin Mini/);
    assert.match(html, /eléctricos/);
    assert.match(html, /cuerpo-1\.webp/);
    assert.match(html, /cuerpo-2\.webp/);
    assert.match(html, /Imagen de prueba/);
    assert.match(html, /rel="noopener noreferrer nofollow"/);
    assert.doesNotMatch(html, /href="\/blog\/tag\//);
    assert.match(
      html,
      /inline-flex shrink-0 min-h-11 items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium border border-gray-300 bg-white text-gray-800 hover:border-gray-900/
    );

    const previous = process.env.VERCEL_ENV;
    process.env.VERCEL_ENV = 'preview';
    try {
      const meta = await previewMetadata({
        params: Promise.resolve({ slug: PREVIEW_SLUG }),
        searchParams: Promise.resolve({}),
      });
      assert.equal(meta.title, preview.seoTitle);
      assert.equal(
        meta.openGraph && 'title' in meta.openGraph ? meta.openGraph.title : '',
        `${preview.seoTitle} | ${SITE_NAME}`
      );
      assert.deepEqual(meta.robots, { index: false, follow: false });
    } finally {
      if (previous == null) delete process.env.VERCEL_ENV;
      else process.env.VERCEL_ENV = previous;
    }
  });

  it('las páginas de tag siguen el umbral de las categorías', () => {
    assert.equal(tagIsIndexable(0), false);
    assert.equal(tagIsIndexable(2), false);
    assert.equal(tagIsIndexable(3), true);
    assert.equal(tagGroups().length, 0);
    assert.equal(tagPath('byd'), '/blog/tag/byd');
    const missing = loadTagIndex('byd');
    assert.equal(missing, null);
  });
});
