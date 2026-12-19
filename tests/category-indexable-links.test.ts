import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Breadcrumbs from '../src/components/Breadcrumbs';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { ProposalIndexBody } from '../src/components/blog-proposal/ProposalIndex';
import { getAllPosts, getPosts, type BlogPost } from '../src/lib/blog';
import { slugify } from '../src/lib/catalog';
import { categoryIsIndexable } from '../src/lib/blog-seo';
import {
  articleCrumbs,
  blogPath,
  categoryIsLinked,
  crumbSchema,
  indexCrumbs,
  indexRoutes,
  loadIndex,
  presentArticle,
} from '../src/lib/blog-proposal';

const CHIP_CLASS =
  'inline-flex shrink-0 min-h-11 items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium';
const ARTICLE_CHIP_CLASS = 'text-sm font-semibold uppercase tracking-wide text-primary-700';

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

function categorySlugs(html: string): string[] {
  return [...html.matchAll(/\/blog\/categoria\/([a-z0-9-]+)/g)].map((match) => match[1]);
}

function assertOnlyIndexableCategories(html: string, posts: BlogPost[], label: string) {
  for (const slug of categorySlugs(html)) {
    assert.equal(categoryIsLinked(slug, posts), true, `${label} /blog/categoria/${slug}`);
    assert.equal(
      categoryIsIndexable(posts.filter((post) => slugify(post.category) === slug).length),
      true,
      label
    );
  }
}

function renderBlog(posts: BlogPost[]): string {
  const chunks: string[] = [];
  for (const route of indexRoutes(posts)) {
    const page = route.page == null ? undefined : String(route.page);
    const view = loadIndex(route.category, page);
    assert.ok(view, `${route.category ?? 'blog'} ${page ?? '1'}`);
    const crumbs = indexCrumbs(view);
    chunks.push(renderToStaticMarkup(createElement(ProposalIndexBody, { view })));
    chunks.push(renderToStaticMarkup(createElement(Breadcrumbs, { items: crumbs })));
    chunks.push(JSON.stringify(crumbSchema(crumbs)));
  }
  for (const post of posts) {
    const path = blogPath({ slug: post.slug });
    const crumbs = articleCrumbs(post, path, posts);
    chunks.push(
      renderToStaticMarkup(
        createElement(ProposalArticleBody, { view: presentArticle(post), path })
      )
    );
    chunks.push(renderToStaticMarkup(createElement(Breadcrumbs, { items: crumbs })));
    chunks.push(JSON.stringify(crumbSchema(crumbs)));
  }
  return chunks.join('\n');
}

describe('enlaces a categorías del blog', () => {
  it('ningún enlace interno apunta a una categoría no indexable', async () => {
    const instants = new Set<string>();
    if (process.env.BLOG_AS_OF) instants.add(process.env.BLOG_AS_OF);
    for (const post of getAllPosts()) {
      if (post.publishAt) instants.add(post.publishAt);
    }
    instants.add('2026-12-21T12:00:00-03:00');

    for (const instant of instants) {
      await withClock(instant, () => {
        const posts = getPosts();
        assertOnlyIndexableCategories(renderBlog(posts), posts, instant);
      });
    }
  });

  it('el chip de una categoría no indexable conserva la clase y pierde el enlace', async () => {
    const clock = process.env.BLOG_AS_OF ?? '2026-12-17T13:59:00-03:00';
    await withClock(clock, () => {
      const view = loadIndex();
      assert.ok(view);
      const html = renderToStaticMarkup(createElement(ProposalIndexBody, { view }));
      const linked = view.facets.filter((facet) => categoryIsIndexable(facet.count));
      const plain = view.facets.filter((facet) => !categoryIsIndexable(facet.count));
      assert.ok(linked.length > 0);
      assert.ok(plain.length > 0);

      const chipClass = (markup: string, name: string) =>
        markup.match(new RegExp(`<(?:a|span)([^>]*)>${name}<span`))?.[1].match(/class="([^"]*)"/)?.[1];
      const linkedClass = chipClass(html, linked[0].name);
      assert.ok(linkedClass);
      assert.match(html, new RegExp(`href="/blog/categoria/${linked[0].slug}"`));
      assert.match(linkedClass, new RegExp(CHIP_CLASS.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
      for (const facet of plain) {
        assert.doesNotMatch(html, new RegExp(`href="/blog/categoria/${facet.slug}`));
        assert.equal(chipClass(html, facet.name), linkedClass, facet.slug);
      }

      const priced = view.posts.find((post) => slugify(post.category) === linked[0].slug);
      const quiet = view.posts.find((post) => slugify(post.category) === plain[0].slug);
      assert.ok(priced);
      assert.ok(quiet);
      const pricedHtml = renderToStaticMarkup(
        createElement(ProposalArticleBody, {
          view: presentArticle(priced),
          path: blogPath({ slug: priced.slug }),
        })
      );
      const quietHtml = renderToStaticMarkup(
        createElement(ProposalArticleBody, {
          view: presentArticle(quiet),
          path: blogPath({ slug: quiet.slug }),
        })
      );
      assert.match(
        pricedHtml,
        new RegExp(
          `<a class="${ARTICLE_CHIP_CLASS}" href="/blog/categoria/${linked[0].slug}">${priced.category}</a>`
        )
      );
      assert.match(
        quietHtml,
        new RegExp(`<span class="${ARTICLE_CHIP_CLASS}">${quiet.category}</span>`)
      );
      assert.doesNotMatch(quietHtml, new RegExp(`href="/blog/categoria/${plain[0].slug}`));
    });
  });

  it('vuelve a enlazar la categoría cuando llega a 3 notas', async () => {
    const before = '2026-12-20T13:59:59-03:00';
    const at = '2026-12-20T14:00:00-03:00';
    await withClock(before, () => {
      const posts = getPosts();
      assert.equal(categoryIsLinked('comparativas', posts), false);
      assert.doesNotMatch(renderBlog(posts), /href="\/blog\/categoria\/comparativas"/);
    });
    await withClock(at, () => {
      const posts = getPosts();
      assert.equal(categoryIsLinked('comparativas', posts), true);
      assert.match(renderBlog(posts), /href="\/blog\/categoria\/comparativas"/);
      assert.doesNotMatch(renderBlog(posts), /href="\/blog\/categoria\/tecnologia"/);
    });
  });
});
