import { notFound } from 'next/navigation';
import ProposalIndex from '@/components/blog-proposal/ProposalIndex';
import { getAllPosts } from '@/lib/blog';
import { indexRoutes, loadIndex, proposalIndexMetadata } from '@/lib/blog-proposal';
import { syncPublishClock } from '@/lib/publish-clock';

interface PageProps {
  params: Promise<{ category: string }>;
}

export const dynamicParams = false;

/** 0 posts → 404; 1–2 → noindex,follow; 3+ → indexable. El conteo depende de publishAt. */
export const revalidate = 3600;

export function generateStaticParams() {
  return indexRoutes(getAllPosts())
    .filter((route) => route.category && !route.page)
    .map((route) => ({ category: route.category as string }));
}

export async function generateMetadata({ params }: PageProps) {
  const { category } = await params;
  return proposalIndexMetadata(category);
}

export default async function BlogCategoryPage({ params }: PageProps) {
  await syncPublishClock();
  const { category } = await params;
  const view = loadIndex(category);
  if (!view) notFound();
  return <ProposalIndex view={view} />;
}
