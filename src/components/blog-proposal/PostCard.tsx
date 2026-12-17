import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatPostDate, type BlogPost } from '@/lib/blog';
import { imageFit, seriesOf, variantPath, type ProposalVariant } from '@/lib/blog-proposal';

export default function PostCard({
  post,
  variant,
  layout,
  priority = false,
}: {
  post: BlogPost;
  variant: ProposalVariant;
  layout: 'feature' | 'grid' | 'row';
  priority?: boolean;
}) {
  const series = seriesOf(post);
  const fit = imageFit(post.image);
  const href = variantPath(variant, { slug: post.slug });
  const imageClass = fit === 'contain' ? 'object-contain' : 'object-cover';
  const serif = variant === 'revista';

  if (layout === 'row') {
    return (
      <Link href={href} className="group flex gap-4 border-b border-stone-200 py-4">
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-stone-100 sm:h-24 sm:w-36">
          <Image src={post.image.src} alt={post.image.alt} fill priority={priority} sizes="144px" className={imageClass} />
        </div>
        <span className="min-w-0">
          <span className="text-xs font-semibold uppercase tracking-wide text-primary-700">
            {post.category}
            {series ? <span className="text-stone-500"> · {series.label}</span> : null}
          </span>
          <span className="mt-1 block text-lg font-semibold leading-snug text-stone-900 group-hover:text-primary-800">
            {post.title}
          </span>
          <time dateTime={post.date} className="mt-1 block text-xs text-stone-500">
            {formatPostDate(post.date)}
          </time>
          <span className="mt-1 block text-[11px] text-stone-500">{post.image.credit}</span>
        </span>
      </Link>
    );
  }

  if (layout === 'grid') {
    return (
      <Link href={href} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white">
        <div className="relative aspect-[16/9] bg-stone-100">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 30vw, 100vw"
            className={`${imageClass} ${fit === 'cover' ? 'transition duration-500 group-hover:scale-[1.03]' : ''}`}
          />
        </div>
        <span className="flex flex-1 flex-col p-5">
          <span className="text-xs font-semibold uppercase tracking-wide text-primary-700">
            {post.category}
            {series ? <span className="ml-2 rounded-full bg-stone-900 px-2 py-0.5 text-[10px] tracking-normal text-white">{series.label}</span> : null}
          </span>
          <span className={`mt-2 text-xl leading-snug text-stone-900 ${serif ? 'font-serif' : 'font-semibold'}`}>
            {post.title}
          </span>
          <span className="mt-2 line-clamp-3 text-sm leading-6 text-stone-600">{post.description}</span>
          <time dateTime={post.date} className="mt-4 block text-xs text-stone-500">
            {formatPostDate(post.date)}
          </time>
          <span className="mt-1 block text-[11px] text-stone-500">{post.image.credit}</span>
        </span>
      </Link>
    );
  }

  return (
    <Link href={href} className="group block">
      <div className={`relative overflow-hidden bg-stone-100 ${variant === 'revista' ? 'aspect-[16/9] rounded-[1.75rem]' : 'aspect-[16/10] rounded-2xl'}`}>
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          priority
          sizes="(min-width: 1024px) 1100px, 100vw"
          className={`${imageClass} ${fit === 'cover' ? 'transition duration-700 group-hover:scale-[1.02]' : ''}`}
        />
      </div>
      <p className="mt-2 text-xs text-stone-500">{post.image.credit}</p>
      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-primary-700">
        {post.category}
        {series ? <span className="ml-2 rounded-full bg-stone-900 px-2.5 py-1 text-[11px] font-semibold tracking-normal text-white">{series.label}</span> : null}
      </p>
      <h2 className={`mt-2 text-3xl leading-tight text-stone-950 md:text-5xl ${serif ? 'font-serif' : 'font-bold tracking-tight'}`}>
        {post.title}
      </h2>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-stone-700">{post.description}</p>
      <time dateTime={post.date} className="mt-3 block text-sm text-stone-500">
        {formatPostDate(post.date)}
      </time>
    </Link>
  );
}
