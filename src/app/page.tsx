import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import Hero from '@/components/Hero';
import SearchBlock from '@/components/SearchBlock';
import FeaturedCatalog from '@/components/FeaturedCatalog';
import BrandPills from '@/components/BrandPills';
import FAQ from '@/components/FAQ';
import BlogTeaser from '@/components/BlogTeaser';
import { getPosts, homeTeaserPosts } from '@/lib/blog';
import { syncPublishClock } from '@/lib/publish-clock';
import CalculatorTeaser from '@/components/CalculatorTeaser';
import { publicFuel } from '@/lib/technical/editorial';
import { toListingCards, toSearchChoice } from '@/lib/listing-card';
import { loadHomeEditorial, orderHomeFeatured, selectHomeSlides } from '@/lib/home-destacados';
import { publishedModels } from '@/lib/models';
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
  const models = publishedModels();
  const editorial = loadHomeEditorial();
  const slides = selectHomeSlides(models, editorial);

  return (
    <SiteShell>
      {slides.length > 0 ? <Hero slides={toListingCards(slides)} /> : null}
      <SearchBlock choices={models.map((model) => ({ ...toSearchChoice(model), fuel: publicFuel(model) }))} />
      <FeaturedCatalog models={orderHomeFeatured(models, editorial)} />
      <CalculatorTeaser />
      <BlogTeaser posts={homeTeaserPosts(getPosts())} />
      <BrandPills />
      <FAQ modelCount={models.length} />
    </SiteShell>
  );
}
