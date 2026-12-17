import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProposalIndex from '@/components/blog-proposal/ProposalIndex';
import { indexRoutes, loadIndex, proposalIndexMetadata } from '@/lib/blog-proposal';

interface PageProps {
  params: Promise<{ variant: string; category: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return indexRoutes()
    .filter((route) => route.category && !route.page)
    .map((route) => ({ variant: route.variant, category: route.category as string }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { variant, category } = await params;
  return proposalIndexMetadata(variant, category);
}

export default async function ProposalCategoryPage({ params }: PageProps) {
  const { variant, category } = await params;
  const view = loadIndex(variant, category);
  if (!view) notFound();
  return <ProposalIndex view={view} />;
}
