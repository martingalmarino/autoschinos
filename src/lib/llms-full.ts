import { getSheet } from '@/data/technical';
import { formatPostDate, getPosts, type BlogPost } from '@/lib/blog';
import { brandEditorial } from '@/data/editorial/brands';
import { getBrandDescription } from '@/lib/brand-info';
import { displayName } from '@/lib/display-name';
import { loadHomeEditorial } from '@/lib/home-destacados';
import { LANDING_PATHS, landingCopy, type LandingPath } from '@/lib/landings';
import {
  brandPath,
  brandSlug,
  getBrands,
  getModelsByBrand,
  isIndexableModel,
  modelPath,
  type CarModel,
} from '@/lib/models';
import { brandPageSeo } from '@/lib/page-seo';
import {
  PATENTAMIENTOS_DESCRIPTION,
  PATENTAMIENTOS_H1,
  PATENTAMIENTOS_PATH,
} from '@/lib/patentamientos';
import { absoluteUrl, CONTACT_EMAIL, EDITOR_NAME, SITE_NAME, SITE_URL } from '@/lib/site';
import {
  publicCopy,
  publicPrices,
  publicProfile,
  publicSections,
  visibleMoney,
  type PublicPrice,
} from '@/lib/technical/editorial';

const BLOCKED_IDS = new Set([
  'foton-v9-2025',
  'mg-4-2025',
  'greatwall-wingle-7-2025',
  'dongfeng-captain-d-2025',
]);

const BANNED_TEXT =
  /foton\s*v9|\bmg\s*4\b|wingle\s*7|captain\s*d|\bjaecoo\b|\/marcas\/deepal|\/marcas\/jaecoo|\/marcas\/foton\/v9|\/marcas\/mg\/mg-4|\/marcas\/great-wall\/wingle-7|\/marcas\/dongfeng\/captain-d/i;

const PLACEHOLDER =
  /\ba confirmar\b|\bsin confirmar\b|\bsin datos\b|\bconsultar precio\b/i;

function link(path: string, label: string, note?: string): string {
  const suffix = note ? `: ${note}` : '';
  return `- [${label}](${absoluteUrl(path)})${suffix}`;
}

function excludedHomeIds(): Set<string> {
  const editorial = loadHomeEditorial();
  return new Set((editorial?.excluidos ?? []).map((item) => item.slug));
}

function mentionsBanned(value: string): boolean {
  return BANNED_TEXT.test(value);
}

function cleanText(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const kept = value
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter((part) => part && !mentionsBanned(part) && !PLACEHOLDER.test(part));
  const text = kept.join(' ').replace(/\s+/g, ' ').trim();
  return text || undefined;
}

function isPromotedModel(model: CarModel, excluded: ReadonlySet<string>): boolean {
  if (!isIndexableModel(model)) return false;
  if (BLOCKED_IDS.has(model.id) || excluded.has(model.id)) return false;
  const path = modelPath(model);
  if (path === '/marcas/deepal' || path.startsWith('/marcas/deepal/')) return false;
  if (/jaecoo/i.test(`${model.brand} ${model.nombre} ${path}`)) return false;
  if (mentionsBanned(`${displayName(model.brand, model.nombre)} ${path}`)) return false;
  return true;
}

function promotedModels(excluded: ReadonlySet<string>): CarModel[] {
  return getBrands().flatMap((brand) =>
    getModelsByBrand(brand.name).filter((model) => isPromotedModel(model, excluded))
  );
}

function brandSummary(brandName: string, modelCount: number): string {
  const slug = brandSlug(brandName);
  const seo = brandPageSeo(slug, brandName);
  const raw =
    cleanText(brandEditorial[slug]?.description) ||
    cleanText(getBrandDescription(slug, brandName)) ||
    seo.description;
  return `${modelCount} ${modelCount === 1 ? 'modelo publicado' : 'modelos publicados'}. ${raw}`;
}

function priceKind(price: PublicPrice): string {
  const blob = `${price.condiciones ?? ''} ${price.fuente ?? ''} ${price.note}`;
  if (/lanzamiento/i.test(blob)) return 'lanzamiento';
  if (/concesionaria/i.test(blob)) return 'concesionaria';
  if (/sugerido/i.test(blob)) return 'sugerido';
  if (price.secundaria || price.listaFechada) return 'lista';
  return 'publicado por la marca';
}

function usdPrices(model: CarModel): PublicPrice[] {
  return publicPrices(getSheet(model.id)).filter((price) => {
    if (price.moneda && price.moneda !== 'USD') return false;
    if (!/^USD\s/.test(price.amount)) return false;
    const line = [price.amount, price.note, price.fuente, price.condiciones].filter(Boolean).join(' ');
    return !PLACEHOLDER.test(line) && !mentionsBanned(line);
  });
}

function priceLine(price: PublicPrice): string {
  const parts = [
    visibleMoney(price.amount),
    price.version,
    priceKind(price),
    price.fuente,
    price.note,
    price.actualizado,
  ].filter((part): part is string => Boolean(part && part.trim()));
  if (price.bonificado && /^USD\s/.test(price.bonificado)) {
    parts.push(`bonificación ${visibleMoney(price.bonificado)}`);
  }
  return parts.join(' · ');
}

function measuresOf(model: CarModel): string | undefined {
  const sheet = getSheet(model.id);
  if (!sheet) return undefined;
  const facts = publicSections(sheet).flatMap((section) => section.hechos);
  const medidas = facts.find((fact) => /^(medidas|medidas exteriores)$/i.test(fact.etiqueta));
  if (medidas?.valor) return medidas.valor;
  const largo = facts.find((fact) => /^largo/i.test(fact.etiqueta));
  const ancho = facts.find((fact) => /^ancho/i.test(fact.etiqueta));
  const alto = facts.find((fact) => /^alto/i.test(fact.etiqueta));
  const parts = [largo?.valor, ancho?.valor, alto?.valor].filter(Boolean);
  return parts.length ? parts.join(' × ') : undefined;
}

function fichaSummary(model: CarModel): string {
  const sheet = getSheet(model.id);
  const profile = publicProfile(model, sheet);
  const parts: string[] = [];
  const categoria = cleanText(profile.categoria);
  const combustible = cleanText(profile.combustible);
  const motor = cleanText(model.especificaciones.motor);
  const transmision = cleanText(profile.transmision);
  if (categoria) parts.push(`Segmento: ${categoria}`);
  const motorizacion = [combustible, motor, transmision].filter(Boolean).join(', ');
  if (motorizacion) parts.push(`Motorización: ${motorizacion}`);
  const prices = usdPrices(model);
  const versions = [...new Set(prices.map((price) => price.version).filter(Boolean))];
  if (versions.length) parts.push(`Versiones: ${versions.join(', ')}`);
  const measures = cleanText(measuresOf(model));
  if (measures) parts.push(`Medidas: ${measures}`);
  const description = cleanText(profile.descripcion ?? publicCopy(model.descripcion));
  if (description) parts.push(description);
  if (prices.length) {
    parts.push(`Precios: ${prices.map(priceLine).join('; ')}`);
  }
  return parts.join('. ').replace(/\.\./g, '.');
}

function landingSummary(path: LandingPath): string {
  const copy = landingCopy(path);
  return cleanText(copy.seo.description) ?? copy.seo.h1;
}

function postSummary(post: BlogPost): string {
  const description = cleanText(post.description) ?? post.title;
  return `${description} Publicado el ${formatPostDate(post.date)}.`;
}

function publishedPosts(): BlogPost[] {
  return getPosts().filter((post) => {
    const blob = `${post.slug} ${post.title} ${post.description}`;
    return !mentionsBanned(blob) && !PLACEHOLDER.test(blob);
  });
}

/** Texto plano extendido para asistentes. Se sirve en /llms-full.txt. */
export function llmsFullTxt(): string {
  const excluded = excludedHomeIds();
  const models = promotedModels(excluded);
  const brands = getBrands()
    .map((brand) => ({
      ...brand,
      models: models.filter((model) => model.brand === brand.name),
    }))
    .filter((brand) => brand.models.length > 0);
  const posts = publishedPosts();

  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> Versión extendida de ${absoluteUrl('/llms.txt')}: marcas con modelos publicados, fichas indexables, landings y notas del blog ya publicadas. ${SITE_NAME} no vende autos ni representa a ninguna marca. Lo opera ${EDITOR_NAME}.`,
    '',
    `Índice breve: ${absoluteUrl('/llms.txt')}. Los precios, cuando aparecen, son los que la ficha ya muestra en US$, con tipo, fuente y fecha.`,
    '',
    '## Marcas',
  ];

  for (const brand of brands) {
    lines.push(link(brandPath(brand.name), brand.name, brandSummary(brand.name, brand.models.length)));
  }

  lines.push('', '## Fichas');
  for (const model of models) {
    const title = displayName(model.brand, model.nombre);
    lines.push(link(modelPath(model), title, fichaSummary(model)));
  }

  lines.push('', '## Landings');
  for (const path of LANDING_PATHS) {
    const copy = landingCopy(path);
    lines.push(link(path, copy.seo.h1, landingSummary(path)));
  }
  lines.push(link(PATENTAMIENTOS_PATH, PATENTAMIENTOS_H1, PATENTAMIENTOS_DESCRIPTION));

  lines.push('', '## Blog');
  for (const post of posts) {
    lines.push(link(`/blog/${post.slug}`, post.title, postSummary(post)));
  }

  lines.push(
    '',
    '## Cómo citar y qué fuentes usa',
    '- Cada nota del blog lista sus fuentes al final. Las fichas técnicas resumen datos publicados por la marca, el importador o la cobertura del sitio.',
    '- Los precios y las especificaciones cambian. Antes de una compra hay que confirmarlos con el fabricante o el importador oficial.',
    `- ${SITE_NAME} no es concesionario, no toma reservas y no intermedia ventas.`,
    `- Contacto editorial: ${CONTACT_EMAIL}`,
    `- Sitio: ${SITE_URL}`,
    ''
  );

  return lines.join('\n');
}
