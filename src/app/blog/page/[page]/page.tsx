import { notFound } from 'next/navigation';
import ProposalIndex from '@/components/blog-proposal/ProposalIndex';
import { indexRoutes, loadIndex, proposalIndexMetadata } from '@/lib/blog-proposal';

interface PageProps {
  params: Promise<{ page: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return indexRoutes()
    .filter((route) => !route.category && route.page)
    .map((route) => ({ page: String(route.page) }));
}

export async function generateMetadata({ params }: PageProps) {
  const { page } = await params;
  return proposalIndexMetadata(undefined, page);
}

export default async function BlogIndexPaged({ params }: PageProps) {
  const { page } = await params;
  const view = loadIndex(undefined, page);
  if (!view) notFound();
  return <ProposalIndex view={view} />;
}
