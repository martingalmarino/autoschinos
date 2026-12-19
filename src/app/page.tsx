import React from 'react';
import type { Metadata } from 'next';
import HomeMain from '@/components/HomeMain';
import { syncPublishClock } from '@/lib/publish-clock';
import { homeDescription, HOME_TITLE } from '@/data/editorial/home';
import { absoluteUrl, ogImage, pageTitle } from '@/lib/site';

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
    images: ogImage(),
  },
  twitter: {
    title: pageTitle(HOME_TITLE),
    description: homeDescription(),
  },
};

export default async function HomePage() {
  await syncPublishClock();
  return <HomeMain />;
}
