import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatPostDate, type BlogPost } from '@/lib/blog';

/** La home no muestra importes. La bajada del post sí puede traer el precio. */
function cardDescription(description: string): string {
  return description
    .split(/(?<=[.!?])\s+/)
    .filter((sentence) => !/US\$|\bUSD\b/.test(sentence))
    .join(' ');
}

export default function BlogTeaser({ posts }: { posts: BlogPost[] }) {
  const preview = posts.slice(0, 3);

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
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary-700">{post.title}</h3>
                {cardDescription(post.description) ? (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-3">{cardDescription(post.description)}</p>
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
