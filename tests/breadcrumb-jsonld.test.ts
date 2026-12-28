import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getPosts, type BlogPost } from '../src/lib/blog';
import { slugify } from '../src/lib/catalog';
import {
  articleCrumbs,
  articleSchemaCrumbs,
  blogPath,
  categoryPageExists,
  crumbSchema,
  indexRoutes,
  indexSchemaCrumbs,
  loadIndex,
  loadTagIndex,
  tagRoutes,
} from '../src/lib/blog-proposal';
import { breadcrumbJsonLd } from '../src/lib/json-ld';
import { getAllModels, getBrands } from '../src/lib/models';
import { modelPath } from '../src/lib/catalog';
import { modelCrumbs } from '../src/lib/page-seo';
import { absoluteUrl } from '../src/lib/site';

type CrumbList = ReturnType<typeof breadcrumbJsonLd>;

function assertIntermediateItems(schema: CrumbList, label: string) {
  const items = schema.itemListElement;
  assert.ok(items.length >= 2, label);
  for (let index = 0; index < items.length - 1; index += 1) {
    const item = items[index];
    assert.equal(typeof item.item, 'string', `${label} posición ${item.position} ${item.name}`);
    assert.match(String(item.item), /^https:\/\/www\.autoschinos\.ar\//, `${label} ${item.name}`);
  }
}

async function withClock<T>(value: string, run: () => T | Promise<T>): Promise<T> {
  const previous = process.env.BLOG_AS_OF;
  process.env.BLOG_AS_OF = value;
  try {
    return await run();
  } finally {
    if (previous == null) delete process.env.BLOG_AS_OF;
    else process.env.BLOG_AS_OF = previous;
  }
}

function assertPostCrumbs(posts: BlogPost[], label: string) {
  for (const post of posts) {
    const path = blogPath({ slug: post.slug });
    const visual = articleCrumbs(post, path, posts);
    const schemaItems = articleSchemaCrumbs(post, path, posts);
    const schema = crumbSchema(schemaItems);
    JSON.parse(JSON.stringify(schema));
    assertIntermediateItems(schema, `${label} ${post.slug}`);

    const category = slugify(post.category);
    if (categoryPageExists(category, posts)) {
      const level = schema.itemListElement.find((item) => item.name === post.category);
      assert.ok(level, `${label} ${post.slug} categoría`);
      assert.equal(level?.item, absoluteUrl(`/blog/categoria/${category}`), `${label} ${post.slug}`);
    } else {
      assert.equal(
        schema.itemListElement.some((item) => item.name === post.category),
        false,
        `${label} ${post.slug} categoría 404`
      );
    }

    if (!visual[2]?.href) {
      assert.equal(visual[2]?.name, post.category, post.slug);
    }
  }
}

describe('BreadcrumbList JSON-LD', () => {
  it('ningún ítem intermedio de los posts queda sin item', async () => {
    const clocks = new Set<string>(['2026-12-28T12:00:00-03:00']);
    if (process.env.BLOG_AS_OF) clocks.add(process.env.BLOG_AS_OF);

    for (const clock of clocks) {
      await withClock(clock, () => {
        const posts = getPosts();
        assert.ok(posts.length > 0, clock);
        assertPostCrumbs(posts, clock);
      });
    }

    await withClock('2026-12-28T12:00:00-03:00', () => {
      const posts = getPosts();
      const expected: Record<string, string> = {
        'baic-x55-ii-hybrid-argentina-lanzamiento-precio': 'https://www.autoschinos.ar/blog/categoria/lanzamientos',
        'chery-csh-tecnologia-hibrida': 'https://www.autoschinos.ar/blog/categoria/tecnologia',
        'consumo-autos-chinos-hibridos-argentina': 'https://www.autoschinos.ar/blog/categoria/consumo',
      };
      for (const [slug, url] of Object.entries(expected)) {
        const post = posts.find((item) => item.slug === slug);
        assert.ok(post, slug);
        const schema = crumbSchema(articleSchemaCrumbs(post, blogPath({ slug }), posts));
        const category = schema.itemListElement.find((item) => item.name === post.category);
        assert.equal(category?.item, url, slug);
        assert.equal(articleCrumbs(post, blogPath({ slug }), posts)[2]?.href, undefined, slug);
      }
    });
  });

  it('omite el nivel de categoría si esa página no existe', () => {
    const post = getPosts(Date.parse('2026-12-28T12:00:00-03:00')).find(
      (item) => item.slug === 'consumo-autos-chinos-hibridos-argentina'
    );
    assert.ok(post);
    const crumbs = articleSchemaCrumbs(post, blogPath({ slug: post.slug }), []);
    assert.deepEqual(
      crumbs.map((item) => item.name),
      ['Inicio', 'Blog', post.title]
    );
    assertIntermediateItems(crumbSchema(crumbs), 'categoría 404');
  });

  it('los listados, las fichas y las marcas tampoco dejan un ítem intermedio sin item', async () => {
    await withClock('2026-12-28T12:00:00-03:00', () => {
      const posts = getPosts();
      for (const route of indexRoutes(posts)) {
        const page = route.page == null ? undefined : String(route.page);
        const view = loadIndex(route.category, page);
        assert.ok(view, `${route.category ?? 'blog'} ${page ?? '1'}`);
        assertIntermediateItems(
          crumbSchema(indexSchemaCrumbs(view)),
          `index ${route.category ?? 'blog'} ${page ?? '1'}`
        );
      }
      for (const route of tagRoutes(posts)) {
        const page = route.page == null ? undefined : String(route.page);
        const view = loadTagIndex(route.tag, page);
        assert.ok(view, `${route.tag} ${page ?? '1'}`);
        assertIntermediateItems(crumbSchema(indexSchemaCrumbs(view)), `tag ${route.tag} ${page ?? '1'}`);
      }
    });

    for (const model of getAllModels()) {
      assertIntermediateItems(breadcrumbJsonLd(modelCrumbs(model)), modelPath(model));
    }
    for (const brand of getBrands()) {
      assertIntermediateItems(
        breadcrumbJsonLd([
          { name: 'Inicio', path: '/' },
          { name: 'Marcas', path: '/marcas' },
          { name: brand.name, path: `/marcas/${brand.slug}` },
        ]),
        `/marcas/${brand.slug}`
      );
    }
    assertIntermediateItems(
      breadcrumbJsonLd([
        { name: 'Inicio', path: '/' },
        { name: 'Patentamientos de autos chinos', path: '/patentamientos-autos-chinos' },
      ]),
      '/patentamientos-autos-chinos'
    );
  });
});
