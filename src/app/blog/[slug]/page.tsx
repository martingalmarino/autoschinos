import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import BlogArticle from '@/components/BlogArticle';
import JsonLd from '@/components/JsonLd';
import { getPostBySlug, getPosts } from '@/lib/blog';
import { categoryGroups, categoryPath } from '@/lib/blog-seo';
import { blogPostingJsonLd, breadcrumbJsonLd, schemaDate } from '@/lib/json-ld';
import { absoluteUrl, SITE_NAME } from '@/lib/site';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Artículo no encontrado' };

  const url = absoluteUrl(`/blog/${post.slug}`);
  const image = absoluteUrl(post.image.src);
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: `${post.title} | ${SITE_NAME}`,
      description: post.description,
      url,
      publishedTime: schemaDate(post.date),
      modifiedTime: schemaDate(post.updated ?? post.date),
      images: [{ url: image, width: post.image.width, height: post.image.height, alt: post.image.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const category = categoryGroups().find((group) => group.name === post.category);
  const categoryHref = category ? categoryPath(category.slug) : '/blog';
  const crumbs = [
    { name: 'Inicio', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: post.category, href: categoryHref },
    { name: post.title, href: path },
  ];

  return (
    <SiteShell className="min-h-screen bg-gray-50" breadcrumbs={crumbs}>
      <JsonLd
        data={breadcrumbJsonLd(crumbs.map((item) => ({ name: item.name, path: item.href })))}
      />
      <JsonLd data={blogPostingJsonLd(post)} />
      <BlogArticle post={post} />
    </SiteShell>
  );
}
