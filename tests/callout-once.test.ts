import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { getAllPosts, type BlogCalloutBlock, type BlogPost } from '../src/lib/blog';
import { blogPath, blocksInArticleBody, presentArticle } from '../src/lib/blog-proposal';

const NOVEMBER = 'precios-autos-chinos-argentina-noviembre-2026';

function renderPost(post: BlogPost): string {
  return renderToStaticMarkup(
    createElement(ProposalArticleBody, { view: presentArticle(post), path: blogPath({ slug: post.slug }) })
  );
}

function visibleText(html: string): string {
  return html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
}

function calloutsOf(post: BlogPost): BlogCalloutBlock[] {
  return post.sections.flatMap((section) =>
    section.blocks.filter((block): block is BlogCalloutBlock => block.type === 'callout')
  );
}

function duplicatesLead(block: BlogCalloutBlock, lead: BlogCalloutBlock | null): boolean {
  return Boolean(lead && block.title === lead.title && block.text === lead.text);
}

function postsWithCallouts(): BlogPost[] {
  return getAllPosts().filter((post) => {
    const view = presentArticle(post);
    return view.leadCallout != null || calloutsOf(post).length > 0;
  });
}

/** Cuerpo que pintaba la plantilla antes de sacar el callout duplicado: solo filtraba keyfacts. */
function bodyBeforeChange(post: BlogPost) {
  const leadKeyfacts = presentArticle(post).leadKeyfacts;
  return post.sections.map((section) => ({
    heading: section.heading,
    paragraphs: section.paragraphs,
    blocks: leadKeyfacts ? section.blocks.filter((block) => block.type !== 'keyfacts') : section.blocks,
  }));
}

function bodyAfterChange(post: BlogPost) {
  const view = presentArticle(post);
  return view.post.sections.map((section) => ({
    heading: section.heading,
    paragraphs: section.paragraphs,
    blocks: blocksInArticleBody(section.blocks, view.leadKeyfacts, view.leadCallout),
  }));
}

describe('callout del artículo', () => {
  it('el post de noviembre muestra «Precios actualizados» una sola vez, arriba como leadCallout', () => {
    const post = getAllPosts().find((item) => item.slug === NOVEMBER);
    assert.ok(post);
    const view = presentArticle(post);
    assert.equal(view.leadCallout?.title, 'Precios actualizados');
    assert.equal(
      view.post.sections.some((section) => section.blocks.some((block) => block.type === 'callout')),
      false
    );

    const html = renderPost(post);
    const visible = visibleText(html);
    assert.equal((visible.match(/Precios actualizados/g) || []).length, 1);
    assert.equal((html.match(/data-section="callout"/g) || []).length, 1);

    const leadAt = html.indexOf('data-section="callout"');
    const buyAt = html.indexOf('Al comprar');
    const sectionAt = html.indexOf('<h2', html.indexOf('data-section="keyfacts"'));
    assert.ok(buyAt >= 0 && leadAt > buyAt, 'el leadCallout queda debajo de «Al comprar»');
    assert.ok(sectionAt > leadAt, 'el leadCallout queda arriba de la primera sección');

    const sectionHtml = html.slice(sectionAt);
    const firstSection = sectionHtml.slice(0, sectionHtml.indexOf('<h2', 1) === -1 ? undefined : sectionHtml.indexOf('<h2', 1));
    assert.equal(firstSection.includes('Precios actualizados'), false);
    assert.equal(firstSection.includes('data-section="callout"'), false);
    assert.match(html, /href="\/blog\/precios-autos-chinos-argentina-diciembre-2026"/);
    assert.match(html, /href="\/autos-chinos-mas-baratos-argentina"/);
  });

  it('los demás posts con callout conservan la salida, salvo un duplicado exacto del leadCallout', () => {
    const posts = postsWithCallouts().filter((post) => post.slug !== NOVEMBER);
    assert.ok(posts.length > 0);
    const duplicated: string[] = [];

    for (const post of posts) {
      const view = presentArticle(post);
      const before = bodyBeforeChange(post);
      const after = bodyAfterChange(post);
      const duplicatedHere = calloutsOf(post).some((block) => duplicatesLead(block, view.leadCallout));

      if (!duplicatedHere) {
        assert.deepEqual(after, before, post.slug);
        assert.equal(view.leadCallout?.title, presentArticle(post).leadCallout?.title);
        const html = renderPost(post);
        const expected =
          (view.leadCallout ? 1 : 0) +
          before.reduce(
            (total, section) => total + section.blocks.filter((block) => block.type === 'callout').length,
            0
          );
        assert.equal((html.match(/data-section="callout"/g) || []).length, expected, post.slug);
        if (view.leadCallout?.title) assert.match(html, new RegExp(view.leadCallout.title));
        continue;
      }

      duplicated.push(post.slug);
      const kept = before.map((section) => ({
        ...section,
        blocks: section.blocks.filter(
          (block) => block.type !== 'callout' || !duplicatesLead(block, view.leadCallout)
        ),
      }));
      assert.deepEqual(after, kept, post.slug);
      const html = renderPost(post);
      const expected =
        (view.leadCallout ? 1 : 0) +
        kept.reduce(
          (total, section) => total + section.blocks.filter((block) => block.type === 'callout').length,
          0
        );
      assert.equal((html.match(/data-section="callout"/g) || []).length, expected, post.slug);
    }

    const expected = posts
      .filter((post) => calloutsOf(post).some((block) => duplicatesLead(block, presentArticle(post).leadCallout)))
      .map((post) => post.slug);
    assert.deepEqual(duplicated, expected);
  });
});
