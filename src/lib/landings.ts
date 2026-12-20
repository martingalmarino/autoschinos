import masBaratos from '@/data/editorial/landings/autos-chinos-mas-baratos-argentina.json';
import electricos from '@/data/editorial/landings/autos-chinos-electricos-argentina.json';
import hibridos from '@/data/editorial/landings/autos-chinos-hibridos-argentina.json';
import chicos from '@/data/editorial/landings/autos-chinos-chicos-argentina.json';
import homeDestacados from '@/data/editorial/home-destacados.json';
import { getSheet } from '@/data/technical';
import { displayName } from '@/lib/display-name';
import { toListingCard, type ListingCard } from '@/lib/listing-card';
import { getAllModels, modelPath, type CarModel } from '@/lib/models';
import {
  publicPrices,
  publicTransmission,
  visibleMoney,
  type PublicPrice,
} from '@/lib/technical/editorial';
import type { ModelSheet } from '@/lib/technical/types';

export const LANDING_PATHS = [
  '/autos-chinos-mas-baratos-argentina',
  '/autos-chinos-electricos-argentina',
  '/autos-chinos-hibridos-argentina',
  '/autos-chinos-chicos-argentina',
] as const;

export type LandingPath = (typeof LANDING_PATHS)[number];

export const LANDING_JSON_FILES: Record<LandingPath, string> = {
  '/autos-chinos-mas-baratos-argentina':
    'src/data/editorial/landings/autos-chinos-mas-baratos-argentina.json',
  '/autos-chinos-electricos-argentina':
    'src/data/editorial/landings/autos-chinos-electricos-argentina.json',
  '/autos-chinos-hibridos-argentina':
    'src/data/editorial/landings/autos-chinos-hibridos-argentina.json',
  '/autos-chinos-chicos-argentina':
    'src/data/editorial/landings/autos-chinos-chicos-argentina.json',
};

const EXCLUDED_IDS = new Set(
  (homeDestacados.excluidos ?? []).map((item: { slug: string }) => item.slug)
);

const UTILITY =
  /van|furg|utilitario|cami[oó]n|truck|pick-?up|minib[uú]s|\bbus\b|carga/i;

const CHICOS_MAX_MM = 4350;
const BARATOS_TOP = 10;

/** Deepal S05: la ficha oficial dice PHEV; la fila de la landing va sin precio. */
const HIDE_PRICE_IDS = new Set(['deepal-s05-2026']);

export interface LandingFaq {
  pregunta: string;
  respuesta: string;
}

export interface LandingSource {
  title: string;
  url?: string;
}

export interface LandingLink {
  texto: string;
  url: string;
}

export interface LandingCopy {
  slug: string;
  path: LandingPath;
  anioVigente: number;
  actualizado: string;
  seo: { title: string; h1: string; description: string };
  fechaVisible: string;
  intro: string;
  metodologia: { heading: string; texto: string };
  faq: LandingFaq[];
  fuentes: LandingSource[];
  otrasLandings: LandingLink[];
  textos: Record<string, string>;
  secciones?: { id: string; heading: string }[];
}

export interface LandingRow {
  model: CarModel;
  id: string;
  name: string;
  href: string;
  brand: string;
  version: string;
  priceLabel: string;
  priceAmount: number | null;
  priceKind: string;
  priceNote: string;
  priceDetail: string;
  fuel: string;
  system: string;
  body: string;
  lengthMm: number | null;
  measures: string;
  autonomy: string;
  battery: string;
  hidePrice: boolean;
}

export interface LandingView {
  copy: LandingCopy;
  rows: LandingRow[];
  hev: LandingRow[];
  phev: LandingRow[];
  cards: ListingCard[];
  faq: LandingFaq[];
  intro: string;
}

function asCopy(raw: LandingCopy, path: LandingPath): LandingCopy {
  return { ...raw, path };
}

export function landingCopy(path: LandingPath): LandingCopy {
  if (path === '/autos-chinos-mas-baratos-argentina') {
    return asCopy(masBaratos as LandingCopy, path);
  }
  if (path === '/autos-chinos-electricos-argentina') {
    return asCopy(electricos as LandingCopy, path);
  }
  if (path === '/autos-chinos-hibridos-argentina') {
    return asCopy(hibridos as LandingCopy, path);
  }
  return asCopy(chicos as LandingCopy, path);
}

export function landingActualizado(path: LandingPath): string {
  return landingCopy(path).actualizado;
}

/** lastmod del sitemap: el día `actualizado` del JSON, al mediodía de Córdoba. */
export function landingLastmodIso(path: LandingPath): string {
  return `${landingActualizado(path)}T12:00:00-03:00`;
}

function isEligible(model: CarModel): boolean {
  if (model.noindex === true) return false;
  if (EXCLUDED_IDS.has(model.id)) return false;
  const cobertura = model.fichaCobertura;
  if (cobertura === 'historica' || cobertura === 'retiro' || cobertura === 'pendiente') {
    return false;
  }
  return true;
}

function isPassenger(model: CarModel): boolean {
  return !UTILITY.test(`${model.categoria} ${model.nombre}`);
}

function listedAmount(amount: string): number | null {
  const match = amount.match(/(?:USD|ARS)\s+([\d.]+)/);
  if (!match) return null;
  const value = Number(match[1].replace(/\./g, ''));
  return Number.isFinite(value) ? value : null;
}

function formatPrice(price: PublicPrice): string {
  const visible = visibleMoney(price.amount);
  if (visible.startsWith('US$')) return visible;
  const ars = price.amount.match(/^ARS\s+([\d.]+)$/);
  if (ars) return `$ ${ars[1]}`;
  return visible.replace(/\bARS\b/g, '$');
}

function priceKind(price: PublicPrice): string {
  const blob = `${price.condiciones ?? ''} ${price.fuente ?? ''} ${price.note}`;
  if (/concesionaria oficial/i.test(blob)) return 'Concesionaria oficial';
  if (/sugerido/i.test(blob)) return 'Sugerido';
  if (price.secundaria || price.listaFechada) return 'Lista';
  return 'Publicado por la marca';
}

function shortSource(fuente: string): string {
  if (/lista pública chery argentina n°16/i.test(fuente)) return 'Lista Chery N°16';
  if (/autocosmos/i.test(fuente)) return 'Autocosmos';
  if (/byd argendre/i.test(fuente)) return 'BYD ArgenDreams';
  if (/dongfeng/i.test(fuente)) return 'Dongfeng Argentina';
  return fuente.split('—')[0]?.trim() || fuente;
}

function formatValidUntil(value: string): string {
  const [year, month, day] = value.split('-');
  return `válido hasta el ${day}/${month}/${year}`;
}

function priceNote(price: PublicPrice): string {
  const source = price.fuente ? shortSource(price.fuente) : '';
  if (price.validoHasta) return [source, formatValidUntil(price.validoHasta)].filter(Boolean).join(' · ');
  return source;
}

function priceDetail(price: PublicPrice): string {
  const parts = [price.fuente, price.note].filter((part): part is string => Boolean(part));
  const consulted = `${price.note} ${price.condiciones ?? ''}`.match(
    /Consultado el \d{1,2} de [a-záéíóúñ]+ de \d{4}/i
  )?.[0];
  if (consulted && !parts.some((part) => part.includes(consulted))) parts.push(consulted);
  if (price.validoHasta) parts.push(formatValidUntil(price.validoHasta));
  return parts.join('. ');
}

function quotesFor(model: CarModel): PublicPrice[] {
  return publicPrices(getSheet(model.id));
}

function pickQuote(model: CarModel, quotes: PublicPrice[]): PublicPrice | undefined {
  if (model.id === 'chery-tiggo-7-pro-2026') {
    const phev = quotes.filter((quote) => /phev/i.test(quote.version));
    if (phev.length) return cheapestQuote(phev);
  }
  if (model.id === 'baic-x55-ii-2025') {
    const hev = quotes.filter((quote) => /hev/i.test(quote.version));
    if (hev.length) return cheapestQuote(hev);
  }
  return cheapestQuote(quotes);
}

function cheapestQuote(quotes: PublicPrice[]): PublicPrice | undefined {
  const priced = quotes
    .map((quote) => ({ quote, amount: listedAmount(quote.amount) }))
    .filter((item): item is { quote: PublicPrice; amount: number } => item.amount != null);
  if (!priced.length) return undefined;
  priced.sort((a, b) => a.amount - b.amount);
  return priced[0]?.quote;
}

function sheetFacts(sheet: ModelSheet | undefined) {
  return sheet?.secciones.flatMap((section) => section.hechos) ?? [];
}

function parseMeasures(sheet: ModelSheet | undefined): {
  lengthMm: number | null;
  measures: string;
} {
  const facts = sheetFacts(sheet);
  const medidas = facts.find((fact) => /^(medidas|medidas exteriores)$/i.test(fact.etiqueta));
  if (medidas) {
    const nums = [...medidas.valor.matchAll(/(\d{1,2}[.\s]?\d{3}|\d{4,5})/g)].map((match) =>
      Number(match[1].replace(/[.\s]/g, ''))
    );
    if (nums[0]) {
      const lengthMm = nums[0] < 100 ? Math.round(nums[0] * 1000) : nums[0];
      const width = nums[1];
      const height = nums[2];
      const measures =
        width && height
          ? `${lengthMm.toLocaleString('es-AR')} × ${width.toLocaleString('es-AR')} × ${height.toLocaleString('es-AR')}`
          : `${lengthMm.toLocaleString('es-AR')} mm`;
      return { lengthMm, measures };
    }
  }
  const largo = facts.find((fact) => /^largo/i.test(fact.etiqueta));
  if (largo) {
    const match = largo.valor.match(/(\d{1,2}[.\s]?\d{3}|\d{4,5})/);
    if (match) {
      const raw = Number(match[1].replace(/[.\s]/g, ''));
      const lengthMm = raw < 100 ? Math.round(raw * 1000) : raw;
      return { lengthMm, measures: `${lengthMm.toLocaleString('es-AR')} mm` };
    }
  }
  return { lengthMm: null, measures: '' };
}

function batteryOf(sheet: ModelSheet | undefined, version: string): string {
  const facts = sheetFacts(sheet);
  const versionKey = version.toLowerCase();
  const versionFact = facts.find(
    (fact) =>
      fact.etiqueta.toLowerCase() === versionKey.split(' ').at(-1) && /kwh/i.test(fact.valor)
  );
  if (versionFact) {
    const match = versionFact.valor.match(/([\d.,]+\s*kWh)/i);
    if (match) return match[1];
  }
  const named = facts.find(
    (fact) => /bater|capacidad|qu[ií]mica/i.test(fact.etiqueta) && /kwh/i.test(fact.valor)
  );
  if (named) {
    const match = named.valor.match(/([\d.,]+\s*kWh)/i);
    if (match) return match[1];
  }
  const any = facts.find((fact) => /kwh/i.test(fact.valor) && !/garant/i.test(fact.etiqueta));
  const match = any?.valor.match(/([\d.,]+\s*kWh)/i);
  return match?.[1] ?? '';
}

function autonomyOf(sheet: ModelSheet | undefined, version: string): string {
  const facts = sheetFacts(sheet);
  const versionKey = version.toLowerCase();
  const versionFact = facts.find(
    (fact) =>
      fact.etiqueta.toLowerCase() === versionKey.split(' ').at(-1) && /\bkm\b/i.test(fact.valor)
  );
  if (versionFact) return formatAutonomy(versionFact.valor);
  const named = facts.find((fact) => /autonom/i.test(fact.etiqueta));
  if (named) return formatAutonomy(named.valor);
  const any = facts.find((fact) => /\d+\s*km\b/i.test(fact.valor) && /nedc|wltp|wltc|cltc|lev/i.test(fact.valor));
  return formatAutonomy(any?.valor ?? '');
}

/** Autonomía de la landing: kilómetros y norma entre paréntesis, sin la batería. */
function formatAutonomy(raw: string): string {
  const withoutBattery = raw.replace(/[\d.,]+\s*kWh\s+y\s+/i, '');
  return withoutBattery.replace(
    /(\d[\d.]*)\s*km(\s+combinados)?\s+(NEDC|WLTP|WLTC|CLTC|LEV)/gi,
    (_match, km: string, combinados: string | undefined, cycle: string) =>
      `${km} km${combinados ?? ''} (${cycle.toUpperCase()})`
  );
}

function landingFuel(path: LandingPath, row: LandingRow): string {
  if (path === '/autos-chinos-hibridos-argentina') return row.system;
  return row.fuel;
}

function landingCard(path: LandingPath, row: LandingRow): ListingCard {
  const card = toListingCard(row.model);
  const fuel = landingFuel(path, row);
  const transmission = publicTransmission(row.model);
  const detalle = [fuel, transmission].filter(Boolean).join(' · ');
  return {
    ...card,
    ...(detalle ? { detalle } : {}),
  };
}

function systemLabel(model: CarModel): string {
  const fuel = model.combustible;
  if (/reev/i.test(fuel)) return 'REEV';
  if (/dm-p/i.test(fuel)) return 'DM-p';
  if (/dm-i/i.test(fuel)) return 'DM-i';
  if (/dmo/i.test(fuel)) return 'DMO';
  if (/mhev\s*\/\s*phev/i.test(fuel)) return 'PHEV';
  if (/phev|enchufable|nafta \+ el[eé]ctrico/i.test(fuel)) return 'PHEV';
  if (/\bhev\b/i.test(fuel)) return 'HEV';
  if (model.id === 'baic-x55-ii-2025') return 'HEV';
  return fuel;
}

function isBev(model: CarModel): boolean {
  return /^(100%\s*)?el[eé]ctrico$/i.test(model.combustible.trim());
}

function isHev(model: CarModel): boolean {
  if (model.id === 'baic-x55-ii-2025') return true;
  if (/mhev|mild hybrid/i.test(model.combustible)) return false;
  return /\bhev\b/i.test(model.combustible);
}

function isPhev(model: CarModel): boolean {
  if (/mhev|mild hybrid/i.test(model.combustible) && !/phev/i.test(model.combustible)) {
    return false;
  }
  if (model.id === 'chery-tiggo-7-pro-2026') return true;
  return /phev|dm-i|dm-p|dmo|reev|enchufable|nafta \+ el[eé]ctrico/i.test(model.combustible);
}

function toRow(model: CarModel): LandingRow {
  const sheet = getSheet(model.id);
  const quotes = quotesFor(model);
  const quote = pickQuote(model, quotes);
  const hidePrice = HIDE_PRICE_IDS.has(model.id);
  const amount = !hidePrice && quote ? listedAmount(quote.amount) : null;
  const version = quote?.version ?? '';
  const { lengthMm, measures } = parseMeasures(sheet);
  return {
    model,
    id: model.id,
    name: displayName(model.brand, model.nombre),
    href: modelPath(model),
    brand: model.brand,
    version,
    priceLabel: amount != null && quote ? formatPrice(quote) : '',
    priceAmount: amount,
    priceKind: amount != null && quote ? priceKind(quote) : '',
    priceNote: amount != null && quote ? priceNote(quote) : '',
    priceDetail: amount != null && quote ? priceDetail(quote) : '',
    fuel: model.combustible,
    system: systemLabel(model),
    body: model.categoria,
    lengthMm,
    measures,
    autonomy: autonomyOf(sheet, version),
    battery: batteryOf(sheet, version),
    hidePrice,
  };
}

function byPriceThenName(a: LandingRow, b: LandingRow): number {
  const aPrice = a.priceAmount;
  const bPrice = b.priceAmount;
  if (aPrice == null && bPrice == null) {
    return a.name.localeCompare(b.name, 'es');
  }
  if (aPrice == null) return 1;
  if (bPrice == null) return -1;
  if (aPrice !== bPrice) return aPrice - bPrice;
  return a.name.localeCompare(b.name, 'es');
}

function byLengthThenName(a: LandingRow, b: LandingRow): number {
  const aLen = a.lengthMm ?? Number.POSITIVE_INFINITY;
  const bLen = b.lengthMm ?? Number.POSITIVE_INFINITY;
  if (aLen !== bLen) return aLen - bLen;
  return a.name.localeCompare(b.name, 'es');
}

function eligibleModels(): CarModel[] {
  return getAllModels().filter(isEligible);
}

export function baratosRows(): LandingRow[] {
  const ranked = eligibleModels()
    .filter(isPassenger)
    .map(toRow)
    .filter((row) => row.priceAmount != null)
    .sort(byPriceThenName);
  if (ranked.length <= BARATOS_TOP) return ranked;
  const cutoff = ranked[BARATOS_TOP - 1]?.priceAmount;
  return ranked.filter((row, index) => index < BARATOS_TOP || row.priceAmount === cutoff);
}

export function electricosRows(): LandingRow[] {
  return eligibleModels().filter(isBev).map(toRow).sort(byPriceThenName);
}

export function hibridosHevRows(): LandingRow[] {
  return eligibleModels().filter(isHev).map(toRow).sort(byPriceThenName);
}

export function hibridosPhevRows(): LandingRow[] {
  return eligibleModels().filter(isPhev).map(toRow).sort(byPriceThenName);
}

export function chicosRows(): LandingRow[] {
  return eligibleModels()
    .filter(isPassenger)
    .map(toRow)
    .filter((row) => row.lengthMm != null && row.lengthMm <= CHICOS_MAX_MM)
    .sort(byLengthThenName);
}

function joinNames(rows: LandingRow[]): string {
  const names = rows.map((row) => row.name);
  if (names.length === 0) return '';
  if (names.length === 1) return names[0] ?? '';
  return `${names.slice(0, -1).join(', ')} y ${names.at(-1)}`;
}

function fillFaq(copy: LandingCopy, view: Omit<LandingView, 'faq' | 'copy' | 'cards'>): LandingFaq[] {
  return copy.faq.map((item) => {
    if (/cuáles son/i.test(item.pregunta) || /qué autos chinos eléctricos se venden/i.test(item.pregunta)) {
      if (copy.path === '/autos-chinos-mas-baratos-argentina') {
        return {
          pregunta: item.pregunta,
          respuesta: `Son ${view.rows.length} autos de pasajeros: ${joinNames(view.rows)}. El orden completo, con la versión de entrada de cada modelo, figura en el ranking.`,
        };
      }
      if (copy.path === '/autos-chinos-electricos-argentina') {
        return {
          pregunta: item.pregunta,
          respuesta: `La lista reúne ${view.rows.length} modelos 100 % eléctricos: ${joinNames(view.rows)}.`,
        };
      }
      if (copy.path === '/autos-chinos-hibridos-argentina') {
        return {
          pregunta: item.pregunta,
          respuesta: `La sección de enchufables reúne ${view.phev.length} modelos: ${joinNames(view.phev)}.`,
        };
      }
      if (copy.path === '/autos-chinos-chicos-argentina') {
        return {
          pregunta: item.pregunta,
          respuesta: `Son ${view.rows.length} autos de pasajeros de hasta 4.350 mm: ${joinNames(view.rows)}.`,
        };
      }
    }
    return item;
  });
}

function fillIntro(copy: LandingCopy, rows: LandingRow[], hev: LandingRow[], phev: LandingRow[]): string {
  let intro = copy.intro;
  intro = intro.replaceAll('{n}', String(rows.length));
  intro = intro.replaceAll('{nHev}', String(hev.length));
  intro = intro.replaceAll('{nPhev}', String(phev.length));
  return intro;
}

export function landingView(path: LandingPath): LandingView {
  const copy = landingCopy(path);
  let rows: LandingRow[] = [];
  let hev: LandingRow[] = [];
  let phev: LandingRow[] = [];
  if (path === '/autos-chinos-mas-baratos-argentina') rows = baratosRows();
  else if (path === '/autos-chinos-electricos-argentina') rows = electricosRows();
  else if (path === '/autos-chinos-hibridos-argentina') {
    hev = hibridosHevRows();
    phev = hibridosPhevRows();
    rows = [...hev, ...phev];
  } else rows = chicosRows();

  const intro = fillIntro(copy, rows, hev, phev);
  const faq = fillFaq(copy, { rows, hev, phev, intro });
  const cards = rows.map((row) => landingCard(path, row));
  return { copy, rows, hev, phev, cards, faq, intro };
}

export function landingModelTexts(view: LandingView): { name: string; href: string; texto: string }[] {
  return view.rows.map((row) => ({
    name: row.name,
    href: row.href,
    texto: view.copy.textos[row.id] ?? '',
  }));
}

export function plainFaqAnswer(answer: string): string {
  return answer.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
}
