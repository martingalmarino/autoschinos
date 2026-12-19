import React, { type ReactNode } from 'react';
import Link from 'next/link';
import type { BlogPost } from '@/lib/blog';
import { blogPath, categoryIsLinked } from '@/lib/blog-proposal';

/** Enlaza la categoría solo si es indexable. Si no, el mismo chip queda como texto. */
export default function CategoryLink({
  slug,
  className,
  posts,
  current = false,
  children,
}: {
  slug: string;
  className: string;
  posts?: BlogPost[];
  current?: boolean;
  children: ReactNode;
}) {
  if (!categoryIsLinked(slug, posts)) {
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
