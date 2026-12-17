import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import { formatPostDate } from '@/lib/blog';
import { priceAnchor } from '@/lib/blog-seo';
import { slugify } from '@/lib/catalog';
import {
  articleCrumbs,
  blogPath,
  crumbSchema,
  imageFit,
  proposalArticleSchema,
  type ArticleView,
} from '@/lib/blog-proposal';
import PostCard from '@/components/blog-proposal/PostCard';
import ShareBar from '@/components/blog-proposal/ShareBar';
import { BlockView, Callout, KeyFacts, ModelCards } from '@/components/blog-proposal/Blocks';
import RichText from '@/components/blog-proposal/RichText';

function monogram(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function Toc({ view, className }: { view: ArticleView; className?: string }) {
  return (
    <nav aria-label="En esta nota" className={className}>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">En esta nota</p>
      <ol className="mt-3 space-y-2 text-sm leading-5">
        {view.post.sections.map((section, index) => (
          <li key={view.sectionIds[index]}>
            <a href={`#${view.sectionIds[index]}`} className="text-stone-700 hover:text-primary-700">
              <span className="mr-2 tabular-nums text-stone-400">{index + 1}</span>
              {section.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ProposalArticleBody({ view, path }: { view: ArticleView; path: string }) {
  const { post } = view;
  const crumbs = articleCrumbs(post, path);
  const fit = imageFit(post.image);
  const categoryHref = blogPath({ category: slugify(post.category) });

  return (
    <>
      <JsonLd data={crumbSchema(crumbs)} />
      <JsonLd data={proposalArticleSchema(post, path, view.author)} />
      <article className="pb-16">
        <header className="mx-auto max-w-3xl px-4 pt-8 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <Link href={categoryHref} className="text-sm font-semibold uppercase tracking-wide text-primary-700">
              {post.category}
            </Link>
            {view.series ? (
              <span className="rounded-full bg-stone-900 px-2.5 py-1 text-xs font-medium text-white">{view.series.label}</span>
            ) : null}
          </div>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-stone-950 md:text-5xl">{post.title}</h1>
          <p className="mt-4 text-sm text-stone-600">
            <span className="font-semibold text-stone-900">{view.author}</span>
            <span aria-hidden="true"> · </span>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            {post.updated && post.updated !== post.date ? (
              <>
                <span aria-hidden="true"> · </span>
                <span>
                  Actualizada el <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>
                </span>
              </>
            ) : null}
            <span aria-hidden="true"> · </span>
            <span>{view.minutes} min de lectura</span>
          </p>
        </header>

        <figure className="mx-auto mt-6 max-w-5xl px-4 sm:px-6">
          <div className={`overflow-hidden rounded-[1.5rem] ${fit === 'contain' ? 'bg-white' : 'bg-stone-200'}`}>
            <Image
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              priority
              sizes="(min-width: 1024px) 960px, 100vw"
              className={`h-auto w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
            />
          </div>
          <figcaption className="mt-2 text-xs text-stone-500">{post.image.credit}</figcaption>
        </figure>

        <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6 lg:grid lg:grid-cols-[minmax(0,42rem)_16rem] lg:justify-center lg:gap-12">
          <div className="mx-auto w-full max-w-[42rem]">
            <p className="text-xl leading-8 text-stone-800">{post.description}</p>

            <details className="mt-6 rounded-2xl border border-stone-200 bg-white px-4 py-3 lg:hidden">
              <summary className="cursor-pointer text-sm font-semibold">En esta nota</summary>
              <Toc view={view} className="mt-3" />
            </details>

            {view.leadKeyfacts ? <KeyFacts block={view.leadKeyfacts} /> : null}
            {view.leadCallout ? <Callout block={view.leadCallout} /> : null}

            <div className="mt-8 space-y-10 text-[1.0625rem] leading-8 text-stone-800">
              {post.sections.map((section, index) => (
                <section key={view.sectionIds[index]} id={view.sectionIds[index]} className="scroll-mt-32">
                  <h2 className="mb-4 font-serif text-2xl text-stone-950">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mb-4">
                      <RichText text={paragraph} />
                    </p>
                  ))}
                  {section.blocks.map((block, blockIndex) => (
                    <BlockView key={blockIndex} block={block} />
                  ))}
                </section>
              ))}
            </div>

            {post.sources.length > 0 ? (
              <section className="mt-12 border-t border-stone-200 pt-6">
                <h2 className="font-serif text-xl text-stone-950">Fuentes</h2>
                <ul className="mt-3 space-y-2 text-sm leading-6">
                  {post.sources.map((source) => (
                    <li key={`${source.title}-${source.url ?? ''}`}>
                      {source.url ? (
                        <a href={source.url} className="font-medium text-primary-700 underline decoration-primary-300 underline-offset-2" target="_blank" rel="noopener noreferrer">
                          {source.title}
                        </a>
                      ) : (
                        source.title
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <div className="mt-8">
              <ShareBar title={post.title} />
            </div>

            <div className="mt-8 flex gap-4 border-t border-stone-200 pt-6" data-section="author">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary-600 text-sm font-semibold text-white" aria-hidden="true">
                {monogram(view.author)}
              </div>
              <div>
                <p className="font-semibold text-stone-950">{view.author}</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Notas de autoschinos.ar sobre marcas, precios y lanzamientos en Argentina.
                </p>
              </div>
            </div>
          </div>

          <aside className="hidden self-start lg:block">
            <div className="sticky top-32 max-h-[calc(100vh-9rem)] overflow-y-auto rounded-2xl border border-stone-200 bg-white/90 p-4">
              <Toc view={view} />
            </div>
          </aside>
        </div>

        <div className="mx-auto mt-4 max-w-3xl px-4 sm:px-6">
          {view.months ? (
            <nav aria-label="Listas mensuales de precios" className="rounded-2xl border border-stone-200 bg-white px-5 py-4">
              <p className="font-semibold text-stone-900">Una nota por mes</p>
              <p className="mt-1 text-sm leading-6 text-stone-600">
                La lista de cada mes queda en su URL. No se reescribe la del mes anterior.
              </p>
              {view.months.previous || view.months.next ? (
                <div className="mt-3 flex flex-col gap-2 text-sm font-semibold">
                  {view.months.previous ? (
                    <Link href={blogPath({ slug: view.months.previous.slug })} className="text-primary-700 hover:underline">
                      Mes anterior: {priceAnchor(view.months.previous)}
                    </Link>
                  ) : null}
                  {view.months.next ? (
                    <Link href={blogPath({ slug: view.months.next.slug })} className="text-primary-700 hover:underline">
                      Mes siguiente: {priceAnchor(view.months.next)}
                    </Link>
                  ) : null}
                </div>
              ) : null}
            </nav>
          ) : null}
          <ModelCards models={view.railModels} />
        </div>

        {view.related.length > 0 ? (
          <section className="mx-auto mt-14 max-w-6xl px-4 sm:px-6" aria-label="Seguir leyendo">
            <h2 className="font-serif text-2xl text-stone-950">Seguir leyendo</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {view.related.map((item) => (
                <PostCard key={item.slug} post={item} layout="grid" />
              ))}
            </div>
          </section>
        ) : null}
      </article>
    </>
  );
}

export default function ProposalArticle({ view, path }: { view: ArticleView; path: string }) {
  return (
    <SiteShell className="min-h-screen bg-[#f6f1e8]" breadcrumbs={articleCrumbs(view.post, path)}>
      <ProposalArticleBody view={view} path={path} />
    </SiteShell>
  );
}
