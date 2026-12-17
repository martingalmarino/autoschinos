import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProposalIndex from '@/components/blog-proposal/ProposalIndex';
import { indexRoutes, loadIndex, proposalIndexMetadata } from '@/lib/blog-proposal';

interface PageProps {
  params: Promise<{ variant: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return indexRoutes()
    .filter((route) => !route.category && !route.page)
    .map((route) => ({ variant: route.variant }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { variant } = await params;
  return proposalIndexMetadata(variant);
}

export default async function ProposalVariantPage({ params }: PageProps) {
  const { variant } = await params;
  const view = loadIndex(variant);
  if (!view) notFound();
  return <ProposalIndex view={view} />;
}
