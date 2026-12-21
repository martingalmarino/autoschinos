import { notFound } from 'next/navigation';
import ProposalIndex from '@/components/blog-proposal/ProposalIndex';
import { getAllPosts } from '@/lib/blog';
import { loadTagIndex, proposalTagMetadata, tagRoutes } from '@/lib/blog-proposal';
import { syncPublishClock } from '@/lib/publish-clock';

interface PageProps {
  params: Promise<{ tag: string }>;
}

export const dynamicParams = false;

/** 0 posts → 404; 1–2 → noindex,follow; 3+ → indexable. El conteo depende de publishAt. */
export const revalidate = 3600;

export function generateStaticParams() {
  return tagRoutes(getAllPosts()).filter((route) => !route.page).map((route) => ({ tag: route.tag }));
}

export async function generateMetadata({ params }: PageProps) {
  const { tag } = await params;
  return proposalTagMetadata(tag);
}

export default async function BlogTagPage({ params }: PageProps) {
  await syncPublishClock();
  const { tag } = await params;
  const view = loadTagIndex(tag);
  if (!view) notFound();
  return <ProposalIndex view={view} />;
}
