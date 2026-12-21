import { SITE_URL } from '@/lib/site';

export interface SitemapUrlEntry {
  url: string;
  lastModified: string | null;
}

const INDEXNOW_BATCH_LIMIT = 10_000;

/** Solo el deploy de producción avisa a IndexNow. Preview, development y local no. */
export function shouldNotifyIndexNowOnDeploy(
  env: string | undefined = process.env.VERCEL_ENV
): boolean {
  return env === 'production';
}

export function sitemapEntriesFromBuild(
  items: { url: string; lastModified?: string | Date | null }[]
): SitemapUrlEntry[] {
  return items.map((item) => ({
    url: item.url,
    lastModified: stampIso(item.lastModified),
  }));
}

export function parseSitemapXml(xml: string): SitemapUrlEntry[] {
  const entries: SitemapUrlEntry[] = [];
  const blocks = xml.match(/<url\b[\s\S]*?<\/url>/gi) ?? [];
  for (const block of blocks) {
    const loc = decodeXml(tagText(block, 'loc'));
    if (!loc) continue;
    const lastmod = decodeXml(tagText(block, 'lastmod'));
    entries.push({
      url: loc,
      lastModified: lastmod || null,
    });
  }
  return entries;
}

/**
 * URLs nuevas, con lastmod distinto o que salieron del sitemap.
 * Compara instantes, así `...-03:00` y el mismo momento en UTC no cuentan como cambio.
 */
export function changedSitemapUrls(
  previous: SitemapUrlEntry[],
  current: SitemapUrlEntry[],
  origin = SITE_URL
): string[] {
  const host = new URL(origin).host;
  const previousMap = indexByUrl(previous, host);
  const currentMap = indexByUrl(current, host);
  const changed: string[] = [];

  for (const [url, entry] of currentMap) {
    const before = previousMap.get(url);
    if (!before || lastmodChanged(before.lastModified, entry.lastModified)) {
      changed.push(url);
    }
  }
  for (const url of previousMap.keys()) {
    if (!currentMap.has(url)) changed.push(url);
  }
  return changed;
}

export function chunkIndexNowUrls(urls: string[], size = INDEXNOW_BATCH_LIMIT): string[][] {
  if (urls.length === 0) return [];
  const chunks: string[][] = [];
  for (let index = 0; index < urls.length; index += size) {
    chunks.push(urls.slice(index, index + size));
  }
  return chunks;
}

function indexByUrl(entries: SitemapUrlEntry[], host: string): Map<string, SitemapUrlEntry> {
  const map = new Map<string, SitemapUrlEntry>();
  for (const entry of entries) {
    const url = normalizeHostUrl(entry.url, host);
    if (!url) continue;
    map.set(url, { url, lastModified: entry.lastModified });
  }
  return map;
}

function normalizeHostUrl(raw: string, host: string): string | null {
  try {
    const parsed = new URL(raw);
    if (parsed.host !== host) return null;
    parsed.hash = '';
    return parsed.toString();
  } catch {
    return null;
  }
}

function lastmodChanged(previous: string | null, current: string | null): boolean {
  if (!previous && !current) return false;
  if (!previous || !current) return true;
  const previousMs = Date.parse(previous);
  const currentMs = Date.parse(current);
  if (Number.isNaN(previousMs) || Number.isNaN(currentMs)) {
    return previous !== current;
  }
  return previousMs !== currentMs;
}

function stampIso(value: string | Date | null | undefined): string | null {
  if (value == null || value === '') return null;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return typeof value === 'string' ? value : null;
  }
  return date.toISOString();
}

function tagText(block: string, tag: string): string {
  const match = block.match(new RegExp(`<${tag}\\b[^>]*>\\s*([^<]*)\\s*</${tag}>`, 'i'));
  return match?.[1]?.trim() ?? '';
}

function decodeXml(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}
