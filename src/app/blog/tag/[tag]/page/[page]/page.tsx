import { notFound } from 'next/navigation';
import ProposalIndex from '@/components/blog-proposal/ProposalIndex';
import { getAllPosts } from '@/lib/blog';
import { loadTagIndex, proposalTagMetadata, tagRoutes } from '@/lib/blog-proposal';
import { syncPublishClock } from '@/lib/publish-clock';

interface PageProps {
  params: Promise<{ tag: string; page: string }>;
}

export const dynamicParams = false;

/** La paginación de tag depende del conteo de notas ya publicadas. */
export const revalidate = 3600;

export function generateStaticParams() {
  return tagRoutes(getAllPosts())
    .filter((route) => route.page)
    .map((route) => ({ tag: route.tag, page: String(route.page) }));
}

export async function generateMetadata({ params }: PageProps) {
  const { tag, page } = await params;
  return proposalTagMetadata(tag, page);
}

export default async function BlogTagPaged({ params }: PageProps) {
  await syncPublishClock();
  const { tag, page } = await params;
  const view = loadTagIndex(tag, page);
  if (!view) notFound();
  return <ProposalIndex view={view} />;
}
