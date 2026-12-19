import React from 'react';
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

export default function HomeMain() {
  const models = publishedModels();
  const editorial = loadHomeEditorial();
  const slides = selectHomeSlides(models, editorial);

  return (
    <SiteShell>
      <Hero slides={toListingCards(slides)} />
      <SearchBlock choices={models.map((model) => ({ ...toSearchChoice(model), fuel: publicFuel(model) }))} />
      <FeaturedCatalog models={orderHomeFeatured(models, editorial)} />
      <CalculatorTeaser />
      <BlogTeaser posts={homeTeaserPosts(getPosts())} />
      <BrandPills />
      <FAQ modelCount={models.length} />
    </SiteShell>
  );
}
