# Revalidación horaria de `publishAt`

Las notas del blog se publican solas cuando llega `publishAt`. El índice `/blog` y el sitemap ya se arman en el request (`syncPublishClock()` / `connection()`, o `force-dynamic` en el sitemap) mientras quede una nota futura.

Las rutas de esta lista eran estáticas o SSG: el HTML del build quedaba congelado hasta el próximo deploy. Ejemplo: `/pick-ups-chinas-argentina` generado a las 9:57 no mostraba el enlace de `liveCopy` a `/blog/pick-ups-chinas-argentina-comparativa`, publicada a las 10:00.

Ahora esas rutas usan ISR de una hora (`export const revalidate = 3600`). Ninguna pasó a `force-dynamic`.

## Layout y footer

`src/app/layout.tsx` exporta `revalidate = 3600`. El footer vive en `SiteShell` y se incluye en todas las páginas. Sus enlaces a notas (`/blog/precios-autos-chinos-argentina-diciembre-2026`, sedanes, furgones, etc.) y a categorías (`/blog/categoria/comparativas`, `guias-de-compra`, `novedades`) dependen de qué posts ya están publicados. Revalidar el layout regenera el HTML compartido cada hora.

El footer hoy no llama a `getPosts()`: muestra esos enlaces fijos. El ISR igual cubre el resto de la página y deja el layout alineado con el reloj de publicación.

## Rutas con `revalidate = 3600`

| Ruta | Por qué depende de `publishAt` |
| --- | --- |
| `/` | Teaser de últimos posts (`getPosts` / `homeTeaserPosts`), enlace a la lista mensual de precios y footer. Antes llamaba a `syncPublishClock()`; ahora usa ISR para no quedar dinámica. |
| `/pick-ups-chinas-argentina` | `liveCopy` convierte en enlace solo las notas ya publicadas. |
| `/suv-chinos-argentina` | Igual: `liveCopy` en intro y FAQ. |
| `/autos-chinos-electricos-argentina` | Igual: FAQ con enlace a la guía de eléctricos. |
| `/autos-chinos-hibridos-argentina` | Landing estática con `liveCopy` (hoy sin enlaces a notas futuras) y footer. |
| `/autos-chinos-chicos-argentina` | Igual. |
| `/autos-chinos-mas-baratos-argentina` | Igual. |
| `/marcas/[marca]/[modelo]` | `ModelNotes`, `postsAboutModel`, lista de precios vigente y textos editoriales con enlaces al blog. `generateStaticParams`, `notFound` y `noindex` de fichas no cambian. |
| `/marcas/[marca]` | Textos editoriales con enlaces al blog y footer. Siguen `generateStaticParams` y `notFound`. |
| `/marcas` | El intro enlaza la nota de precios de diciembre y el footer. |
| `/catalogo` | Footer. La página ya es dinámica por `searchParams`; el `revalidate` no la pasa a `force-dynamic`. |
| `/patentamientos-autos-chinos` | Enlace a la nota de precios y footer. |
| `/calculadora-ahorro` | Footer. |
| `/calculadora-tiempo-carga-auto-electrico` | Enlace a `/blog/autos-chinos-electricos-argentina` y footer. |
| `/acerca-de`, `/contacto`, páginas legales | Footer. |
| `/llms.txt` | Lista la nota de precios publicada (`getPosts`). |

## Blog: dinámico o ISR

`/blog` llama a `syncPublishClock()` y en el build queda dinámica mientras haya notas futuras.

Las rutas SSG del blog (`/blog/[slug]`, categorías, tags y paginación) también llaman a `syncPublishClock()`. El build las lista como SSG por `generateStaticParams`, pero `connection()` las saca del prerender mientras haya notas pendientes. Exportan además `revalidate = 3600` para que, si el reloj ya no pide `connection()`, el 404 de una nota, el conteo de categoría (0 → 404, 1–2 → `noindex,follow`, 3+ → indexable) y la paginación se recalculen sin otro deploy.

| Ruta | Motivo |
| --- | --- |
| `/blog` | `syncPublishClock()`: el índice muestra la nota a su hora. |
| `/blog/[slug]` | ISR 1 h + `syncPublishClock()`. `generateStaticParams` usa `getAllPosts()`; si la nota aún no está viva, `notFound()`. |
| `/blog/page/[page]` | ISR 1 h. El listado paginado usa solo notas publicadas. |
| `/blog/categoria/[category]` y `/blog/categoria/[category]/page/[page]` | ISR 1 h. Conteos, 404, `noindex,follow` e indexable. `generateStaticParams` usa todas las notas del disco; `loadIndex` filtra por reloj. |
| `/blog/tag/[tag]` y paginación | ISR 1 h. Misma regla de existencia e indexación que las categorías. |
| `/blog/preview/[slug]` | Preview con reloj propio, `force-dynamic`. |
| `/sitemap.xml` | `force-dynamic`: una nota entra al mapa a su `publishAt`. |
| `/api/indexnow` | Endpoint de aviso, `force-dynamic`. |
| `/catalogo` | Dinámica por `searchParams`. También exporta `revalidate = 3600`. |

## Qué no cambia

- `generateStaticParams` de fichas, marcas y blog.
- `notFound()` cuando la marca, el modelo, la nota, la categoría o el tag no existen o la nota todavía no está publicada.
- Categorías y tags: 0 posts → 404; 1–2 → `noindex,follow`; 3 o más → indexable. Esas rutas revalidan cada hora, así el conteo sigue a `publishAt`.

El test `tests/publish-revalidate.test.ts` recorre `src/app` y exige que cada ruta que lee `publishAt` (directo o por imports) exporte `revalidate = 3600` o sea dinámica.

## Archivos que la función tiene que llevar

`getPosts()` lee `src/data/blog/posts` y las portadas de `public/blog` con `fs` y `process.cwd()`. La home también lee `src/data/editorial/home-destacados.json` y comprueba los recortes de `public/home/slider`. Esos paths no siempre entran solos al trace. `outputFileTracingIncludes` usa el glob `/**` y copia las notas, `public/blog`, el JSON editorial y el slider a cada función. El resto de `src/data/editorial` y `patentamientos-chinos.json` entra por import, no por `fs`.

`tests/trace-posts.test.ts` corre después del build y falla si una ruta ISR o dinámica que lee posts no tiene los JSON en su `.nft.json`.
