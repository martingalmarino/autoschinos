import {
  chunkIndexNowUrls,
  parseSitemapXml,
  type SitemapUrlEntry,
} from '@/lib/indexnow-changed';
import { submitIndexNow } from '@/lib/indexnow';
import { SITE_URL } from '@/lib/site';

export const INDEXNOW_RECENT_WINDOW_MS = 2 * 60 * 60 * 1000;
export const INDEXNOW_CRON_URL_CAP = 100;
const SITEMAP_TIMEOUT_MS = 15_000;

export interface IndexNowCronResult {
  ok: boolean;
  omitido: boolean;
  skipped: boolean;
  count: number;
  status?: number;
  urls: string[];
  reason?: string;
  httpStatus: number;
}

export interface IndexNowCronOptions {
  env?: string;
  origin?: string;
  sitemapUrl?: string;
  now?: number;
  windowMs?: number;
  cap?: number;
  fetchImpl?: typeof fetch;
  submit?: typeof submitIndexNow;
  log?: (message: string) => void;
}

/** CRON_SECRET manda. INDEXNOW_SUBMIT_TOKEN queda como alternativa, nunca obligatorio. */
export function indexNowCronSecret(
  cronSecret: string | undefined = process.env.CRON_SECRET,
  submitToken: string | undefined = process.env.INDEXNOW_SUBMIT_TOKEN
): string | undefined {
  const secret = cronSecret || submitToken;
  return secret ? secret : undefined;
}

export function authorizeIndexNowCron(
  authorization: string | null,
  secret: string | undefined = indexNowCronSecret()
): { ok: true } | { ok: false; status: 401; error: string } {
  if (!secret) return { ok: true };
  if (authorization !== `Bearer ${secret}`) {
    return { ok: false, status: 401, error: 'No autorizado' };
  }
  return { ok: true };
}

/**
 * URLs del sitemap cuyo lastmod cae en las últimas `windowMs`.
 * Sin lastmod, de otro host o con fecha futura, no entran.
 * Si hay más que el tope, quedan las de lastmod más reciente.
 */
export function recentSitemapUrls(
  entries: SitemapUrlEntry[],
  now: number,
  windowMs = INDEXNOW_RECENT_WINDOW_MS,
  origin = SITE_URL,
  cap = INDEXNOW_CRON_URL_CAP
): string[] {
  const host = new URL(origin).host;
  const since = now - windowMs;
  const recent: { url: string; at: number }[] = [];

  for (const entry of entries) {
    if (!entry.lastModified) continue;
    const at = Date.parse(entry.lastModified);
    if (Number.isNaN(at) || at < since || at > now) continue;
    try {
      const parsed = new URL(entry.url);
      if (parsed.host !== host) continue;
      parsed.hash = '';
      recent.push({ url: parsed.toString(), at });
    } catch {
      continue;
    }
  }

  recent.sort((left, right) => right.at - left.at || left.url.localeCompare(right.url));
  const unique: string[] = [];
  const seen = new Set<string>();
  for (const item of recent) {
    if (seen.has(item.url)) continue;
    seen.add(item.url);
    unique.push(item.url);
    if (unique.length >= cap) break;
  }
  return unique;
}

export async function runIndexNowCron(
  options: IndexNowCronOptions = {}
): Promise<IndexNowCronResult> {
  const log = options.log ?? console.log;
  const env = options.env ?? process.env.VERCEL_ENV;
  if (env !== 'production') {
    const result: IndexNowCronResult = {
      ok: true,
      omitido: true,
      skipped: true,
      count: 0,
      urls: [],
      reason: `IndexNow omitido (VERCEL_ENV=${env ?? 'undefined'})`,
      httpStatus: 200,
    };
    log(formatCronLog(result));
    return result;
  }

  const origin = options.origin ?? SITE_URL;
  const sitemapUrl = options.sitemapUrl ?? `${origin.replace(/\/$/, '')}/sitemap.xml`;
  const fetchImpl = options.fetchImpl ?? fetch;
  const submit = options.submit ?? submitIndexNow;
  const now = options.now ?? Date.now();

  try {
    const xml = await fetchLiveSitemap(sitemapUrl, fetchImpl);
    const urls = recentSitemapUrls(
      parseSitemapXml(xml),
      now,
      options.windowMs ?? INDEXNOW_RECENT_WINDOW_MS,
      origin,
      options.cap ?? INDEXNOW_CRON_URL_CAP
    );

    if (urls.length === 0) {
      const result: IndexNowCronResult = {
        ok: true,
        omitido: false,
        skipped: true,
        count: 0,
        urls: [],
        reason: 'IndexNow: 0 URLs en las últimas 2 horas',
        httpStatus: 200,
      };
      log(formatCronLog(result));
      return result;
    }

    let lastStatus = 0;
    for (const chunk of chunkIndexNowUrls(urls)) {
      const submitted = await submit(chunk, origin);
      lastStatus = submitted.status;
      if (submitted.status !== 200 && submitted.status !== 202) {
        const result: IndexNowCronResult = {
          ok: false,
          omitido: false,
          skipped: false,
          count: urls.length,
          status: submitted.status,
          urls,
          reason: `IndexNow respondió ${submitted.status}`,
          httpStatus: submitted.status,
        };
        log(formatCronLog(result));
        return result;
      }
    }

    const result: IndexNowCronResult = {
      ok: true,
      omitido: false,
      skipped: false,
      count: urls.length,
      status: lastStatus,
      urls,
      httpStatus: 200,
    };
    log(formatCronLog(result));
    return result;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const result: IndexNowCronResult = {
      ok: false,
      omitido: false,
      skipped: true,
      count: 0,
      urls: [],
      reason: `IndexNow: ${message}`,
      httpStatus: 502,
    };
    log(formatCronLog(result));
    return result;
  }
}

export function formatCronLog(result: IndexNowCronResult): string {
  const status = result.status ?? 'n/a';
  const reason = result.reason ? ` ${result.reason}` : '';
  return `IndexNow cron status=${status} urls=${result.count}${reason}`;
}

async function fetchLiveSitemap(url: string, fetchImpl: typeof fetch): Promise<string> {
  const response = await fetchImpl(url, {
    headers: { accept: 'application/xml, text/xml;q=0.9, */*;q=0.8' },
    signal: AbortSignal.timeout(SITEMAP_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`no se pudo leer el sitemap vivo (${response.status})`);
  }
  return response.text();
}
