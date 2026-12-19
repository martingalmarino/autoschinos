import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatPostDate, HOME_TEASER_LIMIT, homeTeaserDescription, type HomeTeaserPost } from '@/lib/blog';

export default function BlogTeaser({ posts }: { posts: HomeTeaserPost[] }) {
  const preview = posts.slice(0, HOME_TEASER_LIMIT);

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="ac-title mb-3">Actualidad</h2>
          {preview.length === 0 ? (
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Todavía no hay artículos publicados.
            </p>
          ) : null}
        </div>

        {preview.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {preview.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group"
              >
                <div className="relative aspect-video overflow-hidden rounded-lg bg-gray-100 mb-4">
                  <Image src={post.image.src} alt={post.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <p className="ac-kicker mb-2">
                  {post.category}
                </p>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary-700">{post.shortTitle ?? post.title}</h3>
                {homeTeaserDescription(post.description) ? (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-3">{homeTeaserDescription(post.description)}</p>
                ) : null}
                <time dateTime={post.date} className="block text-xs text-gray-500 mb-3">
                  {formatPostDate(post.date)}
                </time>
                <span className="text-primary-600 text-sm font-semibold">Leer →</span>
              </Link>
            ))}
          </div>
        )}

        <div className="text-center">
          <Link href="/blog" className="btn-primary inline-block">
            Ir al blog
          </Link>
        </div>
      </div>
    </section>
  );
}
