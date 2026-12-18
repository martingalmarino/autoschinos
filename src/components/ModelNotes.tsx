import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatPostDate, getPosts } from '@/lib/blog';
import { postsAboutModel } from '@/lib/blog-proposal';
import type { CarModel } from '@/lib/catalog';
import { displayName } from '@/lib/display-name';
import { notesForModel } from '@/lib/model-links';

export default function ModelNotes({ model }: { model: CarModel }) {
  const posts = getPosts();
  const seen = new Set<string>();
  const notes = [...notesForModel(model, posts), ...postsAboutModel(model, posts)].filter((post) => {
    if (seen.has(post.slug)) return false;
    seen.add(post.slug);
    return true;
  });
  if (notes.length === 0) return null;
  const heading = `Notas sobre el ${displayName(model.brand, model.nombre)}`;

  return (
    <section className="py-12 bg-white" aria-label={heading}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="ac-title mb-6">{heading}</h2>
        <ul className="grid md:grid-cols-3 gap-6">
          {notes.map((post) => (
            <li key={post.slug} className="border-b border-gray-100 pb-4">
              <Link href={`/blog/${post.slug}`} className="block text-lg font-bold hover:text-primary-700">
                <span className="block relative rounded-lg aspect-video mb-3 overflow-hidden bg-gray-100">
                  <Image src={post.image.src} alt={post.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </span>
                {post.title}
              </Link>
              <p className="mt-1 text-sm text-gray-500">
                {post.category}
                <span aria-hidden="true"> · </span>
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
