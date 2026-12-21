/**
 * postbuild: en un deploy de producción avisa a IndexNow solo las URLs
 * cuyo lastmod cambió respecto del sitemap que sigue en línea.
 * Preview, local y cualquier VERCEL_ENV distinto de production no envían nada.
 * Si IndexNow o el sitemap anterior fallan, registra el error y sale 0
 * para no tumbar el build.
 *
 *   npm run build   # dispara postbuild
 */
import { runProductionIndexNowDeploy } from '../src/lib/indexnow-deploy';

async function main() {
  const result = await runProductionIndexNowDeploy();
  if (result.skipped) {
    console.log(result.reason ?? 'IndexNow: omitido');
    return;
  }
  console.log(`IndexNow ${result.status} (${result.count} URLs cambiadas)`);
  for (const url of result.urls) console.log(`  ${url}`);
  if (result.reason) console.error(result.reason);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
});
