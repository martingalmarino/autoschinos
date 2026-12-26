import React from 'react';
import Link from 'next/link';
import { formatPostDate, monthlyPricesLinkText, type BlogPost } from '@/lib/blog';

interface MonthlyPricesLinkProps {
  post: BlogPost;
  /** En la home, la última actualización de contenido del catálogo. */
  updatedLabel?: string;
}

/** CTA de la home. Solo texto, en el HTML inicial, para no sumar imagen ni un corrimiento. */
export default function MonthlyPricesLink({ post, updatedLabel }: MonthlyPricesLinkProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-l-4 border-primary-600 bg-gray-50 px-4 py-3">
      <p className="text-sm font-medium text-gray-500 mb-1">
        Actualizado el {updatedLabel ?? formatPostDate(post.date)}
      </p>
      <Link
        href={`/blog/${post.slug}`}
        className="text-base font-bold text-primary-600 hover:text-primary-700"
      >
        {monthlyPricesLinkText(post)}
      </Link>
    </div>
  );
}
