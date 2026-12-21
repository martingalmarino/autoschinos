import { SITE_URL } from '@/lib/site';

/** Clave pública de IndexNow. El archivo homónimo en /public tiene que contener exactamente este valor. */
export const INDEXNOW_KEY = '208da9a102e52aef431dc101d15ffc85';

export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

export function indexNowKeyLocation(origin = SITE_URL): string {
  return `${origin.replace(/\/$/, '')}/${INDEXNOW_KEY}.txt`;
}

export function indexNowPayload(urls: string[], origin = SITE_URL) {
  const host = new URL(origin).host;
  const urlList = [...new Set(urls.filter((url) => {
    try {
      return new URL(url).host === host;
    } catch {
      return false;
    }
  }))];
  return {
    host,
    key: INDEXNOW_KEY,
    keyLocation: indexNowKeyLocation(origin),
    urlList,
  };
}

const INDEXNOW_TIMEOUT_MS = 15_000;

export async function submitIndexNow(
  urls: string[],
  origin = SITE_URL
): Promise<{ status: number; body: string; count: number }> {
  const payload = indexNowPayload(urls, origin);
  if (payload.urlList.length === 0) {
    throw new Error('IndexNow: no hay URLs del host para enviar');
  }
  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(INDEXNOW_TIMEOUT_MS),
  });
  return {
    status: response.status,
    body: await response.text(),
    count: payload.urlList.length,
  };
}
