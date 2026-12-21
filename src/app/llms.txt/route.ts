import { llmsTxt } from '@/lib/llms';

/** Lista notas publicadas; tiene que seguir el reloj de publishAt. */
export const revalidate = 3600;

export function GET() {
  return new Response(llmsTxt(), {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
}
