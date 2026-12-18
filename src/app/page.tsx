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
import { publicFuel } from '@/lib/technical/editorial';
import { toListingCards, toSearchChoice } from '@/lib/listing-card';
import { publishedModels } from '@/lib/models';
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
  const models = publishedModels();

  const highlights = ['chery-tiggo-4-pro-2025', 'byd-dolphin-mini-2025', 'mg-3-2025', 'haval-jolion-pro-hev-2025', 'jetour-x50-2025', 'kaiyi-x3-pro-2026'];
  const slides = highlights.flatMap((id) => models.filter((model) => model.id === id));

  return (
    <SiteShell>
      <Hero slides={toListingCards(slides)} />
      <SearchBlock choices={models.map((model) => ({ ...toSearchChoice(model), fuel: publicFuel(model) }))} />
      <FeaturedCatalog models={models} />
      <CalculatorTeaser />
      <BlogTeaser posts={getPosts()} />
      <BrandPills />
      <FAQ modelCount={models.length} />
    </SiteShell>
  );
}
