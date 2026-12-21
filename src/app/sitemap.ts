import type { MetadataRoute } from 'next';
import { getPosts } from '@/lib/blog';
import { categoryGroups, categoryIsIndexable, categoryPath, tagGroups, tagIsIndexable, tagPath } from '@/lib/blog-seo';
import {
  brandCommitStamp,
  brandStamp,
  fichaCommitStamp,
  fichaStamp,
  homePageStamp,
  lastmodNotAfter,
  latestPostPublishStamp,
  latestPostStamp,
  postPublishStamp,
  postStamp,
  staticPageStamp,
} from '@/lib/content-dates';
import { brandPath, getAllModels, getPublishedBrandNames, modelPath } from '@/lib/models';
import { LANDING_PATHS } from '@/lib/landings';
import { SITE_URL } from '@/lib/site';

/** Se arma en cada request: una nota programada entra al mapa a su hora, sin otro deploy. */
export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const posts = getPosts();
  const blogDate = lastmodNotAfter(latestPostStamp(posts).at, latestPostPublishStamp(posts).at, now);

  const pageLastmod = (pathname: string) => {
    const at = staticPageStamp(pathname).at;
    return lastmodNotAfter(at, at, now);
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: lastmodNotAfter(homePageStamp().at, homePageStamp().at, now), changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/catalogo`, lastModified: pageLastmod('/catalogo'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/marcas`, lastModified: pageLastmod('/marcas'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: blogDate, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE_URL}/calculadora-ahorro`, lastModified: pageLastmod('/calculadora-ahorro'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/calculadora-tiempo-carga-auto-electrico`, lastModified: pageLastmod('/calculadora-tiempo-carga-auto-electrico'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/patentamientos-autos-chinos`, lastModified: pageLastmod('/patentamientos-autos-chinos'), changeFrequency: 'monthly', priority: 0.85 },
    ...LANDING_PATHS.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: pageLastmod(path),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    { url: `${SITE_URL}/acerca-de`, lastModified: pageLastmod('/acerca-de'), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/contacto`, lastModified: pageLastmod('/contacto'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/terminos-condiciones`, lastModified: pageLastmod('/terminos-condiciones'), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/politica-privacidad`, lastModified: pageLastmod('/politica-privacidad'), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/politica-cookies`, lastModified: pageLastmod('/politica-cookies'), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/aviso-legal`, lastModified: pageLastmod('/aviso-legal'), changeFrequency: 'monthly', priority: 0.3 },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: lastmodNotAfter(postStamp(post).at, postPublishStamp(post).at, now),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categoryGroups(posts)
    .filter((group) => categoryIsIndexable(group.count))
    .map((group) => ({
      url: `${SITE_URL}${categoryPath(group.slug)}`,
      lastModified: lastmodNotAfter(
        latestPostStamp(group.posts).at,
        latestPostPublishStamp(group.posts).at,
        now
      ),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));

  const tagRoutes: MetadataRoute.Sitemap = tagGroups(posts)
    .filter((group) => tagIsIndexable(group.count))
    .map((group) => ({
      url: `${SITE_URL}${tagPath(group.slug)}`,
      lastModified: lastmodNotAfter(
        latestPostStamp(group.posts).at,
        latestPostPublishStamp(group.posts).at,
        now
      ),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));

  const brandRoutes: MetadataRoute.Sitemap = getPublishedBrandNames().map((brand) => ({
    url: `${SITE_URL}${brandPath(brand)}`,
    lastModified: lastmodNotAfter(brandStamp(brand, now).at, brandCommitStamp(brand).at, now),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const modelRoutes: MetadataRoute.Sitemap = getAllModels()
    .filter((model) => model.noindex !== true)
    .map((model) => ({
      url: `${SITE_URL}${modelPath(model)}`,
      lastModified: lastmodNotAfter(fichaStamp(model, now).at, fichaCommitStamp(model).at, now),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

  return [...staticRoutes, ...postRoutes, ...categoryRoutes, ...tagRoutes, ...brandRoutes, ...modelRoutes];
}
