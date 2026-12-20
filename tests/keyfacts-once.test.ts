import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { getAllPosts } from '../src/lib/blog';
import { blogPath, blocksInArticleBody, presentArticle } from '../src/lib/blog-proposal';

function keyfactsAsides(html: string): number {
  return html.split('data-section="keyfacts"').length - 1;
}

function postHasKeyfacts(post: ReturnType<typeof getAllPosts>[number], lead: boolean): boolean {
  if (lead) return true;
  return post.sections.some((section) => section.blocks.some((block) => block.type === 'keyfacts'));
}

describe('datos clave del artículo', () => {
  it('cada post con keyfacts renderiza un solo aside data-section="keyfacts"', () => {
    const posts = getAllPosts().filter((post) => {
      const view = presentArticle(post);
      return postHasKeyfacts(post, view.leadKeyfacts != null);
    });
    assert.ok(posts.length > 0);

    for (const post of posts) {
      const view = presentArticle(post);
      const path = blogPath({ slug: post.slug });
      const html = renderToStaticMarkup(createElement(ProposalArticleBody, { view, path }));
      const htmlCount = keyfactsAsides(html);
      const bodyCount = view.post.sections.reduce(
        (total, section) =>
          total + blocksInArticleBody(section.blocks, view.leadKeyfacts).filter((block) => block.type === 'keyfacts').length,
        0
      );
      const structureCount = (view.leadKeyfacts ? 1 : 0) + bodyCount;

      assert.equal(htmlCount, 1, `${post.slug}: HTML tiene ${htmlCount} aside keyfacts`);
      assert.equal(structureCount, 1, `${post.slug}: la estructura de render tiene ${structureCount} keyfacts`);
    }
  });
});
