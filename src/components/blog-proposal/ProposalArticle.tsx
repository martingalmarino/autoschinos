import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import { formatPostDate } from '@/lib/blog';
import { previousPricesLinkText } from '@/lib/blog-seo';
import { slugify } from '@/lib/catalog';
import {
  articleCrumbs,
  articleSchemaCrumbs,
  blogPath,
  blocksInArticleBody,
  crumbSchema,
  imageFit,
  proposalArticleSchema,
  type ArticleView,
} from '@/lib/blog-proposal';
import CategoryLink from '@/components/blog-proposal/CategoryLink';
import TagLink from '@/components/blog-proposal/TagLink';
import PostCard from '@/components/blog-proposal/PostCard';
import ShareBar from '@/components/blog-proposal/ShareBar';
import { BlockView, Callout, KeyFacts, ModelCards } from '@/components/blog-proposal/Blocks';
import RichText from '@/components/blog-proposal/RichText';
import ExternalLink from '@/components/ExternalLink';
import PriceExplorer, { type PriceRow } from '@/components/blog-proposal/PriceExplorer';
import SourceList from '@/components/SourceList';

// Los resúmenes de fin de nota repiten modelos. Solo se usan tablas de marca.
function priceRows(view: ArticleView): PriceRow[] {
  if (view.series?.id !== 'precios-mensuales') return [];
  return view.post.sections.flatMap((section, i) => {
    const brand = section.heading.split(':')[0].trim();
    if (/^Los (autos|más)/i.test(brand)) return [];
    return section.blocks.flatMap((block) => {
      if (block.type !== 'table' || block.headers[0] !== 'Modelo' ||
          block.headers[1] !== 'Versión' || block.headers[2] !== 'Precio (US$)') return [];
      const kind = block.headers.indexOf('Tipo de precio');
      return block.rows.filter((row) => /^\d/.test(row[2])).map((row) => ({
        brand, model: row[0], version: row[1], price: row[2],
        kind: row[kind] ?? '', section: view.sectionIds[i],
      }));
    });
  });
}

function monogram(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function Toc({ view, className }: { view: ArticleView; className?: string }) {
  return (
    <nav aria-label="En esta nota" className={className}>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">En esta nota</p>
      <ol className="mt-3 space-y-2 text-sm leading-5">
        {view.post.sections.map((section, index) => (
          <li key={view.sectionIds[index]}>
            <a href={`#${view.sectionIds[index]}`} className="text-gray-700 hover:text-primary-700">
              <span className="mr-2 tabular-nums text-gray-500">{index + 1}</span>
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
  const fit = imageFit(post.image);

  return (
    <>
      <JsonLd data={crumbSchema(articleSchemaCrumbs(post, path))} />
      <JsonLd data={proposalArticleSchema(post, path, view.author)} />
      <article className="pb-16 ac-article">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 grid lg:grid-cols-2 gap-5 lg:gap-10 items-center">
          <header className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <CategoryLink
                slug={slugify(post.category)}
                className="text-sm font-semibold uppercase tracking-wide text-primary-700"
              >
                {post.category}
              </CategoryLink>
              {view.series ? (
                <span className="rounded-full bg-gray-900 px-2.5 py-1 text-xs font-medium text-white">{view.series.label}</span>
              ) : null}
              {(post.tags ?? []).map((tag) => (
                <TagLink
                  key={tag}
                  slug={slugify(tag)}
                  className="inline-flex shrink-0 min-h-11 items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium border border-gray-300 bg-white text-gray-800 hover:border-gray-900"
                >
                  {tag}
                </TagLink>
              ))}
            </div>
            <h1 className="mt-3 font-extrabold text-3xl leading-tight md:text-4xl xl:text-5xl">{post.title}</h1>
            <p className="mt-4 md:text-lg text-gray-700">{post.description}</p>
            <p className="mt-4 text-sm text-gray-600">
              <span className="font-semibold text-gray-900">{view.author}</span>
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

          <figure className="min-w-0">
            <div className={`overflow-hidden rounded-xl ${fit === 'contain' ? 'bg-white' : 'bg-gray-200'}`}>
              <Image
                src={post.image.src}
                alt={post.image.alt}
                width={post.image.width}
                height={post.image.height}
                priority
                fetchPriority="high"
                decoding="sync"
                sizes="(min-width: 1024px) 600px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)"
                className={`h-auto w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
              />
            </div>
            <figcaption className="mt-2 text-xs text-gray-500">
              <RichText text={post.image.credit} />
            </figcaption>
          </figure>
        </div>

        <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6 lg:grid lg:grid-cols-[minmax(0,42rem)_16rem] lg:justify-center lg:gap-12 xl:grid-cols-[minmax(0,1fr)_14rem] xl:gap-8">
          <div className="mx-auto w-full min-w-0 max-w-[42rem] xl:mx-0 xl:max-w-none">
            <PriceExplorer rows={priceRows(view)} />

            <details className="mt-6 rounded-2xl border border-gray-200 bg-white px-4 py-3 lg:hidden">
              <summary className="cursor-pointer text-sm font-semibold">En esta nota</summary>
              <Toc view={view} className="mt-3" />
            </details>

            {view.leadKeyfacts ? <KeyFacts block={view.leadKeyfacts} /> : null}
            {view.leadCallout ? <Callout block={view.leadCallout} /> : null}

            <div className="mt-8 space-y-10 text-[1.0625rem] md:text-lg leading-8 text-gray-800">
              {post.sections.map((section, index) => (
                <section key={view.sectionIds[index]} id={view.sectionIds[index]} className="scroll-mt-32">
                  <h2 className="mb-4 max-w-[42rem] font-bold text-2xl text-gray-900">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mb-4 max-w-[42rem]">
                      <RichText text={paragraph} />
                    </p>
                  ))}
                  {blocksInArticleBody(section.blocks, view.leadKeyfacts).map((block, blockIndex) => (
                    <BlockView key={blockIndex} block={block} />
                  ))}
                </section>
              ))}
            </div>

            {post.sources.length > 0 ? (
              <section className="mt-12 border-t border-gray-200 pt-6">
                <SourceList count={post.sources.length}>
                  <ul className="space-y-2 text-sm leading-6">
                    {post.sources.map((source) => (
                      <li key={`${source.title}-${source.url ?? ''}`}>
                        {source.url ? (
                          <ExternalLink href={source.url} className="font-medium text-primary-700 underline decoration-primary-300 underline-offset-2" target="_blank" rel="noopener noreferrer">
                            {source.title}
                          </ExternalLink>
                        ) : (
                          source.title
                        )}
                      </li>
                    ))}
                  </ul>
                </SourceList>
              </section>
            ) : null}

            <div className="mt-8">
              <ShareBar title={post.title} />
            </div>

            <div className="mt-8 flex gap-4 border-t border-gray-200 pt-6" data-section="author">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary-600 text-sm font-semibold text-white" aria-hidden="true">
                {monogram(view.author)}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{view.author}</p>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  Lanzamientos, precios y novedades de los autos chinos en Argentina.
                </p>
              </div>
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-9rem)] overflow-y-auto border-t-2 border-primary-600 bg-white py-4">
              <Toc view={view} />
            </div>
          </aside>
        </div>

        <div className="mx-auto mt-4 max-w-3xl px-4 sm:px-6">
          {view.months?.previous ? (
            <p className="mb-6">
              <Link
                href={blogPath({ slug: view.months.previous.slug })}
                className="font-medium text-primary-700 underline decoration-primary-300 underline-offset-2"
              >
                {previousPricesLinkText(view.months.previous)}
              </Link>
            </p>
          ) : null}
          <ModelCards models={view.railModels} />
        </div>

        {view.related.length > 0 ? (
          <section className="mx-auto mt-14 max-w-6xl px-4 sm:px-6" aria-label="Seguir leyendo">
            <h2 className="font-bold text-2xl text-gray-900">Seguir leyendo</h2>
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
    <SiteShell className="min-h-screen bg-white" breadcrumbs={articleCrumbs(view.post, path)}>
      <ProposalArticleBody view={view} path={path} />
    </SiteShell>
  );
}
