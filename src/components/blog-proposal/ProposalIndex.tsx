import React, { type ReactNode } from 'react';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import CategoryLink from '@/components/blog-proposal/CategoryLink';
import PostCard from '@/components/blog-proposal/PostCard';
import type { BlogPost } from '@/lib/blog';
import { BLOG_INDEX_H1, BLOG_INDEX_INTRO, categoryIntro, currentPricePost, priceAnchor, tagIntro } from '@/lib/blog-seo';
import {
  FORMAT_SLOTS,
  blogPath,
  crumbSchema,
  indexCrumbs,
  indexSchemaCrumbs,
  proposalListSchema,
  seriesOf,
  type IndexView,
} from '@/lib/blog-proposal';

function Chip({ href, current, children }: { href: string; current: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={current ? 'page' : undefined}
      className={`inline-flex shrink-0 min-h-11 items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${
        current ? 'bg-gray-900 text-white' : 'border border-gray-300 bg-white text-gray-800 hover:border-gray-900'
      }`}
    >
      {children}
    </Link>
  );
}

function Filters({ view, stacked = false }: { view: IndexView; stacked?: boolean }) {
  return (
    <nav aria-label="Categorías" className={stacked ? 'flex flex-col items-start gap-2' : 'flex overflow-x-auto gap-2 pb-2'}>
      <Chip href={blogPath()} current={!view.category}>
        Todas
        <span className={view.category ? 'text-gray-500' : 'text-gray-300'}>{view.posts.length}</span>
      </Chip>
      {view.facets.map((facet) => (
        <CategoryLink
          key={facet.slug}
          slug={facet.slug}
          posts={view.posts}
          current={view.category?.slug === facet.slug}
          linkWhenPublished
          className={`inline-flex shrink-0 min-h-11 items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${
            view.category?.slug === facet.slug
              ? 'bg-gray-900 text-white'
              : 'border border-gray-300 bg-white text-gray-800 hover:border-gray-900'
          }`}
        >
          {facet.name}
          <span className={view.category?.slug === facet.slug ? 'text-gray-300' : 'text-gray-500'}>{facet.count}</span>
        </CategoryLink>
      ))}
    </nav>
  );
}

function Pager({ view }: { view: IndexView }) {
  if (view.totalPages <= 1) return null;
  const category = view.category?.slug;
  const tag = view.tag?.slug;
  return (
    <nav aria-label="Paginación" className="mt-10 flex flex-wrap items-center gap-2">
      {view.page > 1 ? (
        <Link
          href={blogPath({ category, tag, page: view.page - 1 })}
          className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium"
        >
          Anterior
        </Link>
      ) : null}
      {Array.from({ length: view.totalPages }, (_, index) => {
        const page = index + 1;
        const current = page === view.page;
        return (
          <Link
            key={page}
            href={blogPath({ category, tag, page })}
            aria-current={current ? 'page' : undefined}
            className={`grid h-10 w-10 place-items-center rounded-full text-sm font-semibold ${
              current ? 'bg-primary-600 text-white' : 'border border-gray-300 bg-white text-gray-800'
            }`}
          >
            {page}
          </Link>
        );
      })}
      {view.page < view.totalPages ? (
        <Link
          href={blogPath({ category, tag, page: view.page + 1 })}
          className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium"
        >
          Siguiente
        </Link>
      ) : null}
      <p className="w-full text-sm text-gray-500 sm:ml-2 sm:w-auto">
        Página {view.page} de {view.totalPages}
      </p>
    </nav>
  );
}

function Formats({ view }: { view: IndexView }) {
  return (
    <details className="mt-10 border-t pt-5">
      <summary className="font-semibold cursor-pointer">Formatos editoriales</summary>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {FORMAT_SLOTS.map((slot) => {
          const post = view.posts.find((item) => seriesOf(item)?.id === slot.id);
          const body = (
            <>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-700">{slot.title}</p>
              <p className="mt-2 text-sm leading-6 text-gray-700">{slot.text}</p>
              {post ? <p className="mt-3 text-sm font-semibold leading-snug text-gray-900">{post.title}</p> : null}
            </>
          );
          if (!post) {
            return <p key={slot.id} className="text-sm text-gray-600">{slot.title} · {slot.text}</p>;
          }
          return (
            <Link
              key={slot.id}
              href={blogPath({ slug: post.slug })}
              className="rounded-lg border border-gray-200 bg-white p-5 hover:border-gray-900"
            >
              {body}
            </Link>
          );
        })}
      </div>
    </details>
  );
}

function Empty({ posts }: { posts: BlogPost[] }) {
  if (posts.length > 0) return null;
  return <p className="text-lg text-gray-600">Todavía no hay artículos publicados.</p>;
}

export function ProposalIndexBody({ view }: { view: IndexView }) {
  const heading = view.tag?.name ?? view.category?.name ?? BLOG_INDEX_H1;
  const pricePost = view.category || view.tag ? undefined : currentPricePost(view.posts);
  const intro = view.tag
    ? tagIntro(view.tag.name)
    : view.category
      ? categoryIntro(view.category.slug, view.category.name)
      : BLOG_INDEX_INTRO;

  return (
    <>
      <JsonLd data={crumbSchema(indexSchemaCrumbs(view))} />
      <JsonLd data={proposalListSchema(view)} />
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <h1 className="font-extrabold text-3xl md:text-4xl">{heading}</h1>
        <p className="mt-2 text-gray-600">{intro}</p>
        <div className="my-5"><Filters view={view} /></div>
        {view.featured ? (
          <div className={view.cards.length ? 'grid lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] gap-7' : 'max-w-3xl'}>
            <PostCard post={view.featured} layout="feature" />
            {view.cards.length > 0 && (
              <section>
                <h2 className="ac-title">Últimas noticias</h2>
                {view.cards.map((post) => <PostCard key={post.slug} post={post} layout="row" />)}
              </section>
            )}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Empty posts={view.posts} />
            {view.cards.map((post, index) => (
              <PostCard key={post.slug} post={post} layout="grid" priority={index === 0} />
            ))}
          </div>
        )}
        {pricePost && (
          <Link className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-gray-900 rounded-xl p-6 text-white" href={blogPath({ slug: pricePost.slug })}>
            <span><span className="block text-gray-300 mb-1">La lista vigente:</span>
              <strong className="text-xl">{priceAnchor(pricePost)}</strong>
            </span>
            <span className="btn-primary">Ver precios →</span>
          </Link>
        )}
        <Pager view={view} />
        {!view.category && !view.tag && view.page === 1 ? <Formats view={view} /> : null}
      </div>
    </>
  );
}

export default function ProposalIndex({ view }: { view: IndexView }) {
  return (
    <SiteShell className="min-h-screen bg-white" breadcrumbs={indexCrumbs(view)}>
      <ProposalIndexBody view={view} />
    </SiteShell>
  );
}
