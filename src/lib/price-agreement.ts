import type { BlogPost, BlogTableBlock } from '@/lib/blog';
import type { CarModel } from '@/lib/catalog';
import { displayName } from '@/lib/display-name';
import { publicPrices } from '@/lib/technical/editorial';
import { getSheet } from '@/data/technical';

export interface ListedPrice {
  model: string;
  version: string;
  amount: number;
  bonificado?: number;
}

export interface PriceMismatch {
  ficha: string;
  version: string;
  fichaAmount: number;
  postModel: string;
  postVersion: string;
  postAmount: number;
  campo: 'lista' | 'bonificado';
}

function fold(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function parseAmount(cell: string): number | undefined {
  const text = cell.trim().replace(/^(?:US\$|\$)\s+/, '');
  if (!text || text === '—' || text === '-' || /\ba\b/i.test(text)) return undefined;
  const match = text.match(/^(\d{1,3}(?:\.\d{3})+|\d+)$/);
  if (!match) return undefined;
  return Number(match[1].replace(/\./g, ''));
}

function amountFromLabel(amount: string): number | undefined {
  const match = amount.match(/(?:USD|ARS)\s+([\d.]+)/);
  if (!match) return undefined;
  return Number(match[1].replace(/\./g, ''));
}

export function listedPrices(post: BlogPost): ListedPrice[] {
  const rows: ListedPrice[] = [];
  for (const section of post.sections) {
    for (const block of section.blocks) {
      if (block.type !== 'table') continue;
      rows.push(...rowsOf(block));
    }
  }
  return rows;
}

function rowsOf(block: BlogTableBlock): ListedPrice[] {
  const headers = block.headers.map(fold);
  const modelIndex = headers.findIndex((header) => header === 'modelo');
  const versionIndex = headers.findIndex((header) => header === 'version');
  const priceIndex = headers.findIndex(
    (header) => header.includes('precio') && !header.includes('bonif') && !header.includes('tipo')
  );
  const bonusIndex = headers.findIndex((header) => header.includes('bonif'));
  if (modelIndex < 0 || priceIndex < 0) return [];
  return block.rows.flatMap((row) => {
    const amount = parseAmount(row[priceIndex] ?? '');
    if (amount == null) return [];
    const bonus = bonusIndex >= 0 ? parseAmount(row[bonusIndex] ?? '') : undefined;
    return [
      {
        model: row[modelIndex] ?? '',
        version: versionIndex >= 0 ? (row[versionIndex] ?? '') : '',
        amount,
        bonificado: bonus,
      },
    ];
  });
}

function exactModel(model: CarModel, rowModel: string): boolean {
  const row = fold(rowModel);
  return row === fold(displayName(model.brand, model.nombre)) || row === fold(model.nombre);
}

function prefixModel(model: CarModel, rowModel: string): boolean {
  const row = fold(rowModel);
  const name = fold(model.nombre);
  const full = fold(displayName(model.brand, model.nombre));
  const rowName = row.startsWith(`${fold(model.brand)} `) ? row.slice(fold(model.brand).length).trim() : row;
  return full.startsWith(`${row} `) || name.startsWith(`${rowName} `);
}

function rowMatches(model: CarModel, rowModel: string, catalog: CarModel[]): boolean {
  if (exactModel(model, rowModel)) return true;
  if (catalog.some((item) => exactModel(item, rowModel))) return false;
  const prefixed = catalog.filter((item) => prefixModel(item, rowModel));
  if (prefixed.length > 0) return prefixed.length === 1 && prefixed[0]?.id === model.id;
  const row = fold(rowModel);
  const extended = catalog.filter((item) => {
    const name = fold(item.nombre);
    if (!name || !row.startsWith(`${name} `)) return false;
    const blocked = catalog.some((other) => {
      const otherName = fold(other.nombre);
      return other.id !== item.id && otherName.startsWith(`${name} `);
    });
    return !blocked;
  });
  return extended.length === 1 && extended[0]?.id === model.id;
}

function tokens(value: string): string[] {
  return fold(value).split(' ').filter((token) => token.length > 2);
}

/** Con varias filas, la versión de la fila tiene que estar entera en la de la ficha. */
function versionScore(priceVersion: string, row: ListedPrice): number {
  const priceTokens = new Set(tokens(priceVersion));
  const versionTokens = tokens(row.version);
  if (!versionTokens.length) return 0;
  const hits = versionTokens.filter((token) => priceTokens.has(token)).length;
  if (hits === 0) return 0;
  return (hits === versionTokens.length ? 100 : 0) + hits;
}

export function pickListedRow(priceVersion: string, candidates: ListedPrice[]): ListedPrice | undefined {
  if (candidates.length === 1) return candidates[0];
  const scored = candidates
    .map((row) => ({ row, score: versionScore(priceVersion, row) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);
  if (!scored.length) return undefined;
  if (scored.length > 1 && scored[0].score === scored[1].score) return undefined;
  return scored[0].row;
}

export function compareVersions(
  modelId: string,
  prices: { version: string; amount: string; bonificado?: string }[],
  candidates: ListedPrice[]
): PriceMismatch[] {
  const mismatches: PriceMismatch[] = [];
  for (const price of prices) {
    const amount = amountFromLabel(price.amount);
    if (amount == null) continue;
    const row = pickListedRow(price.version, candidates);
    if (!row) continue;
    if (row.amount !== amount) {
      mismatches.push({
        ficha: modelId,
        version: price.version,
        fichaAmount: amount,
        postModel: row.model,
        postVersion: row.version,
        postAmount: row.amount,
        campo: 'lista',
      });
    }
    const bonus = price.bonificado ? amountFromLabel(price.bonificado) : undefined;
    if (bonus != null && row.bonificado != null && bonus !== row.bonificado) {
      mismatches.push({
        ficha: modelId,
        version: price.version,
        fichaAmount: bonus,
        postModel: row.model,
        postVersion: row.version,
        postAmount: row.bonificado,
        campo: 'bonificado',
      });
    }
  }
  return mismatches;
}

/**
 * La lista de lanzamiento de la X55 II HEV (US$ 34.500) manda sobre
 * el catálogo de Autocosmos (US$ 36.900). No se publica como nota.
 */
function launchListWins(item: PriceMismatch): boolean {
  if (item.campo !== 'lista' || item.ficha !== 'baic-x55-ii-2025' || fold(item.version) !== 'hev') {
    return false;
  }
  if (item.fichaAmount !== 34500 || item.postAmount !== 36900) return false;
  const sheet = getSheet(item.ficha);
  const quote = sheet?.precios.find((price) => fold(price.version) === 'hev' && price.lista === 34500);
  const source = sheet?.fuentes.find((fuente) => fuente.id === quote?.fuenteId);
  return source?.tipo === 'prensa' || source?.tipo === 'primaria';
}

export function priceMismatches(catalog: CarModel[], post: BlogPost | undefined): PriceMismatch[] {
  if (!post) return [];
  const rows = listedPrices(post);
  const mismatches: PriceMismatch[] = [];

  for (const model of catalog) {
    const prices = publicPrices(getSheet(model.id));
    const candidates = rows.filter((row) => rowMatches(model, row.model, catalog));
    if (!prices.length || !candidates.length) continue;
    mismatches.push(
      ...compareVersions(model.id, prices, candidates).filter((item) => !launchListWins(item))
    );
  }

  return mismatches;
}
