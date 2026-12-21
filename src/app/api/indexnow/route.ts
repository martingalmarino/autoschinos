import { authorizeIndexNowCron, runIndexNowCron } from '@/lib/indexnow-cron';

export const dynamic = 'force-dynamic';

/**
 * Cron horario de producción: lee el sitemap vivo y avisa a IndexNow
 * solo las URLs con lastmod en las últimas 2 horas.
 * Preview y development responden 200 con omitido, sin enviar.
 * Si hay CRON_SECRET (o INDEXNOW_SUBMIT_TOKEN), exige Bearer. Si no hay secreto, no pide auth.
 * El postbuild del deploy sigue avisando las URLs que cambiaron respecto del sitemap anterior.
 */
async function handle(request: Request) {
  if (process.env.VERCEL_ENV !== 'production') {
    const result = await runIndexNowCron({ env: process.env.VERCEL_ENV ?? 'undefined' });
    return Response.json(publicBody(result), { status: 200 });
  }

  const auth = authorizeIndexNowCron(request.headers.get('authorization'));
  if (!auth.ok) {
    console.log(`IndexNow cron status=n/a urls=0 ${auth.error}`);
    return Response.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const result = await runIndexNowCron({ env: 'production' });
  return Response.json(publicBody(result), { status: result.httpStatus });
}

function publicBody(result: Awaited<ReturnType<typeof runIndexNowCron>>) {
  return {
    ok: result.ok,
    omitido: result.omitido,
    skipped: result.skipped,
    count: result.count,
    status: result.status ?? null,
    urls: result.urls,
    reason: result.reason ?? null,
  };
}

export function GET(request: Request) {
  return handle(request);
}

export function POST(request: Request) {
  return handle(request);
}
