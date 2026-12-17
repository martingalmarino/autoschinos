import React, { type ReactNode } from 'react';
import Link from 'next/link';
import type { BlogPost } from '@/lib/blog';
import { blogPath, categoryPageExists } from '@/lib/blog-proposal';

/** Enlaza la categoría solo si /blog/categoria/{slug} responde 200. */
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
  if (!categoryPageExists(slug, posts)) {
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
