import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProposalArticle from '@/components/blog-proposal/ProposalArticle';
import { getPostBySlug } from '@/lib/blog';
import { blogPath, presentArticle } from '@/lib/blog-proposal';
import { previewArticleNow } from '@/lib/preview-clock';

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ asOf?: string | string[] }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const now = previewArticleNow(query.asOf);
  const post = now == null ? undefined : getPostBySlug(slug, now);
  if (!post) return { title: 'Artículo no encontrado', robots: { index: false, follow: false } };
  return {
    title: post.title,
    description: post.description,
    robots: { index: false, follow: false },
    alternates: { canonical: blogPath({ slug: post.slug }) },
  };
}

export default async function PreviewBlogPostPage({ params, searchParams }: PageProps) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const now = previewArticleNow(query.asOf);
  if (now == null) notFound();
  const post = getPostBySlug(slug, now);
  if (!post) notFound();
  return <ProposalArticle view={presentArticle(post)} path={blogPath({ slug: post.slug })} />;
}
