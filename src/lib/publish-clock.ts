/**
 * El blog se genera en el build y se revalida por ISR.
 * Las rutas no se arman en cada request: eso inflaba el TTFB y el LCP
 * de la portada. `getPosts` sigue filtrando `publishAt` en cada regeneración.
 */
export async function syncPublishClock(): Promise<void> {}
