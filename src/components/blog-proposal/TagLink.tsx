import React, { type ReactNode } from 'react';
import Link from 'next/link';
import type { BlogPost } from '@/lib/blog';
import { blogPath, tagIsLinked } from '@/lib/blog-proposal';

/**
 * Enlaza el tag si es indexable (al menos 3 notas publicadas).
 * Si no hay enlace, el mismo chip queda como texto. Nunca apunta a un 404.
 */
export default function TagLink({
  slug,
  className,
  posts,
  children,
}: {
  slug: string;
  className: string;
  posts?: BlogPost[];
  children: ReactNode;
}) {
  if (!tagIsLinked(slug, posts)) {
    return <span className={className}>{children}</span>;
  }
  return (
    <Link href={blogPath({ tag: slug })} className={className}>
      {children}
    </Link>
  );
}
