import sitemap from '@/app/sitemap';
import {
  changedSitemapUrls,
  chunkIndexNowUrls,
  parseSitemapXml,
  shouldNotifyIndexNowOnDeploy,
  sitemapEntriesFromBuild,
  type SitemapUrlEntry,
} from '@/lib/indexnow-changed';
import { submitIndexNow } from '@/lib/indexnow';
import { SITE_URL } from '@/lib/site';

const PREVIOUS_SITEMAP_TIMEOUT_MS = 15_000;

export interface IndexNowDeployResult {
  skipped: boolean;
  reason?: string;
  count: number;
  status?: number;
  urls: string[];
}

export interface IndexNowDeployOptions {
  env?: string;
  origin?: string;
  previousSitemapUrl?: string;
  currentEntries?: SitemapUrlEntry[];
  fetchImpl?: typeof fetch;
  submit?: typeof submitIndexNow;
}

/**
 * Avisa a IndexNow las URLs cuyo lastmod cambió respecto del sitemap que
 * todavía está en producción. Corre en el postbuild: en ese momento el
 * deploy nuevo todavía no reemplazó al anterior, así que el XML en vivo
 * es la foto previa. Nunca tira: un fallo de red o de IndexNow no puede
 * tumbar el build.
 */
export async function runProductionIndexNowDeploy(
  options: IndexNowDeployOptions = {}
): Promise<IndexNowDeployResult> {
  const env = options.env ?? process.env.VERCEL_ENV;
  if (!shouldNotifyIndexNowOnDeploy(env)) {
    return {
      skipped: true,
      reason: `IndexNow: se omite el aviso (VERCEL_ENV=${env ?? 'undefined'})`,
      count: 0,
      urls: [],
    };
  }

  const origin = options.origin ?? SITE_URL;
  const previousSitemapUrl =
    options.previousSitemapUrl ?? `${origin.replace(/\/$/, '')}/sitemap.xml`;
  const fetchImpl = options.fetchImpl ?? fetch;
  const submit = options.submit ?? submitIndexNow;

  try {
    const previousXml = await fetchPreviousSitemap(previousSitemapUrl, fetchImpl);
    const previous = parseSitemapXml(previousXml);
    if (previous.length === 0) {
      return {
        skipped: true,
        reason: 'IndexNow: el sitemap anterior no trajo URLs; no se envía el mapa entero',
        count: 0,
        urls: [],
      };
    }

    const current = options.currentEntries ?? sitemapEntriesFromBuild(sitemap());
    const urls = changedSitemapUrls(previous, current, origin);
    if (urls.length === 0) {
      return {
        skipped: true,
        reason: 'IndexNow: no hay URLs cambiadas',
        count: 0,
        urls: [],
      };
    }

    let lastStatus = 0;
    for (const chunk of chunkIndexNowUrls(urls)) {
      const result = await submit(chunk, origin);
      lastStatus = result.status;
      if (result.status !== 200 && result.status !== 202) {
        return {
          skipped: false,
          reason: `IndexNow respondió ${result.status}`,
          count: urls.length,
          status: result.status,
          urls,
        };
      }
    }

    return {
      skipped: false,
      count: urls.length,
      status: lastStatus,
      urls,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      skipped: true,
      reason: `IndexNow: ${message}`,
      count: 0,
      urls: [],
    };
  }
}

async function fetchPreviousSitemap(url: string, fetchImpl: typeof fetch): Promise<string> {
  const response = await fetchImpl(url, {
    headers: { accept: 'application/xml, text/xml;q=0.9, */*;q=0.8' },
    signal: AbortSignal.timeout(PREVIOUS_SITEMAP_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`no se pudo leer el sitemap anterior (${response.status})`);
  }
  return response.text();
}
