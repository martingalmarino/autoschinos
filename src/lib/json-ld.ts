import { getSheet } from '@/data/technical';
import { DEFAULT_AUTHOR, AUTHOR_PATH, type BlogPost } from '@/lib/blog';
import { absoluteUrl, SITE_NAME, SITE_URL, CONTACT_EMAIL } from '@/lib/site';
import type { CarModel } from '@/lib/models';
import { publicProfile } from '@/lib/technical/editorial';

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    logo: absoluteUrl('/icon-192.svg'),
    description:
      'Portal de información sobre autos chinos en Argentina: marcas, modelos y fichas técnicas.',
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/catalogo?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Fecha de publicación en hora de Argentina, sin horario de verano. */
export function schemaDate(date: string): string {
  return `${date}T00:00:00-03:00`;
}

export function blogPostingJsonLd(post: BlogPost, path = `/blog/${post.slug}`) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: {
      '@type': 'ImageObject',
      url: absoluteUrl(post.image.src),
      width: post.image.width,
      height: post.image.height,
      caption: post.image.credit,
    },
    datePublished: schemaDate(post.date),
    dateModified: schemaDate(post.updated ?? post.date),
    articleSection: post.category,
    inLanguage: 'es-AR',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(path),
    },
    author: {
      '@type': 'Person',
      name: post.author || DEFAULT_AUTHOR,
      url: absoluteUrl(AUTHOR_PATH),
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/icon-192.svg'),
        width: 192,
        height: 192,
      },
    },
  };
}

/** Año-modelo estructurado. La etiqueta `model.año` no alcanza. */
export function accreditedVehicleModelDate(model: CarModel): string | undefined {
  const year = getSheet(model.id)?.anioModelo?.trim();
  return year || undefined;
}

export function vehicleJsonLd(model: CarModel, path: string) {
  const profile = publicProfile(model, getSheet(model.id));
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Vehicle',
    name: `${model.brand} ${model.nombre}`,
    brand: {
      '@type': 'Brand',
      name: model.brand,
    },
    model: model.nombre,
    image: absoluteUrl(model.imagen),
    url: absoluteUrl(path),
  };

  if (profile.descripcion) data.description = profile.descripcion;
  if (profile.categoria) data.bodyType = profile.categoria;
  const modelYear = accreditedVehicleModelDate(model);
  if (modelYear) data.vehicleModelDate = modelYear;
  if (profile.combustible) data.fuelType = profile.combustible;
  if (profile.transmision) data.vehicleTransmission = profile.transmision;

  return data;
}

export function faqJsonLd(
  items: { question: string; answer: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
