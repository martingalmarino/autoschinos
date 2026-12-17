import React from 'react';
import Link from 'next/link';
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{heading}</h2>
        <ul className="space-y-4">
          {notes.map((post) => (
            <li key={post.slug} className="border-b border-gray-100 pb-4">
              <Link href={`/blog/${post.slug}`} className="text-lg font-semibold text-primary-700 hover:underline">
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
