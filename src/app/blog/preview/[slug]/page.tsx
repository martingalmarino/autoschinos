import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProposalArticle from '@/components/blog-proposal/ProposalArticle';
import { getPostForPreview, postSeoTitle } from '@/lib/blog';
import { blogPath, presentArticle } from '@/lib/blog-proposal';
import { previewArticleNow } from '@/lib/preview-clock';
import { SITE_NAME } from '@/lib/site';

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ asOf?: string | string[] }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const now = previewArticleNow(query.asOf);
  const post = now == null ? undefined : getPostForPreview(slug, now);
  if (!post) return { title: 'Artículo no encontrado', robots: { index: false, follow: false } };
  if (!post.previewOnly) {
    return {
      title: post.title,
      description: post.description,
      robots: { index: false, follow: false },
      alternates: { canonical: blogPath({ slug: post.slug }) },
    };
  }
  const seoTitle = postSeoTitle(post);
  return {
    title: seoTitle,
    description: post.description,
    robots: { index: false, follow: false },
    alternates: { canonical: blogPath({ slug: post.slug }) },
    openGraph: {
      title: `${seoTitle} | ${SITE_NAME}`,
      description: post.description,
    },
    twitter: {
      title: `${seoTitle} | ${SITE_NAME}`,
    },
  };
}

export default async function PreviewBlogPostPage({ params, searchParams }: PageProps) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const now = previewArticleNow(query.asOf);
  if (now == null) notFound();
  const post = getPostForPreview(slug, now);
  if (!post) notFound();
  return <ProposalArticle view={presentArticle(post)} path={blogPath({ slug: post.slug })} />;
}
