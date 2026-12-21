import { notFound } from 'next/navigation';
import ProposalIndex from '@/components/blog-proposal/ProposalIndex';
import { getAllPosts } from '@/lib/blog';
import { indexRoutes, loadIndex, proposalIndexMetadata } from '@/lib/blog-proposal';
import { syncPublishClock } from '@/lib/publish-clock';

interface PageProps {
  params: Promise<{ page: string }>;
}

export const dynamicParams = false;

/** El índice paginado lista solo notas cuyo publishAt ya pasó. */
export const revalidate = 3600;

export function generateStaticParams() {
  return indexRoutes(getAllPosts())
    .filter((route) => !route.category && route.page)
    .map((route) => ({ page: String(route.page) }));
}

export async function generateMetadata({ params }: PageProps) {
  const { page } = await params;
  return proposalIndexMetadata(undefined, page);
}

export default async function BlogIndexPaged({ params }: PageProps) {
  await syncPublishClock();
  const { page } = await params;
  const view = loadIndex(undefined, page);
  if (!view) notFound();
  return <ProposalIndex view={view} />;
}
