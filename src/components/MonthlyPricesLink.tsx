import React from 'react';
import Link from 'next/link';
import { formatPostDate, monthlyPricesLinkText, type BlogPost } from '@/lib/blog';

interface MonthlyPricesLinkProps {
  post: BlogPost;
}

/** CTA de la home. Solo texto, en el HTML inicial, para no sumar imagen ni un corrimiento. */
export default function MonthlyPricesLink({ post }: MonthlyPricesLinkProps) {
  return (
    <div className="mb-10 rounded-2xl border border-primary-200 bg-white px-6 py-5 text-center shadow-sm">
      <p className="text-sm font-medium text-gray-500 mb-1">
        Actualizado el {formatPostDate(post.date)}
      </p>
      <Link
        href={`/blog/${post.slug}`}
        className="text-lg md:text-xl font-bold text-primary-600 hover:text-primary-700"
      >
        {monthlyPricesLinkText(post)}
      </Link>
    </div>
  );
}
