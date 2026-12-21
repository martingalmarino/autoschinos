import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProposalArticle from '@/components/blog-proposal/ProposalArticle';
import { getAllPosts, getPostBySlug, postModifiedDateTime, postPublishedDateTime, postSeoTitle } from '@/lib/blog';
import { blogPath, presentArticle } from '@/lib/blog-proposal';
import { syncPublishClock } from '@/lib/publish-clock';
import { absoluteUrl, SITE_NAME } from '@/lib/site';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

/** Si la nota todavía no llegó a publishAt, notFound(); ISR para publicarla sin otro deploy. */
export const revalidate = 3600;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Artículo no encontrado' };

  const url = absoluteUrl(blogPath({ slug: post.slug }));
  const image = absoluteUrl(post.image.src);
  const seoTitle = postSeoTitle(post);
  return {
    title: seoTitle,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: `${seoTitle} | ${SITE_NAME}`,
      description: post.description,
      url,
      publishedTime: postPublishedDateTime(post),
      modifiedTime: postModifiedDateTime(post),
      images: [{ url: image, width: post.image.width, height: post.image.height, alt: post.image.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      ...(post.seoTitle && (post.date >= '2027-01-01' || post.previewOnly)
        ? { title: `${seoTitle} | ${SITE_NAME}` }
        : {}),
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  await syncPublishClock();
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const path = blogPath({ slug: post.slug });
  return <ProposalArticle view={presentArticle(post)} path={path} />;
}
