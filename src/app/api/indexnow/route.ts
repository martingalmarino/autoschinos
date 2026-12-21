export const dynamic = 'force-dynamic';

/**
 * El aviso automático a IndexNow sale del postbuild de producción, con las
 * URLs cuyo lastmod cambió. Este endpoint ya no envía el sitemap entero:
 * un cron diario reenviaría URLs que no cambiaron.
 * Preview responde 403. Sin CRON_SECRET / INDEXNOW_SUBMIT_TOKEN responde 503.
 * Verificar la propiedad en Bing Webmaster Tools sigue siendo un paso del dueño.
 */
function authorized(request: Request): { ok: true } | { ok: false; status: number; error: string } {
  const secret = process.env.CRON_SECRET || process.env.INDEXNOW_SUBMIT_TOKEN;
  if (!secret) {
    return {
      ok: false,
      status: 503,
      error:
        'Falta CRON_SECRET (o INDEXNOW_SUBMIT_TOKEN) en Vercel. El aviso automático no depende de esa variable: sale del postbuild de producción.',
    };
  }
  if (request.headers.get('authorization') !== `Bearer ${secret}`) {
    return { ok: false, status: 401, error: 'No autorizado' };
  }
  return { ok: true };
}

function handle(request: Request) {
  if (process.env.VERCEL_ENV !== 'production') {
    return Response.json(
      { ok: false, error: 'IndexNow solo se envía desde producción' },
      { status: 403 }
    );
  }
  const auth = authorized(request);
  if (!auth.ok) {
    return Response.json({ ok: false, error: auth.error }, { status: auth.status });
  }
  return Response.json({
    ok: true,
    skipped: true,
    reason:
      'El deploy de producción ya avisó a IndexNow las URLs cambiadas. Este endpoint no reenvía el sitemap entero.',
  });
}

export function GET(request: Request) {
  return handle(request);
}

export function POST(request: Request) {
  return handle(request);
}
