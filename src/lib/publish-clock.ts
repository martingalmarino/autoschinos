import { connection } from 'next/server';
import { hasPendingPosts } from '@/lib/blog';

/**
 * El blog se genera en el build y no tiene ISR ni un cron que lo publique.
 * Mientras quede una nota con hora futura, estas páginas se arman en el request,
 * así la nota aparece a esa hora sin otro deploy. Si el build ya es posterior, quedan estáticas.
 */
export async function syncPublishClock(): Promise<void> {
  if (hasPendingPosts()) await connection();
}
