import type { MetadataRoute } from 'next';
import {
  brandSlug,
  getAllModels,
  getBrandNames,
  modelSlug,
} from '@/lib/models';
import { getPosts } from '@/lib/blog';
import { paginatedBlogPaths } from '@/lib/blog-proposal';
import { categoryGroups, categoryIsIndexable, categoryPath } from '@/lib/blog-seo';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/catalogo`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/marcas`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE_URL}/calculadora-ahorro`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/acerca-de`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/contacto`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/terminos-condiciones`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/politica-privacidad`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/politica-cookies`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/aviso-legal`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
  ];

  const postRoutes: MetadataRoute.Sitemap = getPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.updated ?? post.date}T00:00:00-03:00`),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const pageRoutes: MetadataRoute.Sitemap = paginatedBlogPaths().map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.5,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categoryGroups()
    .filter((group) => categoryIsIndexable(group.count))
    .map((group) => ({
      url: `${SITE_URL}${categoryPath(group.slug)}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));

  const brandRoutes: MetadataRoute.Sitemap = getBrandNames().map((brand) => ({
    url: `${SITE_URL}/marcas/${brandSlug(brand)}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const modelRoutes: MetadataRoute.Sitemap = getAllModels().map((model) => ({
    url: `${SITE_URL}/marcas/${brandSlug(model.brand)}/${modelSlug(model.nombre)}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...pageRoutes, ...postRoutes, ...categoryRoutes, ...brandRoutes, ...modelRoutes];
}
