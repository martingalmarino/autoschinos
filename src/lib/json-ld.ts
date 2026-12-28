import { getSheet } from '@/data/technical';
import { AUTHOR_ORG, postModifiedDateTime, postPublishedDateTime, type BlogPost } from '@/lib/blog';
import { displayName } from '@/lib/display-name';
import { absoluteUrl, CONTACT_EMAIL, SITE_NAME, SITE_URL } from '@/lib/site';
import type { CarModel } from '@/lib/models';
import { publicProfile } from '@/lib/technical/editorial';
import type { ModelSheet, PriceQuote, Source } from '@/lib/technical/types';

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

const PRODUCT_SNIPPET_TYPES = new Set([
  'Product',
  'Vehicle',
  'Car',
  'BusOrCoach',
  'Motorcycle',
  'MotorizedBicycle',
  'IndividualProduct',
  'ProductCollection',
  'ProductGroup',
  'ProductModel',
  'SomeProducts',
]);

export const OFFER_IN_STOCK = 'https://schema.org/InStock';
export const OFFER_PRE_ORDER = 'https://schema.org/PreOrder';

const PRESALE = /\bpre-?venta\b/i;

function schemaTextBits(model: CarModel, sheet: ModelSheet | undefined): string[] {
  const profile = publicProfile(model, sheet);
  return [
    model.nombre,
    model.descripcion,
    profile.descripcion,
    sheet?.public.descripcion,
    sheet?.public.aviso,
    sheet?.public.avisoCorto,
    sheet?.public.precio,
    ...(sheet?.precios.flatMap((quote) => [quote.version, quote.vigencia, quote.nota, quote.exclusiones]) ?? []),
    ...(sheet?.fuentes.flatMap((source) => [source.titulo, source.edicion, source.nota]) ?? []),
  ].filter((value): value is string => Boolean(value));
}

/** Preventa solo si la ficha o el catálogo lo dicen. El precio oficial vigente es venta. */
export function offerAvailability(
  model: CarModel,
  sheet: ModelSheet | undefined
): typeof OFFER_IN_STOCK | typeof OFFER_PRE_ORDER {
  return schemaTextBits(model, sheet).some((text) => PRESALE.test(text)) ? OFFER_PRE_ORDER : OFFER_IN_STOCK;
}

function vehicleFacts(model: CarModel, path: string) {
  const sheet = getSheet(model.id);
  const profile = publicProfile(model, sheet);
  const data: Record<string, unknown> = {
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
  return { sheet, data };
}

const NON_MODEL_PAGE =
  /\/(?:legal|legales|news-list|centro-de-descargas|novedad)(?:\/|$)/i;

function parsedHttpUrl(value: string): URL | undefined {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return undefined;
    return url;
  } catch {
    return undefined;
  }
}

function isOfficialModelPage(source: Source): boolean {
  if (source.tipo !== 'primaria' || !source.url) return false;
  const url = parsedHttpUrl(source.url);
  if (!url) return false;
  const path = url.pathname.toLowerCase();
  if (path.endsWith('.pdf') || path.endsWith('.js') || path.endsWith('.css')) return false;
  if (path === '/' || path === '') return false;
  if (NON_MODEL_PAGE.test(path)) return false;
  if (/^(índice|indice|centro|legales|comunicado|novedad)\b/i.test(source.titulo)) return false;
  return true;
}

/** URL de la página oficial del modelo, solo si la ficha ya la trae. Un PDF no alcanza. */
export function officialModelPageUrl(sheet: ModelSheet | undefined): string | undefined {
  if (!sheet) return undefined;
  const candidates = sheet.fuentes.filter(isOfficialModelPage);
  const named = candidates.find((source) => /^página\b/i.test(source.titulo));
  if (named?.url) return named.url;
  const pathed = candidates.find((source) => {
    const url = source.url ? parsedHttpUrl(source.url) : undefined;
    return Boolean(url && /\/(?:modelos|vehiculos|car|modelo)\b/i.test(url.pathname));
  });
  if (pathed?.url) return pathed.url;
  if (candidates.length === 1) return candidates[0]?.url;
  return undefined;
}

function thingAbout(data: Record<string, unknown>, sheet: ModelSheet | undefined): Record<string, unknown> {
  const about: Record<string, unknown> = {
    '@type': 'Thing',
    name: data.name,
  };
  if (typeof data.image === 'string') about.image = data.image;
  if (typeof data.url === 'string') about.url = data.url;
  if (typeof data.description === 'string') about.description = data.description;
  const sameAs = officialModelPageUrl(sheet);
  if (sameAs) about.sameAs = sameAs;
  return about;
}

/**
 * Ficha con Offer: Vehicle, subtipo de Product.
 * Sin precio oficial fechado no hay Offer (regla del PR #91) y Google exige
 * offers, review o aggregateRating en un product snippet. En ese caso la
 * entidad pasa a WebPage, que no entra en esa evaluación, y el modelo queda
 * en `about` como Thing. Thing no admite brand ni model.
 */
export function vehicleJsonLd(model: CarModel, path: string): Record<string, unknown> {
  const { sheet, data } = vehicleFacts(model, path);
  const offers = officialVehicleOffers(model, sheet, path);
  if (offers.length === 0) {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: data.name,
      url: data.url,
      inLanguage: 'es-AR',
      ...(typeof data.description === 'string' ? { description: data.description } : {}),
      ...(typeof data.image === 'string' ? { image: data.image } : {}),
      about: thingAbout(data, sheet),
    };
  }

  const vehicle: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Vehicle',
    ...data,
  };
  if (offers.length === 1) vehicle.offers = offers[0];
  else vehicle.offers = offers;
  return vehicle;
}

export function isProductSnippetType(type: unknown): boolean {
  if (typeof type === 'string') return PRODUCT_SNIPPET_TYPES.has(type);
  if (Array.isArray(type)) return type.some((item) => isProductSnippetType(item));
  return false;
}

interface VehicleOffer {
  '@type': 'Offer';
  name: string;
  price: string;
  priceCurrency: 'USD' | 'ARS';
  url: string;
  availability: typeof OFFER_IN_STOCK | typeof OFFER_PRE_ORDER;
  seller: {
    '@type': 'Organization';
    name: string;
  };
  priceValidUntil?: string;
  validFrom?: string;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const DMY_DATE = /\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/;
const UNTIL_DATE = /\bhasta(?:\s+el)?\s+\d{1,2}\/\d{1,2}\/\d{4}/gi;
const COMPANY_SELLER =
  /\b([A-ZÁÉÍÓÚÑ][\wÁÉÍÓÚÑáéíóúñ.&'-]*(?:\s+[A-ZÁÉÍÓÚÑ][\wÁÉÍÓÚÑáéíóúñ.&'-]*){0,4}\s+S\.A\.U?\.?)/;

function dmyToIso(day: string, month: string, year: string): string | undefined {
  const dd = Number(day);
  const mm = Number(month);
  if (!Number.isInteger(dd) || !Number.isInteger(mm) || mm < 1 || mm > 12 || dd < 1 || dd > 31) {
    return undefined;
  }
  return `${year}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
}

function isoFromDmy(value: string): string | undefined {
  const match = value.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  return match ? dmyToIso(match[1], match[2], match[3]) : undefined;
}

/** Primera fecha de calendario que no sea un vencimiento «hasta el …». */
function updateDateIn(text: string): string | undefined {
  const cleaned = text.replace(UNTIL_DATE, ' ');
  const match = cleaned.match(DMY_DATE);
  return match ? dmyToIso(match[1], match[2], match[3]) : undefined;
}

function offerDates(quote: PriceQuote, source: Source): { validFrom?: string; priceValidUntil?: string } | undefined {
  const priceValidUntil = ISO_DATE.test(quote.validoHasta ?? '') ? quote.validoHasta : undefined;
  const validFrom =
    isoFromDmy(quote.fechaLista) ||
    updateDateIn(source.edicion) ||
    updateDateIn(quote.vigencia) ||
    (!priceValidUntil && ISO_DATE.test(source.consulta) ? source.consulta : undefined);
  if (!validFrom && !priceValidUntil) return undefined;
  return {
    ...(validFrom ? { validFrom } : {}),
    ...(priceValidUntil ? { priceValidUntil } : {}),
  };
}

function officialSeller(brand: string, source: Source, quote: PriceQuote): string {
  const text = [source.nota, quote.vigencia, quote.exclusiones].filter(Boolean).join(' ');
  const company = text.match(COMPANY_SELLER)?.[1]?.trim();
  return company || brand;
}

function isOfficialPublicQuote(quote: PriceQuote, source: Source | undefined): source is Source {
  if (quote.lista == null) return false;
  if (quote.estado !== 'lista-fechada' && quote.estado !== 'observado-sin-vencimiento') return false;
  if (!source || source.tipo !== 'primaria') return false;
  return true;
}

function offerFromQuote(
  quote: PriceQuote,
  amount: number,
  name: string,
  source: Source,
  brand: string,
  url: string,
  availability: VehicleOffer['availability']
): VehicleOffer | undefined {
  if (!Number.isInteger(amount) || amount <= 0) return undefined;
  const dates = offerDates(quote, source);
  if (!dates) return undefined;
  return {
    '@type': 'Offer',
    name,
    price: String(amount),
    priceCurrency: quote.moneda,
    url,
    availability,
    seller: {
      '@type': 'Organization',
      name: officialSeller(brand, source, quote),
    },
    ...dates,
  };
}

/** Offer solo con precio oficial de fuente primaria, con fecha real de lista, vigencia o consulta. */
export function officialVehicleOffers(
  model: CarModel,
  sheet: ModelSheet | undefined,
  path: string
): VehicleOffer[] {
  if (!sheet) return [];
  const url = absoluteUrl(path);
  const availability = offerAvailability(model, sheet);
  return sheet.precios.flatMap((quote) => {
    const source = sheet.fuentes.find((item) => item.id === quote.fuenteId);
    if (!isOfficialPublicQuote(quote, source) || quote.lista == null) return [];
    const listed = offerFromQuote(quote, quote.lista, quote.version, source, model.brand, url, availability);
    const discounted =
      quote.bonificado != null
        ? offerFromQuote(
            quote,
            quote.bonificado,
            `${quote.version} con bonificación`,
            source,
            model.brand,
            url,
            availability
          )
        : undefined;
    return [listed, discounted].filter((offer): offer is VehicleOffer => Boolean(offer));
  });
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
