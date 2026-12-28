import masBaratos from '@/data/editorial/landings/autos-chinos-mas-baratos-argentina.json';
import electricos from '@/data/editorial/landings/autos-chinos-electricos-argentina.json';
import hibridos from '@/data/editorial/landings/autos-chinos-hibridos-argentina.json';
import chicos from '@/data/editorial/landings/autos-chinos-chicos-argentina.json';
import suv from '@/data/editorial/landings/suv-chinos-argentina.json';
import pickups from '@/data/editorial/landings/pick-ups-chinas-argentina.json';
import homeDestacados from '@/data/editorial/home-destacados.json';
import { getSheet } from '@/data/technical';
import { getPostBySlug } from '@/lib/blog';
import { displayName } from '@/lib/display-name';
import { toListingCard, type ListingCard } from '@/lib/listing-card';
import { getAllModels, modelPath, type CarModel } from '@/lib/models';
import {
  displayFactValue,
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
  '/suv-chinos-argentina',
  '/pick-ups-chinas-argentina',
] as const;

export const FOOTER_LANDING_PATHS = [
  '/autos-chinos-mas-baratos-argentina',
  '/autos-chinos-electricos-argentina',
  '/autos-chinos-hibridos-argentina',
  '/autos-chinos-chicos-argentina',
  '/suv-chinos-argentina',
  '/pick-ups-chinas-argentina',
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
  '/suv-chinos-argentina': 'src/data/editorial/landings/suv-chinos-argentina.json',
  '/pick-ups-chinas-argentina':
    'src/data/editorial/landings/pick-ups-chinas-argentina.json',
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
  bloques?: { heading: string; texto: string }[];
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
  traction: string;
  cabin: string;
  payload: string;
  pickupKind: string;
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
  if (path === '/autos-chinos-chicos-argentina') {
    return asCopy(chicos as LandingCopy, path);
  }
  if (path === '/suv-chinos-argentina') {
    return asCopy(suv as LandingCopy, path);
  }
  return asCopy(pickups as LandingCopy, path);
}

export function landingActualizado(path: LandingPath): string {
  return landingCopy(path).actualizado;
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
  if (/concesionaria oficial|precio de concesionaria|argendre/i.test(blob)) return 'Precio de concesionaria';
  if (/sugerido/i.test(blob)) return 'Sugerido';
  if (price.secundaria || price.listaFechada) return 'Lista';
  return 'Publicado por la marca';
}

/** En las tablas sin columna de tipo, el precio de concesionaria lleva la etiqueta en la misma celda. */
export function landingPriceCell(
  row: Pick<LandingRow, 'priceLabel' | 'priceKind'>,
  path: LandingPath
): string {
  if (!row.priceLabel) return '';
  if (path === '/autos-chinos-mas-baratos-argentina') return row.priceLabel;
  if (row.priceKind === 'Precio de concesionaria') return `${row.priceLabel} · ${row.priceKind}`;
  return row.priceLabel;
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
    traction: tractionOf(model, sheet),
    cabin: cabinOf(model),
    payload: payloadOf(sheet),
    pickupKind: pickupKindOf(model),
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

const SUV_BODY = /suv|crossover/i;
const PICKUP_BODY = /pick-?up/i;
const LIGHT_TRUCK = /cami[oó]n|mini truck|utilitario/i;

function isSuv(model: CarModel): boolean {
  return SUV_BODY.test(model.categoria);
}

function isPickup(model: CarModel): boolean {
  if (LIGHT_TRUCK.test(model.categoria)) return false;
  return PICKUP_BODY.test(model.categoria);
}

export function suvRows(): LandingRow[] {
  return eligibleModels().filter(isSuv).map(toRow).sort(byPriceThenName);
}

export function pickupRows(): LandingRow[] {
  return eligibleModels().filter(isPickup).map(toRow).sort(byPriceThenName);
}

function sheetFactValues(sheet: ModelSheet | undefined): { etiqueta: string; valor: string }[] {
  return (sheet?.secciones.flatMap((section) => section.hechos) ?? []).flatMap((fact) => {
    const valor = displayFactValue(fact.valor);
    return valor ? [{ etiqueta: fact.etiqueta, valor }] : [];
  });
}

function tractionOf(model: CarModel, sheet: ModelSheet | undefined): string {
  const facts = sheetFactValues(sheet);
  const named = facts.find((fact) => /^tracci[oó]n$/i.test(fact.etiqueta));
  if (named) return named.valor;
  const blob = facts.map((fact) => `${fact.etiqueta} ${fact.valor}`).join(' ');
  const has42 = /4x2|2wd|2hi/i.test(blob);
  const has44 = /4x4|4wd|4hi/i.test(blob);
  if (has42 && has44) return '4x2 o 4x4';
  if (has44) return '4x4';
  if (has42) return '4x2';
  const spec = displayFactValue(model.especificaciones?.traccion ?? '');
  return spec ?? '';
}

function payloadOf(sheet: ModelSheet | undefined): string {
  const facts = sheetFactValues(sheet);
  const named = facts.find((fact) => /^carga$/i.test(fact.etiqueta) && /\d/.test(fact.valor) && /kg/i.test(fact.valor));
  if (named) return named.valor;
  for (const fact of facts) {
    const match = fact.valor.match(/(\d[\d.]*)\s*kg de carga/i);
    if (match) return `${match[1]} kg`;
  }
  return '';
}

function cabinOf(model: CarModel): string {
  const blob = `${model.categoria} ${model.descripcion}`;
  if (/cabina simple/i.test(blob)) return 'Simple';
  if (/doble cabina|cabina doble/i.test(blob)) return 'Doble';
  return '';
}

function pickupKindOf(model: CarModel): string {
  if (/mediana/i.test(model.categoria)) return 'Mediana';
  if (/cabina/i.test(model.categoria)) return 'Compacta';
  return '';
}

export function isSevenSeatSuv(row: LandingRow): boolean {
  if (/7\s*plazas|7\s*asientos/i.test(row.body)) return true;
  const facts = sheetFactValues(getSheet(row.id));
  return facts.some(
    (fact) => /plaza/i.test(fact.etiqueta) && /(^|\b)7\b/.test(fact.valor)
  );
}

export function isOffRoadSuv(row: LandingRow): boolean {
  return /todoterreno|off-road/i.test(row.body) || /^(Tank 300|BAIC BJ30)$/i.test(row.name);
}

export function isFourByFour(row: LandingRow): boolean {
  return /4x4|4wd|4hi|4lo/i.test(row.traction);
}

function isHybridPickup(row: LandingRow): boolean {
  return /h[ií]brido|phev|dmo|reev|enchufable/i.test(`${row.fuel} ${row.system}`);
}

function isElectricPickup(row: LandingRow): boolean {
  return /el[eé]ctrico/i.test(row.fuel) && !isHybridPickup(row);
}

function joinNames(rows: LandingRow[]): string {
  const names = rows.map((row) => row.name);
  if (names.length === 0) return '';
  if (names.length === 1) return names[0] ?? '';
  return `${names.slice(0, -1).join(', ')} y ${names.at(-1)}`;
}

const MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

export function landingDateLine(copy: LandingCopy): string {
  if (copy.path !== '/suv-chinos-argentina' && copy.path !== '/pick-ups-chinas-argentina') {
    return `Precios actualizados al ${copy.fechaVisible}`;
  }
  const [year, month, day] = copy.actualizado.split('-');
  const monthName = MONTHS[Number(month) - 1] ?? '';
  return `Precios de ${monthName} de ${year} · Actualizado el ${day}/${month}/${year}`;
}

function liveCopy(text: string): string {
  return text.replace(/\[([^\]]+)\]\((\/blog\/[^)]+)\)/g, (full, label: string, href: string) => {
    const slug = href.replace(/^\/blog\//, '').split('#')[0] ?? '';
    return getPostBySlug(slug) ? full : label;
  });
}

function fillTemplate(text: string, values: Record<string, string>): string {
  let next = text;
  for (const [key, value] of Object.entries(values)) {
    next = next.replaceAll(`{${key}}`, value);
  }
  return liveCopy(next);
}

function brandCount(rows: LandingRow[]): number {
  return new Set(rows.map((row) => row.brand)).size;
}

function fillFaq(copy: LandingCopy, view: Omit<LandingView, 'faq' | 'copy' | 'cards'>): LandingFaq[] {
  const values = templateValues(view.rows);
  return copy.faq.map((item) => {
    const filled = {
      pregunta: item.pregunta,
      respuesta: fillTemplate(item.respuesta, values),
    };
    if (/cuáles son/i.test(filled.pregunta) || /qué autos chinos eléctricos se venden/i.test(filled.pregunta)) {
      item = filled;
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
    return filled;
  });
}

function templateValues(rows: LandingRow[]): Record<string, string> {
  const seven = rows.filter(isSevenSeatSuv);
  const offroad = rows.filter(isOffRoadSuv);
  const four = rows.filter(isFourByFour);
  const hibridas = rows.filter(isHybridPickup);
  const electricas = rows.filter(isElectricPickup);
  return {
    n: String(rows.length),
    nMarcas: String(brandCount(rows)),
    modelos: joinNames(rows),
    nSiete: String(seven.length),
    siete: joinNames(seven),
    nTodoTerreno: String(offroad.length),
    todoTerreno: joinNames(offroad),
    n4x4: String(four.length),
    cuatroPorCuatro: joinNames(four),
    hibridas: joinNames(hibridas),
    electricas: joinNames(electricas),
  };
}

function fillIntro(copy: LandingCopy, rows: LandingRow[], hev: LandingRow[], phev: LandingRow[]): string {
  let intro = copy.intro;
  intro = intro.replaceAll('{n}', String(rows.length));
  intro = intro.replaceAll('{nHev}', String(hev.length));
  intro = intro.replaceAll('{nPhev}', String(phev.length));
  intro = intro.replaceAll('{nMarcas}', String(brandCount(rows)));
  intro = fillTemplate(intro, templateValues(rows));
  return liveCopy(intro);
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
  } else if (path === '/autos-chinos-chicos-argentina') rows = chicosRows();
  else if (path === '/suv-chinos-argentina') rows = suvRows();
  else rows = pickupRows();

  const intro = fillIntro(copy, rows, hev, phev);
  const faq = fillFaq(copy, { rows, hev, phev, intro });
  const cards = rows.map((row) => landingCard(path, row));
  const bloques = copy.bloques?.map((bloque) => ({
    heading: bloque.heading,
    texto: fillTemplate(bloque.texto, templateValues(rows)),
  }));
  const metodologia = {
    heading: copy.metodologia.heading,
    texto: fillTemplate(copy.metodologia.texto, templateValues(rows)),
  };
  return {
    copy: { ...copy, bloques, metodologia },
    rows,
    hev,
    phev,
    cards,
    faq,
    intro,
  };
}

export function landingModelTexts(view: LandingView): { name: string; href: string; texto: string }[] {
  return view.rows.map((row) => ({
    name: row.name,
    href: row.href,
    texto: view.copy.textos[row.id] ?? '',
  }));
}

/** Orden de las frases en la ficha: el mismo de las landings publicadas. */
export const FICHA_LANDING_ORDER = [
  '/suv-chinos-argentina',
  '/pick-ups-chinas-argentina',
  '/autos-chinos-electricos-argentina',
  '/autos-chinos-hibridos-argentina',
  '/autos-chinos-chicos-argentina',
  '/autos-chinos-mas-baratos-argentina',
] as const satisfies readonly LandingPath[];

const FICHA_LANDING_ANCHOR: Record<LandingPath, string> = {
  '/suv-chinos-argentina': 'SUV chinos en Argentina',
  '/pick-ups-chinas-argentina': 'pick-ups chinas en Argentina',
  '/autos-chinos-electricos-argentina': 'autos chinos eléctricos en Argentina',
  '/autos-chinos-hibridos-argentina': 'autos chinos híbridos en Argentina',
  '/autos-chinos-chicos-argentina': 'autos chinos chicos en Argentina',
  '/autos-chinos-mas-baratos-argentina': 'autos chinos más baratos en Argentina',
};

/** Fichas que no reciben el bloque de landings, aunque existan. */
const FICHA_LANDING_SKIP_IDS = new Set([
  'foton-v9-2025',
  'mg-4-2025',
  'greatwall-wingle-7-2025',
  'dongfeng-captain-d-2025',
]);

const landingMemberIds = new Map<LandingPath, Set<string>>();

export function landingIncludesModel(path: LandingPath, modelId: string): boolean {
  let ids = landingMemberIds.get(path);
  if (!ids) {
    ids = new Set(landingView(path).rows.map((row) => row.id));
    landingMemberIds.set(path, ids);
  }
  return ids.has(modelId);
}

function skipFichaLandingLinks(model: CarModel): boolean {
  if (model.noindex === true) return true;
  if (FICHA_LANDING_SKIP_IDS.has(model.id)) return true;
  if (/^lifan$/i.test(model.brand) || /jaecoo/i.test(model.brand)) return true;
  const href = modelPath(model);
  return href === '/marcas/deepal' || href.startsWith('/marcas/deepal/');
}

/** Landings indexables cuya tabla incluye al modelo. */
export function landingsForModel(model: CarModel): LandingPath[] {
  if (skipFichaLandingLinks(model)) return [];
  return FICHA_LANDING_ORDER.filter((path) => landingIncludesModel(path, model.id));
}

function joinLandingAnchors(paths: LandingPath[]): string {
  const parts = paths.map((path) => `[${FICHA_LANDING_ANCHOR[path]}](${path})`);
  if (parts.length === 1) return parts[0] ?? '';
  if (parts.length === 2) return `${parts[0]} y en la de ${parts[1]}`;
  return `${parts.slice(0, -1).join(', en la de ')} y en la de ${parts.at(-1)}`;
}

/** Frase de la ficha, con enlaces markdown a las landings del modelo. */
export function fichaLandingSentence(model: CarModel): string | null {
  const paths = landingsForModel(model);
  if (paths.length === 0) return null;
  return `También figura en la comparativa de ${joinLandingAnchors(paths)}.`;
}

export function plainFaqAnswer(answer: string): string {
  return answer.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
}
