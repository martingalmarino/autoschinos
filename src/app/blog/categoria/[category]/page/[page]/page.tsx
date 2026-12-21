import { notFound } from 'next/navigation';
import ProposalIndex from '@/components/blog-proposal/ProposalIndex';
import { getAllPosts } from '@/lib/blog';
import { indexRoutes, loadIndex, proposalIndexMetadata } from '@/lib/blog-proposal';
import { syncPublishClock } from '@/lib/publish-clock';

interface PageProps {
  params: Promise<{ category: string; page: string }>;
}

export const dynamicParams = false;

/** La paginación de categoría depende del conteo de notas ya publicadas. */
export const revalidate = 3600;

export function generateStaticParams() {
  return indexRoutes(getAllPosts())
    .filter((route) => route.category && route.page)
    .map((route) => ({ category: route.category as string, page: String(route.page) }));
}

export async function generateMetadata({ params }: PageProps) {
  const { category, page } = await params;
  return proposalIndexMetadata(category, page);
}

export default async function BlogCategoryPaged({ params }: PageProps) {
  await syncPublishClock();
  const { category, page } = await params;
  const view = loadIndex(category, page);
  if (!view) notFound();
  return <ProposalIndex view={view} />;
}
