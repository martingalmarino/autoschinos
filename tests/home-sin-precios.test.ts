import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Image from 'next/image';
import Link from 'next/link';
import {
  AppRouterContext,
  type AppRouterInstance,
} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { PathnameContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime';
import HomePage from '../src/app/page';
import BlogTeaser from '../src/components/BlogTeaser';
import FAQ from '../src/components/FAQ';
import FilterableCatalog from '../src/components/FilterableCatalog';
import Hero from '../src/components/Hero';
import Navbar from '../src/components/Navbar';
import SearchBlock from '../src/components/SearchBlock';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { getAllPosts, toHomeTeaserPosts, type BlogPost } from '../src/lib/blog';
import { presentArticle, proposalArticleSchema } from '../src/lib/blog-proposal';

/**
 * Importe en el título: US$, USD, U$S, $ junto a una cifra, o «desde» con un importe.
 * No marca el nombre de un modelo (H6, EX5, Tiggo 2) ni un peso en kilos.
 */
function hasPrice(title: string): boolean {
  return /US\$|\bUSD\b|U\$S|\$\s*\d|\bdesde\s+(?:los\s+|las\s+|el\s+|la\s+)?(?:US\$|\$|USD|U\$S)?\s*\d/i.test(
    title
  );
}

function h3Text(html: string): string {
  const titles = [...html.matchAll(/<h3[^>]*>([^<]*)<\/h3>/g)].map((match) => match[1]);
  assert.equal(titles.length, 1);
  return titles[0];
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const CLIENT = new Set<unknown>([Navbar, Hero, SearchBlock, FilterableCatalog, FAQ, Link, Image]);

const router: AppRouterInstance = {
  back() {},
  forward() {},
  refresh() {},
  push() {},
  replace() {},
  prefetch() {},
};

function withRouter(node: ReactNode): ReactElement {
  return createElement(
    AppRouterContext.Provider,
    { value: router },
    createElement(PathnameContext.Provider, { value: '/' }, node)
  );
}

function pushData(value: unknown, parts: string[]): void {
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    parts.push(String(value));
    return;
  }
  if (value == null || typeof value === 'function') return;
  if (Array.isArray(value)) {
    for (const item of value) pushData(item, parts);
    return;
  }
  if (isValidElement(value)) {
    walk(value, parts);
    return;
  }
  if (typeof value === 'object') parts.push(JSON.stringify(value));
}

function walk(node: ReactNode, parts: string[]): void {
  if (node == null || typeof node === 'boolean') return;
  if (typeof node === 'string' || typeof node === 'number') {
    parts.push(String(node));
    return;
  }
  if (Array.isArray(node)) {
    for (const child of node) walk(child, parts);
    return;
  }
  if (!isValidElement(node)) return;

  const type = node.type;
  const props = node.props as Record<string, unknown>;
  if (typeof type === 'string') {
    for (const [key, value] of Object.entries(props)) {
      if (key === 'children') continue;
      pushData(value, parts);
    }
    walk(props.children as ReactNode, parts);
    return;
  }

  if (CLIENT.has(type)) {
    for (const [key, value] of Object.entries(props)) {
      if (key === 'children') continue;
      pushData(value, parts);
    }
    walk(props.children as ReactNode, parts);
    return;
  }

  if (typeof type === 'function') {
    const render = type as (props: Record<string, unknown>) => ReactNode;
    const rendered = render(props);
    if (rendered && typeof (rendered as Promise<unknown>).then === 'function') {
      throw new Error(`componente async inesperado: ${render.name}`);
    }
    walk(rendered, parts);
  }
}

/** La página llama a connection() si queda una nota futura. Después de la última, el test puede armarla. */
async function renderHome(): Promise<ReactElement> {
  const previous = process.env.BLOG_AS_OF;
  process.env.BLOG_AS_OF = '2026-12-25T19:00:00-03:00';
  process.env.BLOG_AS_OF = '2026-12-26T19:00:00-03:00';
  process.env.BLOG_AS_OF = '2026-12-27T19:00:00-03:00';
  process.env.BLOG_AS_OF = '2026-12-28T19:00:00-03:00';
  process.env.BLOG_AS_OF = '2026-12-29T19:00:00-03:00';
  process.env.BLOG_AS_OF = '2026-12-30T19:00:00-03:00';
  try {
    return await HomePage();
  } finally {
    if (previous == null) delete process.env.BLOG_AS_OF;
    else process.env.BLOG_AS_OF = previous;
  }
}

/** Texto y props que cruzan al cliente. Las props del teaser entran porque viajan en el RSC si el límite es de cliente. */
function homeRscPayload(tree: ReactElement): string {
  const parts: string[] = [];
  walk(tree, parts);
  const teaser = findElement(tree, BlogTeaser);
  assert.ok(teaser, 'la home no arma el teaser');
  parts.push(JSON.stringify(teaser.props));
  return parts.join('\n');
}

function findElement(node: ReactNode, type: unknown): ReactElement | undefined {
  if (Array.isArray(node)) {
    for (const child of node) {
      const found = findElement(child, type);
      if (found) return found;
    }
    return;
  }
  if (!isValidElement(node)) return;
  if (node.type === type) return node;
  const props = node.props as { children?: ReactNode };
  if (typeof node.type === 'function' && !CLIENT.has(node.type)) {
    const render = node.type as (props: Record<string, unknown>) => ReactNode;
    return findElement(render(node.props as Record<string, unknown>), type);
  }
  return findElement(props.children, type);
}

function assertNoCurrency(label: string, text: string): void {
  for (const token of ['US$', 'USD']) {
    const at = text.indexOf(token);
    assert.equal(
      at,
      -1,
      `${label} contiene ${token}: ${at < 0 ? '' : text.slice(Math.max(0, at - 90), at + token.length + 90)}`
    );
  }
}

describe('precios en la home', () => {
  it('el título que usa la home no trae un precio', () => {
    const posts = getAllPosts();
    assert.ok(posts.length > 0);
    for (const post of posts) {
      if (hasPrice(post.title)) {
        assert.ok(post.shortTitle, `${post.slug} necesita shortTitle`);
        assert.equal(hasPrice(post.shortTitle), false, post.shortTitle);
      }
      const passed = toHomeTeaserPosts([post]);
      assert.equal(JSON.stringify(passed).includes('US$'), false, post.slug);
      assert.equal(JSON.stringify(passed).includes('USD'), false, post.slug);
      const expected = post.shortTitle ?? post.title;
      const fromHome = h3Text(renderToStaticMarkup(createElement(BlogTeaser, { posts: passed })));
      const fromPost = h3Text(renderToStaticMarkup(createElement(BlogTeaser, { posts: [post] })));
      assert.equal(fromHome, expected, post.slug);
      assert.equal(fromPost, expected, post.slug);
      assert.equal(hasPrice(fromHome), false, `${post.slug}: ${fromHome}`);
    }
  });

  it('la home no publica US$ ni USD en el HTML ni en el RSC', async () => {
    const tree = await renderHome();
    const html = renderToStaticMarkup(withRouter(tree));
    const rsc = homeRscPayload(tree);
    assert.ok(html.includes('Actualidad'));
    assertNoCurrency('HTML', html);
    assertNoCurrency('RSC', rsc);
  });

  it('la nota conserva el título completo en el H1 y el schema', () => {
    const post = getAllPosts().find((item) => item.slug === 'geely-icon-ex5-argentina');
    assert.ok(post?.shortTitle);
    const priced = post as BlogPost;
    const html = renderToStaticMarkup(
      createElement(ProposalArticleBody, {
        view: presentArticle(priced),
        path: `/blog/${priced.slug}`,
      })
    );
    assert.match(html, new RegExp(`<h1[^>]*>${escapeRegExp(priced.title)}</h1>`));
    assert.equal(proposalArticleSchema(priced, `/blog/${priced.slug}`).headline, priced.title);
  });
});
