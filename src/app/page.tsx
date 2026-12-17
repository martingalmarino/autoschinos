import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import Hero from '@/components/Hero';
import SearchBlock from '@/components/SearchBlock';
import FeaturedCatalog from '@/components/FeaturedCatalog';
import BrandPills from '@/components/BrandPills';
import FAQ from '@/components/FAQ';
import BlogTeaser from '@/components/BlogTeaser';
import { getPosts } from '@/lib/blog';
import { syncPublishClock } from '@/lib/publish-clock';
import CalculatorTeaser from '@/components/CalculatorTeaser';
import { toSearchChoices } from '@/lib/listing-card';
import { getAllModels, getTotalBrandCount, getTotalModelCount, indexableModels } from '@/lib/models';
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
  const models = indexableModels(getAllModels());

  return (
    <SiteShell>
      <Hero />
      <SearchBlock choices={toSearchChoices(models)} />
      <FeaturedCatalog models={models} />
      <CalculatorTeaser />
      <BlogTeaser posts={getPosts()} />
      <BrandPills />
      <FAQ brandCount={getTotalBrandCount()} modelCount={getTotalModelCount()} />
    </SiteShell>
  );
}
