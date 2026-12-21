import type { MetadataRoute } from 'next';
import { getPosts } from '@/lib/blog';
import { paginatedBlogPaths } from '@/lib/blog-proposal';
import { categoryGroups, categoryIsIndexable, categoryPath, tagGroups, tagIsIndexable, tagPath } from '@/lib/blog-seo';
import {
  brandStamp,
  fichaStamp,
  homePageStamp,
  latestPostStamp,
  postStamp,
  staticPageStamp,
} from '@/lib/content-dates';
import { brandPath, getAllModels, getPublishedBrandNames, modelPath } from '@/lib/models';
import { LANDING_PATHS, landingLastmodIso } from '@/lib/landings';
import { SITE_URL } from '@/lib/site';

/** Se arma en cada request: una nota programada entra al mapa a su hora, sin otro deploy. */
export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const blogDate = latestPostStamp(posts).at;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: homePageStamp().at, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/catalogo`, lastModified: staticPageStamp('/catalogo').at, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/marcas`, lastModified: staticPageStamp('/marcas').at, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: blogDate, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE_URL}/calculadora-ahorro`, lastModified: staticPageStamp('/calculadora-ahorro').at, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/calculadora-tiempo-carga-auto-electrico`, lastModified: staticPageStamp('/calculadora-tiempo-carga-auto-electrico').at, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/patentamientos-autos-chinos`, lastModified: staticPageStamp('/patentamientos-autos-chinos').at, changeFrequency: 'monthly', priority: 0.85 },
    ...LANDING_PATHS.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: landingLastmodIso(path),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    { url: `${SITE_URL}/acerca-de`, lastModified: staticPageStamp('/acerca-de').at, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/contacto`, lastModified: staticPageStamp('/contacto').at, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/terminos-condiciones`, lastModified: staticPageStamp('/terminos-condiciones').at, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/politica-privacidad`, lastModified: staticPageStamp('/politica-privacidad').at, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/politica-cookies`, lastModified: staticPageStamp('/politica-cookies').at, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/aviso-legal`, lastModified: staticPageStamp('/aviso-legal').at, changeFrequency: 'monthly', priority: 0.3 },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: postStamp(post).at,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const pageRoutes: MetadataRoute.Sitemap = paginatedBlogPaths().map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: blogDate,
    changeFrequency: 'weekly' as const,
    priority: 0.5,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categoryGroups(posts)
    .filter((group) => categoryIsIndexable(group.count))
    .map((group) => ({
      url: `${SITE_URL}${categoryPath(group.slug)}`,
      lastModified: latestPostStamp(group.posts).at,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));

  const tagRoutes: MetadataRoute.Sitemap = tagGroups(posts)
    .filter((group) => tagIsIndexable(group.count))
    .map((group) => ({
      url: `${SITE_URL}${tagPath(group.slug)}`,
      lastModified: latestPostStamp(group.posts).at,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));

  const brandRoutes: MetadataRoute.Sitemap = getPublishedBrandNames().map((brand) => ({
    url: `${SITE_URL}${brandPath(brand)}`,
    lastModified: brandStamp(brand).at,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const modelRoutes: MetadataRoute.Sitemap = getAllModels()
    .filter((model) => model.noindex !== true)
    .map((model) => ({
      url: `${SITE_URL}${modelPath(model)}`,
      lastModified: fichaStamp(model).at,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

  return [...staticRoutes, ...pageRoutes, ...postRoutes, ...categoryRoutes, ...tagRoutes, ...brandRoutes, ...modelRoutes];
}
