import React from 'react';
import type { Metadata } from 'next';
import HomeMain from '@/components/HomeMain';
import { syncPublishClock } from '@/lib/publish-clock';
import { homeDescription, HOME_TITLE } from '@/data/editorial/home';
import { absoluteUrl, pageTitle } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: pageTitle(HOME_TITLE),
  },
  description: homeDescription(),
  alternates: { canonical: absoluteUrl('/') },
  openGraph: {
    title: pageTitle(HOME_TITLE),
    description: homeDescription(),
    url: absoluteUrl('/'),
    images: [{ url: absoluteUrl('/images/hero-bg.jpg') }],
  },
};

export default async function HomePage() {
  await syncPublishClock();
  return <HomeMain />;
}
