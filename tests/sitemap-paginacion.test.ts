import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import sitemap from '../src/app/sitemap';
import { generateMetadata as pagedMetadata, generateStaticParams } from '../src/app/blog/page/[page]/page';
import { loadIndex, paginatedBlogPaths, proposalIndexMetadata } from '../src/lib/blog-proposal';

describe('sitemap sin paginación del blog', () => {
  it('falla si el sitemap vuelve a incluir /blog/page/', () => {
    const urls = sitemap().map((item) => item.url);
    assert.equal(
      urls.some((url) => url.includes('/blog/page/')),
      false,
      urls.filter((url) => url.includes('/blog/page/')).join(', ')
    );
    assert.equal(urls.some((url) => url.endsWith('/blog')), true);
  });

  it('deja las páginas /blog/page/N publicadas, indexables y con canonical propio', async () => {
    const paths = paginatedBlogPaths();
    assert.ok(paths.length >= 1);
    assert.equal(paths.includes('/blog/page/2'), true);

    const params = generateStaticParams();
    assert.equal(params.some((item) => item.page === '2'), true);

    const view = loadIndex(undefined, '2');
    assert.ok(view);
    assert.equal(view.page, 2);

    const meta = proposalIndexMetadata(undefined, '2');
    assert.deepEqual(meta.robots, { index: true, follow: true });
    assert.equal(
      meta.alternates && 'canonical' in meta.alternates ? meta.alternates.canonical : '',
      'https://www.autoschinos.ar/blog/page/2'
    );

    const generated = await pagedMetadata({ params: Promise.resolve({ page: '2' }) });
    assert.deepEqual(generated.robots, { index: true, follow: true });
    assert.equal(
      generated.alternates && 'canonical' in generated.alternates
        ? generated.alternates.canonical
        : '',
      'https://www.autoschinos.ar/blog/page/2'
    );
  });
});
