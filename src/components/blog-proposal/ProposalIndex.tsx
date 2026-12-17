import React, { type ReactNode } from 'react';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import PostCard from '@/components/blog-proposal/PostCard';
import VariantSwitch from '@/components/blog-proposal/VariantSwitch';
import { formatPostDate, type BlogPost } from '@/lib/blog';
import { BLOG_INDEX_H1, BLOG_INDEX_INTRO, currentPricePost, priceAnchor } from '@/lib/blog-seo';
import {
  FORMAT_SLOTS,
  crumbSchema,
  indexCrumbs,
  proposalListSchema,
  seriesOf,
  variantPath,
  type IndexView,
} from '@/lib/blog-proposal';

function Chip({ href, current, children }: { href: string; current: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={current ? 'page' : undefined}
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${
        current ? 'bg-stone-900 text-white' : 'border border-stone-300 bg-white text-stone-800 hover:border-stone-900'
      }`}
    >
      {children}
    </Link>
  );
}

function Filters({ view, stacked = false }: { view: IndexView; stacked?: boolean }) {
  return (
    <nav aria-label="Categorías" className={stacked ? 'flex flex-col items-start gap-2' : 'flex flex-wrap gap-2'}>
      <Chip href={variantPath(view.variant)} current={!view.category}>
        Todas
        <span className={view.category ? 'text-stone-500' : 'text-stone-300'}>{view.posts.length}</span>
      </Chip>
      {view.facets.map((facet) => (
        <Chip
          key={facet.slug}
          href={variantPath(view.variant, { category: facet.slug })}
          current={view.category?.slug === facet.slug}
        >
          {facet.name}
          <span className={view.category?.slug === facet.slug ? 'text-stone-300' : 'text-stone-500'}>{facet.count}</span>
        </Chip>
      ))}
    </nav>
  );
}

function Pager({ view }: { view: IndexView }) {
  if (view.totalPages <= 1) return null;
  const category = view.category?.slug;
  return (
    <nav aria-label="Paginación" className="mt-10 flex flex-wrap items-center gap-2">
      {view.page > 1 ? (
        <Link
          href={variantPath(view.variant, { category, page: view.page - 1 })}
          className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium"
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
            href={variantPath(view.variant, { category, page })}
            aria-current={current ? 'page' : undefined}
            className={`grid h-10 w-10 place-items-center rounded-full text-sm font-semibold ${
              current ? 'bg-primary-600 text-white' : 'border border-stone-300 bg-white text-stone-800'
            }`}
          >
            {page}
          </Link>
        );
      })}
      {view.page < view.totalPages ? (
        <Link
          href={variantPath(view.variant, { category, page: view.page + 1 })}
          className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium"
        >
          Siguiente
        </Link>
      ) : null}
      <p className="w-full text-sm text-stone-500 sm:ml-2 sm:w-auto">
        Página {view.page} de {view.totalPages}
      </p>
    </nav>
  );
}

function Formats({ view }: { view: IndexView }) {
  return (
    <section aria-label="Formatos" className="mt-10">
      <h2 className="font-serif text-2xl text-stone-950">Formatos</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {FORMAT_SLOTS.map((slot) => {
          const post = view.posts.find((item) => seriesOf(item)?.id === slot.id);
          const body = (
            <>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-700">{slot.title}</p>
              <p className="mt-2 text-sm leading-6 text-stone-700">{slot.text}</p>
              {post ? <p className="mt-3 text-sm font-semibold leading-snug text-stone-950">{post.title}</p> : null}
            </>
          );
          if (!post) {
            return (
              <div key={slot.id} className="rounded-3xl border border-stone-200 bg-white/70 p-5">
                {body}
              </div>
            );
          }
          return (
            <Link
              key={slot.id}
              href={variantPath(view.variant, { slug: post.slug })}
              className="rounded-3xl border border-stone-200 bg-white p-5 hover:border-stone-900"
            >
              {body}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function Empty({ posts }: { posts: BlogPost[] }) {
  if (posts.length > 0) return null;
  return <p className="text-lg text-stone-600">Todavía no hay artículos publicados.</p>;
}

export function ProposalIndexBody({ view }: { view: IndexView }) {
  const revista = view.variant === 'revista';
  const crumbs = indexCrumbs(view);
  const heading = view.category?.name ?? BLOG_INDEX_H1;
  const pricePost = view.category ? undefined : currentPricePost(view.posts);
  const intro = view.category
    ? `Notas de ${view.category.name.toLowerCase()} sobre autos chinos en Argentina.`
    : BLOG_INDEX_INTRO;

  return (
    <>
      <JsonLd data={crumbSchema(crumbs)} />
      <JsonLd data={proposalListSchema(view)} />
      {revista ? (
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
          <VariantSwitch
            variant={view.variant}
            hrefFor={(variant) => variantPath(variant, { category: view.category?.slug, page: view.page })}
          />
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-primary-700">autoschinos.ar</p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl leading-tight text-stone-950 md:text-5xl">{heading}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-700">
            {intro}
            {pricePost ? (
              <>
                {' '}
                La lista vigente:{' '}
                <Link href={variantPath(view.variant, { slug: pricePost.slug })} className="font-semibold text-primary-800 underline">
                  {priceAnchor(pricePost)}
                </Link>
                .
              </>
            ) : null}
          </p>
          {view.featured ? (
            <div className="mt-8">
              <PostCard post={view.featured} variant={view.variant} layout="feature" />
            </div>
          ) : (
            <div className="mt-8">
              <Empty posts={view.posts} />
            </div>
          )}
          {!view.category && view.page === 1 ? <Formats view={view} /> : null}
          <div className="mt-10">
            <Filters view={view} />
          </div>
          {view.cards.length > 0 ? (
            <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {view.cards.map((post, index) => (
                <PostCard
                  key={post.slug}
                  post={post}
                  variant={view.variant}
                  layout="grid"
                  priority={!view.featured && index === 0}
                />
              ))}
            </div>
          ) : null}
          <Pager view={view} />
        </div>
      ) : (
        <div>
          <div className="bg-stone-950 text-white">
            <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
              <VariantSwitch
                variant={view.variant}
                hrefFor={(variant) => variantPath(variant, { category: view.category?.slug, page: view.page })}
              />
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-primary-300">
                Lunes · Miércoles · Viernes
              </p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{heading}</h1>
              <p className="mt-3 max-w-2xl text-stone-300">
                {intro}
                {pricePost ? (
                  <>
                    {' '}
                    La lista vigente:{' '}
                    <Link href={variantPath(view.variant, { slug: pricePost.slug })} className="font-semibold text-white underline">
                      {priceAnchor(pricePost)}
                    </Link>
                    .
                  </>
                ) : null}
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
            <aside>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">Categorías</p>
              <div className="mt-3">
                <Filters view={view} stacked />
              </div>
              <div className="mt-8 hidden lg:block">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">Formatos</p>
                <ul className="mt-3 space-y-3 text-sm">
                  {FORMAT_SLOTS.map((slot) => {
                    const post = view.posts.find((item) => seriesOf(item)?.id === slot.id);
                    return (
                      <li key={slot.id}>
                        <p className="font-semibold text-stone-900">{slot.title}</p>
                        <p className="text-stone-600">{slot.text}</p>
                        {post ? (
                          <Link href={variantPath(view.variant, { slug: post.slug })} className="text-primary-700 hover:underline">
                            {formatPostDate(post.date)}
                          </Link>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
            <div>
              {view.featured ? <PostCard post={view.featured} variant={view.variant} layout="feature" /> : <Empty posts={view.posts} />}
              <div className="mt-6">
                {view.cards.map((post, index) => (
                  <PostCard
                    key={post.slug}
                    post={post}
                    variant={view.variant}
                    layout="row"
                    priority={!view.featured && index === 0}
                  />
                ))}
              </div>
              <Pager view={view} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function ProposalIndex({ view }: { view: IndexView }) {
  const revista = view.variant === 'revista';
  return (
    <SiteShell
      className={revista ? 'min-h-screen bg-[#f6f1e8]' : 'min-h-screen bg-stone-50'}
      breadcrumbs={indexCrumbs(view)}
    >
      <ProposalIndexBody view={view} />
    </SiteShell>
  );
}
