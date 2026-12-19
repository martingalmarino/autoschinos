import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import robots from '../src/app/robots';
import sitemap from '../src/app/sitemap';
import { generateMetadata as categoryMetadata } from '../src/app/blog/categoria/[category]/page';
import CategoryLink from '../src/components/blog-proposal/CategoryLink';
import { ProposalIndexBody } from '../src/components/blog-proposal/ProposalIndex';
import { getPosts } from '../src/lib/blog';
import { categoryIsIndexable, categoryPath } from '../src/lib/blog-seo';
import { categoryPageExists, loadIndex } from '../src/lib/blog-proposal';

const CHIP_CLASS =
  'inline-flex shrink-0 min-h-11 items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium';
const IDLE_CLASS = `${CHIP_CLASS} border border-gray-300 bg-white text-gray-800 hover:border-gray-900`;
const ACTIVE_CLASS = `${CHIP_CLASS} bg-gray-900 text-white`;
const TODAY = '2026-12-19T15:59:00-03:00';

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

function pillTag(html: string, name: string): string {
  const match = html.match(new RegExp(`<(a|span)([^>]*)>${name}<span`));
  assert.ok(match, name);
  return `<${match[1]}${match[2]}>`;
}

function attr(tag: string, name: string): string | undefined {
  return tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
}

function assertPublishedPill(html: string, name: string, slug: string, current: boolean) {
  const tag = pillTag(html, name);
  assert.match(tag, /^<a\b/);
  assert.equal(attr(tag, 'href'), categoryPath(slug), slug);
  assert.equal(attr(tag, 'rel'), undefined, slug);
  assert.doesNotMatch(tag, /nofollow/);
  assert.equal(attr(tag, 'class'), current ? ACTIVE_CLASS : IDLE_CLASS, slug);
  if (current) assert.equal(attr(tag, 'aria-current'), 'page', slug);
  else assert.equal(attr(tag, 'aria-current'), undefined, slug);
}

describe('pills de categorías del blog', () => {
  it('enlaza las pills con 1 o 2 notas y deja robots y sitemap iguales', async () => {
    const clocks = [process.env.BLOG_AS_OF ?? '2026-12-17T13:59:00-03:00', TODAY];

    for (const clock of clocks) {
      await withClock(clock, async () => {
        const view = loadIndex();
        assert.ok(view);
        const html = renderToStaticMarkup(createElement(ProposalIndexBody, { view }));
        const thin = view.facets.filter((facet) => facet.count >= 1 && facet.count <= 2);
        const indexable = view.facets.filter((facet) => categoryIsIndexable(facet.count));
        assert.ok(thin.length > 0, clock);
        assert.ok(indexable.length > 0, clock);

        for (const facet of [...thin, ...indexable]) {
          assert.equal(categoryPageExists(facet.slug), true, facet.slug);
          assertPublishedPill(html, facet.name, facet.slug, false);
        }

        const urls = sitemap().map((entry) => entry.url);
        const rules = robots().rules;
        const rule = Array.isArray(rules) ? rules[0] : rules;
        assert.equal(rule.allow, '/');
        assert.equal(rule.disallow, undefined);

        for (const facet of thin) {
          assert.equal(categoryIsIndexable(facet.count), false, facet.slug);
          assert.equal(
            urls.some((url) => url.includes(categoryPath(facet.slug))),
            false,
            facet.slug
          );
          const meta = await categoryMetadata({ params: Promise.resolve({ category: facet.slug }) });
          assert.deepEqual(meta.robots, { index: false, follow: true }, facet.slug);

          const categoryView = loadIndex(facet.slug);
          assert.ok(categoryView, facet.slug);
          const categoryHtml = renderToStaticMarkup(
            createElement(ProposalIndexBody, { view: categoryView })
          );
          for (const other of categoryView.facets) {
            assertPublishedPill(
              categoryHtml,
              other.name,
              other.slug,
              other.slug === facet.slug
            );
          }
        }

        for (const facet of indexable) {
          assert.equal(
            urls.filter((url) => url.endsWith(categoryPath(facet.slug))).length,
            1,
            facet.slug
          );
          const meta = await categoryMetadata({ params: Promise.resolve({ category: facet.slug }) });
          assert.deepEqual(meta.robots, { index: true, follow: true }, facet.slug);
        }

        const empty = renderToStaticMarkup(
          createElement(CategoryLink, {
            slug: 'categoria-vacia',
            className: IDLE_CLASS,
            posts: getPosts(),
            linkWhenPublished: true,
            children: 'Vacía',
          })
        );
        assert.equal(loadIndex('categoria-vacia'), null);
        assert.match(empty, /^<span /);
        assert.doesNotMatch(empty, /href=/);
      });
    }
  });
});
