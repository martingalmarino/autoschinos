/**
 * Avisa a IndexNow las URLs del sitemap (https://www.autoschinos.ar).
 * Correrlo después de que el deploy a producción esté en línea: la clave
 * tiene que responder en /{clave}.txt antes de que Bing acepte el envío.
 *
 *   npm run indexnow
 *
 * El cron de Vercel (GET /api/indexnow) hace lo mismo si CRON_SECRET está definido.
 * Bing Webmaster Tools no es requisito del protocolo, pero el diagnóstico de
 * cobertura y acciones manuales sí: lo tiene que revisar el dueño de la propiedad.
 */
import sitemap from '../src/app/sitemap';
import { submitIndexNow } from '../src/lib/indexnow';

async function main() {
  const urls = sitemap().map((item) => item.url);
  const result = await submitIndexNow(urls);
  console.log(`IndexNow ${result.status} (${result.count} URLs)`);
  if (result.body) console.log(result.body);
  if (result.status !== 200 && result.status !== 202) process.exitCode = 1;
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
