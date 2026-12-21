import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import Hero from '@/components/Hero';
import SearchBlock from '@/components/SearchBlock';
import FeaturedCatalog from '@/components/FeaturedCatalog';
import BrandPills from '@/components/BrandPills';
import FAQ from '@/components/FAQ';
import BlogTeaser from '@/components/BlogTeaser';
import { getPosts, homeTeaserPosts } from '@/lib/blog';
import CalculatorTeaser from '@/components/CalculatorTeaser';
import { publicFuel } from '@/lib/technical/editorial';
import { toListingCards, toSearchChoice } from '@/lib/listing-card';
import { loadHomeEditorial, orderHomeFeatured, selectHomeSlides } from '@/lib/home-destacados';
import { publishedModels } from '@/lib/models';
import { homeDescription, HOME_TITLE } from '@/data/editorial/home';
import { absoluteUrl, ogImage, pageTitle } from '@/lib/site';

/** Teaser del blog, enlace a la lista de precios y footer: dependen de publishAt. */
export const revalidate = 3600;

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

export default function HomePage() {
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
