import { notFound } from 'next/navigation';
import ProposalIndex from '@/components/blog-proposal/ProposalIndex';
import { loadIndex, proposalIndexMetadata } from '@/lib/blog-proposal';
import { syncPublishClock } from '@/lib/publish-clock';

export const revalidate = 60;

export function generateMetadata() {
  return proposalIndexMetadata();
}

export default async function BlogIndexPage() {
  await syncPublishClock();
  const view = loadIndex();
  if (!view) notFound();
  return <ProposalIndex view={view} />;
}
