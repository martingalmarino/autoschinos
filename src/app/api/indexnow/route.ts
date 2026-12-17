import sitemap from '@/app/sitemap';
import { submitIndexNow } from '@/lib/indexnow';

export const dynamic = 'force-dynamic';

/**
 * Envía el sitemap a IndexNow.
 * Vercel Cron llama este GET con `Authorization: Bearer $CRON_SECRET`.
 * Hasta que esa variable exista en el proyecto, el endpoint no envía nada:
 * después de cada deploy a producción se puede correr `npm run indexnow`.
 * Verificar la propiedad en Bing Webmaster Tools sigue siendo un paso del dueño.
 */
function authorized(request: Request): { ok: true } | { ok: false; status: number; error: string } {
  const secret = process.env.CRON_SECRET || process.env.INDEXNOW_SUBMIT_TOKEN;
  if (!secret) {
    return {
      ok: false,
      status: 503,
      error:
        'Falta CRON_SECRET (o INDEXNOW_SUBMIT_TOKEN) en Vercel. El envío automático queda pendiente; mientras tanto, npm run indexnow después del deploy.',
    };
  }
  if (request.headers.get('authorization') !== `Bearer ${secret}`) {
    return { ok: false, status: 401, error: 'No autorizado' };
  }
  return { ok: true };
}

async function handle(request: Request) {
  const auth = authorized(request);
  if (!auth.ok) {
    return Response.json({ ok: false, error: auth.error }, { status: auth.status });
  }
  const urls = sitemap().map((item) => item.url);
  const result = await submitIndexNow(urls);
  const ok = result.status === 200 || result.status === 202;
  return Response.json(
    { ok, status: result.status, count: result.count },
    { status: ok ? 200 : 502 }
  );
}

export function GET(request: Request) {
  return handle(request);
}

export function POST(request: Request) {
  return handle(request);
}
