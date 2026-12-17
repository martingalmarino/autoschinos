import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProposalIndex from '@/components/blog-proposal/ProposalIndex';
import { indexRoutes, loadIndex, proposalIndexMetadata } from '@/lib/blog-proposal';

interface PageProps {
  params: Promise<{ variant: string; page: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return indexRoutes()
    .filter((route) => !route.category && route.page)
    .map((route) => ({ variant: route.variant, page: String(route.page) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { variant, page } = await params;
  return proposalIndexMetadata(variant, undefined, page);
}

export default async function ProposalPageNumber({ params }: PageProps) {
  const { variant, page } = await params;
  const view = loadIndex(variant, undefined, page);
  if (!view || view.page < 2) notFound();
  return <ProposalIndex view={view} />;
}
