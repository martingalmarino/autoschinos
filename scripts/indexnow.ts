/**
 * Aviso manual a IndexNow con las URLs del sitemap (https://www.autoschinos.ar).
 * El deploy a producción ya avisa solo las URLs cambiadas (postbuild).
 * Este script queda para un reenvío completo de emergencia, después de que
 * el sitio esté en línea y /{clave}.txt responda.
 *
 *   npm run indexnow
 *
 * Bing Webmaster Tools no es requisito del protocolo, pero el diagnóstico de
 * cobertura sí: lo tiene que revisar el dueño de la propiedad.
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
