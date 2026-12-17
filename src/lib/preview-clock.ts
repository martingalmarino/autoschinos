/**
 * Reloj de una sola ruta, /blog/preview/{slug}.
 * Vercel pone VERCEL_ENV=preview en los deployments de un PR y production en el sitio.
 * Cualquier otro valor, incluido uno vacío, deja la ruta en 404.
 */

const FAR_FUTURE = Date.parse('2099-01-01T00:00:00-03:00');

export function isPreviewDeployment(env: string | undefined = process.env.VERCEL_ENV): boolean {
  return env === 'preview';
}

/** null: la ruta no existe en este deployment. Un número: el instante con el que se filtra la nota. */
export function previewArticleNow(asOf: string | string[] | undefined, env: string | undefined = process.env.VERCEL_ENV): number | null {
  if (!isPreviewDeployment(env)) return null;
  const raw = Array.isArray(asOf) ? asOf[0] : asOf;
  if (!raw) return FAR_FUTURE;
  const parsed = Date.parse(raw);
  return Number.isNaN(parsed) ? FAR_FUTURE : parsed;
}
