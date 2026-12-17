import { notFound } from 'next/navigation';
import ProposalIndex from '@/components/blog-proposal/ProposalIndex';
import { loadIndex, proposalIndexMetadata } from '@/lib/blog-proposal';

export function generateMetadata() {
  return proposalIndexMetadata();
}

export default function BlogIndexPage() {
  const view = loadIndex();
  if (!view) notFound();
  return <ProposalIndex view={view} />;
}
