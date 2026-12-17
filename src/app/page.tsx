import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import Hero from '@/components/Hero';
import SearchBlock from '@/components/SearchBlock';
import FeaturedCatalog from '@/components/FeaturedCatalog';
import BrandPills from '@/components/BrandPills';
import FAQ from '@/components/FAQ';
import BlogTeaser from '@/components/BlogTeaser';
import { getPosts } from '@/lib/blog';
import CalculatorTeaser from '@/components/CalculatorTeaser';
import { toSearchChoices } from '@/lib/listing-card';
import { getAllModels, getTotalBrandCount, getTotalModelCount } from '@/lib/models';
import { HOME_DESCRIPTION, HOME_TITLE } from '@/data/editorial/home';
import { absoluteUrl, pageTitle } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: pageTitle(HOME_TITLE),
  },
  description: HOME_DESCRIPTION,
  alternates: { canonical: absoluteUrl('/') },
  openGraph: {
    title: pageTitle(HOME_TITLE),
    description: HOME_DESCRIPTION,
    url: absoluteUrl('/'),
    images: [{ url: absoluteUrl('/images/hero-bg.jpg') }],
  },
};

export default function HomePage() {
  const models = getAllModels();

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
