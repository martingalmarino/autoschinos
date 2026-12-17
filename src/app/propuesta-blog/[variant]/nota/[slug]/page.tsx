import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProposalArticle from '@/components/blog-proposal/ProposalArticle';
import { getPostBySlug, getPosts } from '@/lib/blog';
import {
  isVariant,
  presentArticle,
  proposalPostMetadata,
  variantPath,
  VARIANTS,
} from '@/lib/blog-proposal';

interface PageProps {
  params: Promise<{ variant: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return VARIANTS.flatMap((variant) => getPosts().map((post) => ({ variant, slug: post.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { variant, slug } = await params;
  return proposalPostMetadata(variant, slug);
}

export default async function ProposalNotePage({ params }: PageProps) {
  const { variant, slug } = await params;
  if (!isVariant(variant)) notFound();
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const path = variantPath(variant, { slug: post.slug });
  return <ProposalArticle variant={variant} view={presentArticle(post)} path={path} />;
}
