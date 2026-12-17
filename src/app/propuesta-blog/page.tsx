import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import { getPosts } from '@/lib/blog';
import { breadcrumbJsonLd } from '@/lib/json-ld';
import { PROPOSAL_ROBOTS, imageFit, variantPath } from '@/lib/blog-proposal';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Dos formas de leer el blog de autoschinos.ar: una portada de revista y una grilla de redacción.',
  robots: PROPOSAL_ROBOTS,
};

const OPTIONS = [
  {
    variant: 'revista' as const,
    kicker: 'Lectura larga',
    title: 'Revista',
    text: 'La nota más nueva abre la portada. Las categorías filtran la grilla, y cada artículo tiene índice, datos clave y fichas.',
    slug: 'renault-geely-distribuidor-oficial-argentina',
  },
  {
    variant: 'redaccion' as const,
    kicker: 'Consulta rápida',
    title: 'Redacción',
    text: 'Una grilla corta para entrar a un precio o a una novedad, con la lista del mes siempre a mano.',
    slug: 'precios-autos-chinos-argentina-noviembre-2026',
  },
];

export default function ProposalHubPage() {
  const posts = getPosts();
  const crumbs = [
    { name: 'Inicio', href: '/' },
    { name: 'Blog', href: '/propuesta-blog' },
  ];

  return (
    <SiteShell className="min-h-screen bg-[#f6f1e8]" breadcrumbs={crumbs}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Inicio', path: '/' },
          { name: 'Blog', path: '/propuesta-blog' },
        ])}
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary-700">autoschinos.ar</p>
        <h1 className="mt-2 max-w-3xl font-serif text-5xl leading-none text-stone-950 md:text-6xl">
          El blog, de dos maneras
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-700">
          Las mismas notas, leídas de dos formas. Publicamos tres veces por semana: lunes, miércoles y viernes.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {OPTIONS.map((option) => {
            const post = posts.find((item) => item.slug === option.slug) ?? posts[0];
            const fit = post ? imageFit(post.image) : 'cover';
            return (
              <Link
                key={option.variant}
                href={variantPath(option.variant)}
                className="group overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white"
              >
                {post ? (
                  <div className="relative aspect-[16/9] bg-stone-100">
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      fill
                      priority
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className={fit === 'contain' ? 'object-contain' : 'object-cover'}
                    />
                  </div>
                ) : null}
                <div className="p-6">
                  {post ? <p className="text-xs text-stone-500">{post.image.credit}</p> : null}
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary-700">{option.kicker}</p>
                  <h2 className="mt-2 font-serif text-4xl text-stone-950">{option.title}</h2>
                  <p className="mt-3 text-base leading-7 text-stone-700">{option.text}</p>
                  <p className="mt-4 text-sm font-semibold text-stone-950 group-hover:text-primary-700">Entrar</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </SiteShell>
  );
}
