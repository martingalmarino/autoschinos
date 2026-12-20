import { getSheet } from '@/data/technical';
import { AUTHOR_ORG, postModifiedDateTime, postPublishedDateTime, type BlogPost } from '@/lib/blog';
import { displayName } from '@/lib/display-name';
import { absoluteUrl, CONTACT_EMAIL, SITE_NAME, SITE_URL } from '@/lib/site';
import type { CarModel } from '@/lib/models';
import { publicProfile } from '@/lib/technical/editorial';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/icon-192.svg'),
      width: 192,
      height: 192,
    },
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
  items: { name: string; path?: string }[],
  id?: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    ...(id ? { '@id': id } : {}),
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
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
    datePublished: postPublishedDateTime(post),
    dateModified: postModifiedDateTime(post),
    articleSection: post.category,
    inLanguage: 'es-AR',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(path),
    },
    author: {
      '@type': 'Organization',
      name: AUTHOR_ORG,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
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
    name: displayName(model.brand, model.nombre),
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

  const offers = profile.precios.flatMap((price) => {
    const listed = offerFromAmount(price.amount, price.version, price.validoHasta);
    const discounted = price.bonificado
      ? offerFromAmount(price.bonificado, `${price.version} con bonificación`, price.validoHasta)
      : undefined;
    return [listed, discounted].filter((offer): offer is VehicleOffer => Boolean(offer));
  });
  if (offers.length === 1) data.offers = offers[0];
  else if (offers.length > 1) data.offers = offers;

  return data;
}

interface VehicleOffer {
  '@type': 'Offer';
  name: string;
  price: string;
  priceCurrency: string;
  priceValidUntil?: string;
}

function offerFromAmount(amount: string, name: string, validUntil?: string): VehicleOffer | undefined {
  const match = amount.match(/^(USD|ARS)\s+([\d.]+)$/);
  if (!match) return undefined;
  const price = match[2].replace(/\./g, '');
  if (!/^\d+$/.test(price)) return undefined;
  return {
    '@type': 'Offer',
    name,
    price,
    priceCurrency: match[1],
    ...(validUntil ? { priceValidUntil: validUntil } : {}),
  };
}


export function itemListJsonLd(
  name: string,
  items: { name: string; path: string }[],
  extra?: { id?: string; itemListOrder?: string }
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    ...(extra?.id ? { '@id': extra.id } : {}),
    name,
    ...(extra?.itemListOrder
      ? { itemListOrder: extra.itemListOrder, numberOfItems: items.length }
      : {}),
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function collectionPageJsonLd(input: {
  path: string;
  name: string;
  description: string;
  datePublished: string;
  dateModified: string;
}) {
  const url = absoluteUrl(input.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: 'es-AR',
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
    },
    datePublished: schemaDate(input.datePublished),
    dateModified: schemaDate(input.dateModified),
    breadcrumb: { '@id': `${url}#breadcrumb` },
    mainEntity: { '@id': `${url}#itemlist` },
  };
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
