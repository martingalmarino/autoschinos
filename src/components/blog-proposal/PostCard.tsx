import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatPostDate, type BlogPost } from '@/lib/blog';
import { blogPath, imageFit, seriesOf } from '@/lib/blog-proposal';

export default function PostCard({
  post,
  layout,
  priority = false,
}: {
  post: BlogPost;
  layout: 'feature' | 'grid' | 'row';
  priority?: boolean;
}) {
  const series = seriesOf(post);
  const fit = imageFit(post.image);
  const href = blogPath({ slug: post.slug });
  const imageClass = fit === 'contain' ? 'object-contain' : 'object-cover';

  if (layout === 'row') {
    return (
      <Link href={href} className="group flex gap-4 border-b border-gray-200 py-4">
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:h-24 sm:w-36">
          <Image src={post.image.src} alt={post.image.alt} fill priority={priority} sizes="144px" className={imageClass} />
        </div>
        <span className="min-w-0">
          <span className="text-xs font-semibold uppercase tracking-wide text-primary-700">
            {post.category}
            {series ? <span className="text-gray-500"> · {series.label}</span> : null}
          </span>
          <span className="mt-1 block text-base lg:text-lg font-bold leading-tight text-gray-900 group-hover:text-primary-800">
            {post.title}
          </span>
          <time dateTime={post.date} className="mt-1 block text-xs text-gray-500">
            {formatPostDate(post.date)}
          </time>
          <span className="mt-1 block text-xs text-gray-500">{post.image.credit}</span>
        </span>
      </Link>
    );
  }

  if (layout === 'grid') {
    return (
      <Link href={href} className="group flex h-full flex-col overflow-hidden rounded-lg">
        <div className="relative aspect-[16/9] rounded-lg overflow-hidden bg-gray-100">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 30vw, 100vw"
            className={`${imageClass} ${fit === 'cover' ? 'transition duration-500 group-hover:scale-[1.03]' : ''}`}
          />
        </div>
        <span className="flex flex-1 flex-col pt-4">
          <span className="text-xs font-semibold uppercase tracking-wide text-primary-700">
            {post.category}
            {series ? <span className="ml-2 rounded-full bg-gray-900 px-2 py-0.5 text-[10px] tracking-normal text-white">{series.label}</span> : null}
          </span>
          <span className="mt-2 font-bold text-xl leading-snug text-gray-900">
            {post.title}
          </span>
          <span className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600">{post.description}</span>
          <time dateTime={post.date} className="mt-4 block text-xs text-gray-500">
            {formatPostDate(post.date)}
          </time>
          <span className="mt-1 block text-xs text-gray-500">{post.image.credit}</span>
        </span>
      </Link>
    );
  }

  return (
    <Link href={href} className="group flex flex-col">
      <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-gray-100">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          priority
          sizes="(min-width: 1024px) 730px, 100vw"
          className={`${imageClass} ${fit === 'cover' ? 'transition duration-700 group-hover:scale-[1.02]' : ''}`}
        />
      </div>
      <p className="mt-2 text-xs text-gray-500">{post.image.credit}</p>
      <p className="mt-4 md:mt-0 md:order-first text-sm font-semibold uppercase tracking-wide text-primary-700">
        {post.category}
        {series ? <span className="ml-2 rounded-full bg-gray-900 px-2.5 py-1 text-xs font-semibold tracking-normal text-white">{series.label}</span> : null}
      </p>
      <h2 className="mt-2 md:order-first md:mb-4 font-extrabold text-2xl leading-tight text-gray-900 md:text-4xl group-hover:text-primary-700">
        {post.title}
      </h2>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-gray-700">{post.description}</p>
      <time dateTime={post.date} className="mt-3 block text-sm text-gray-500">
        {formatPostDate(post.date)}
      </time>
    </Link>
  );
}
