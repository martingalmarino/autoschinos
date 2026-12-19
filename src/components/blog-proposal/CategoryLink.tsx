import React, { type ReactNode } from 'react';
import Link from 'next/link';
import type { BlogPost } from '@/lib/blog';
import { blogPath, categoryIsLinked, categoryPageExists } from '@/lib/blog-proposal';

/**
 * Enlaza la categoría si es indexable.
 * Las pills del índice enlazan en cuanto la página existe (al menos 1 nota).
 * Si no hay enlace, el mismo chip queda como texto.
 */
export default function CategoryLink({
  slug,
  className,
  posts,
  current = false,
  linkWhenPublished = false,
  children,
}: {
  slug: string;
  className: string;
  posts?: BlogPost[];
  current?: boolean;
  linkWhenPublished?: boolean;
  children: ReactNode;
}) {
  const linked = linkWhenPublished ? categoryPageExists(slug, posts) : categoryIsLinked(slug, posts);
  if (!linked) {
    return (
      <span className={className} aria-current={current ? 'page' : undefined}>
        {children}
      </span>
    );
  }
  return (
    <Link
      href={blogPath({ category: slug })}
      className={className}
      aria-current={current ? 'page' : undefined}
    >
      {children}
    </Link>
  );
}
