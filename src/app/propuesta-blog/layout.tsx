import React from 'react';
import type { Metadata } from 'next';
import { Source_Serif_4 } from 'next/font/google';
import { PROPOSAL_ROBOTS } from '@/lib/blog-proposal';

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-source-serif',
});

export const metadata: Metadata = {
  robots: PROPOSAL_ROBOTS,
};

export default function ProposalLayout({ children }: { children: React.ReactNode }) {
  return <div className={sourceSerif.variable}>{children}</div>;
}
