import type { MetadataRoute } from 'next';
import contentLastmod from '@/data/content-lastmod.json';
import { editorialDateTime, getPosts, postModifiedDate } from '@/lib/blog';
import {
  brandSlug,
  getAllModels,
  getPublishedBrandNames,
  modelSlug,
} from '@/lib/models';
import { SITE_URL } from '@/lib/site';

const dates = contentLastmod.routes as Record<string, string>;

function contentDate(pathname: string): Date {
  const value = dates[pathname];
  if (!value) {
    throw new Error(`sitemap: falta lastmod de contenido para ${pathname}`);
  }
  return new Date(value);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: contentDate('/'), changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/catalogo`, lastModified: contentDate('/catalogo'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/marcas`, lastModified: contentDate('/marcas'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: contentDate('/blog'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE_URL}/calculadora-ahorro`, lastModified: contentDate('/calculadora-ahorro'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/acerca-de`, lastModified: contentDate('/acerca-de'), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/contacto`, lastModified: contentDate('/contacto'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/terminos-condiciones`, lastModified: contentDate('/terminos-condiciones'), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/politica-privacidad`, lastModified: contentDate('/politica-privacidad'), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/politica-cookies`, lastModified: contentDate('/politica-cookies'), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/aviso-legal`, lastModified: contentDate('/aviso-legal'), changeFrequency: 'monthly', priority: 0.3 },
  ];

  const postRoutes: MetadataRoute.Sitemap = getPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(editorialDateTime(postModifiedDate(post))),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const brandRoutes: MetadataRoute.Sitemap = getPublishedBrandNames().map((brand) => {
    const pathname = `/marcas/${brandSlug(brand)}`;
    return {
      url: `${SITE_URL}${pathname}`,
      lastModified: contentDate(pathname),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    };
  });

  const modelRoutes: MetadataRoute.Sitemap = getAllModels().map((model) => {
    const pathname = `/marcas/${brandSlug(model.brand)}/${modelSlug(model.nombre)}`;
    return {
      url: `${SITE_URL}${pathname}`,
      lastModified: contentDate(pathname),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    };
  });

  return [...staticRoutes, ...postRoutes, ...brandRoutes, ...modelRoutes];
}
