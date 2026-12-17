# Auditoría de diseño del blog

Documento interno. No se publica en el sitio. Revisión del índice `/blog`, de la plantilla de nota y del formato de bloques, con el blog como está en diciembre de 2026 (5 notas).

Las notas de referencia son [Renault y Geely](https://www.autoschinos.ar/blog/renault-geely-distribuidor-oficial-argentina) y [precios de noviembre de 2026](https://www.autoschinos.ar/blog/precios-autos-chinos-argentina-noviembre-2026). El render vive en `BlogList`, `BlogArticle` y `src/lib/blog.ts`. El contrato de Redacción es `src/data/blog/FORMATO.md`.

## Qué ya está bien

- Cada nota tiene portada local, `alt`, crédito, ancho y alto. El build rechaza una nota sin archivo.
- Hay canonical, Open Graph de artículo y la nota entra al sitemap.
- `BlogPosting` y `BreadcrumbList` ya se publican en la nota.
- Los enlaces del cuerpo usan ancla. Una URL externa abre en pestaña nueva.
- Las tablas son `<table>` de verdad, con `<th scope="col">`.
- `lang="es"` en el documento.

Con tres notas por semana, eso no alcanza para que el blog se lea como una publicación.

## Índice `/blog`

1. **No hay jerarquía.** Las cinco notas salen en una grilla de dos columnas, todas del mismo tamaño. No hay nota destacada. El post mensual de precios pesa igual que una novedad de un día.
2. **No hay categorías clicables ni formatos.** Existen Novedades, Lanzamientos y Precios, pero son una etiqueta. No se puede filtrar. No hay lugar para precios del mes, radar de novedades ni balance anual.
3. **No hay paginación.** Hoy son 5 tarjetas. A 3 notas por semana, en un trimestre hay unas 40. La página se vuelve un muro.
4. **Las fotos no comparten encuadre.** La tarjeta usa `object-contain` y la relación de aspecto de cada archivo. La portada de Renault–Geely es 1469×545 (un comunicado horizontal). La de noviembre es 1600×1067 y la del X3 Pro es 1920×1280. En la grilla se ven bandas vacías y alturas distintas.
5. **El crédito no está en la tarjeta.** Solo aparece dentro de la nota.
6. **El título de la sección es «Blog» y no tiene bajada** cuando ya hay notas. No se entiende la cadencia (lunes, miércoles y viernes) ni de qué va el archivo.
7. **La portada del sitio (`BlogTeaser`) no muestra la foto.** Tres títulos y un botón. El blog nuevo no se asoma en el home.

## Plantilla de nota

1. **Parece una página legal.** El cuerpo va dentro de una tarjeta blanca con `shadow-lg`, el mismo recurso que Acerca de. No hay hero, no hay ritmo entre título, foto y texto.
2. **La portada queda chica y desproporcionada.** En Renault–Geely la imagen es una franja de logos metida entre el título y el copete, con el crédito en `text-xs` gris.
3. **El ancho de lectura es aceptable (`max-w-3xl`) pero el tipo no.** Todo es Inter, el mismo gris, párrafos y listas con la misma presencia. En una nota corta se tolera. En la de precios, no.
4. **No hay tabla de contenidos.** Noviembre tiene una sección por marca y 11 tablas. No se puede saltar a Chery, Haval o BYD. Los `h2` no tienen `id`.
5. **La tabla no se puede leer en el teléfono.** `whitespace-nowrap` más `overflow-x-auto`: hay que scrollear de costado una tabla de cuatro columnas. El precio no se destaca. El `caption` y la nota de vigencia quedan en un gris chico, fáciles de perder justo donde está la fuente y lo que el importe no incluye.
6. **No hay datos clave.** El precio, la fecha y la condición están enterrados en el párrafo. En Renault–Geely, el conflicto entre los dos comunicados tampoco tiene un lugar propio.
7. **Los modelos mencionados son enlaces sueltos.** No hay ficha visual. Y no todas las menciones tienen ficha que responda 200: Geely EX5 e ICON, el BYD Ti7 y el Kaiyi X3 Pro no están en el catálogo. Un bloque automático no puede inventarlas. Sí se puede fichar lo que el catálogo ya resuelve, por ejemplo `/marcas/baic/x55-ii`, `/marcas/haval/h6` o `/marcas/chery/tiggo-4-pro`, sin mostrar el precio en la tarjeta (el precio vive en la nota, con su fuente).
8. **No hay relacionados, autor visible, tiempo de lectura ni compartir.** El cierre son dos botones: «Ver catálogo» y «Volver al blog».
9. **La miga repite el título entero**, que en estas notas es muy largo, y el componente arrastra `pt-[7rem]` para compensar el nav fijo. Funciona, pero en mobile la miga ocupa más que el copete.

## SEO técnico y schema

1. **El índice rankea como «Blog».** Title y description genéricos. No hay `ItemList`.
2. **`BlogPosting` está incompleto para una nota.** `author` y `publisher` son una `Organization` sin `url`. El publisher no lleva `logo`. `image` es un string, no un `ImageObject` (se pierden ancho, alto y crédito). `mainEntityOfPage` es un string. `dateModified` copia `datePublished` porque el formato no tiene `updated`.
3. **No hay `author` en Open Graph** ni un byline visible que coincida con el schema. En Acerca de el sitio es de Martín Galmarino; en el schema el autor es la marca. Hay que elegir una firma y usarla en los dos lugares.
4. **La categoría no es un enlace** y no existe una URL de categoría. Cuando existan, hace falta canonical propio y no indexar combinaciones vacías.
5. **Los `h2` no son anclas.** No se puede compartir «la tabla de Chery».
6. Lo que no hay que romper: canonical de `/blog/{slug}`, sitemap, `alt`, dimensiones y el `noindex` ausente en las notas reales.

## Formato de bloques

`FORMATO.md` alcanza para párrafo, subtítulo, lista y tabla. No le da a Redacción un modo de marcar:

- la serie (`precios-mensual`, `radar`, `balance-anual`);
- una caja de datos clave;
- un destacado (el conflicto, la vigencia, la condición del precio);
- las fichas de catálogo que corresponden a la nota;
- autor y fecha de actualización.

Sin eso, el post mensual de precios y el radar de novedades se ven igual que cualquier otra nota.

## Input SEO del 16/12/2026

El rediseño visual sigue en `/propuesta-blog` (`noindex`, fuera del sitemap) para elegir entre Revista y Redacción. Esta vuelta incorpora el input de la sección 7 de la auditoría SEO, y el borrador está en `FORMATO.propuesta.md`.

En el preview y, donde la URL ya existe, también en la plantilla actual:

- `BlogPosting` con autor `Person` (Martín Galmarino, `/acerca-de`), publisher con logo, `dateModified` desde `updated`, imagen absoluta de al menos 1200 px, `mainEntityOfPage` y `articleSection`. La firma y las dos fechas se ven en la nota.
- Miga `Inicio › Blog › {Categoría} › {Post}`, igual al schema. La categoría enlaza a `/blog/categoria/{slug}`.
- Anclas `{Marca} {Modelo}` en las notas de BAIC y BYD Ti7, que antes mostraban la URL. Pie «Modelos mencionados» desde `relatedModels` y «Seguir leyendo» con 3 notas.
- En la ficha, «Notas sobre el {Marca} {Modelo}». En la home y en `/blog`, enlace a la lista mensual vigente.
- Una URL por mes. El preview muestra el cruce con el mes anterior y el siguiente cuando la otra nota existe.
- `/blog/categoria/precios` es indexable (3 notas). Novedades y Lanzamientos quedan en `noindex` y fuera del sitemap.
- La paginación del preview es `/propuesta-blog/{variante}/page/2`, con `<a href>` y canonical a sí misma. `/blog/page/2` sigue sin existir: hoy el índice cabe en una página. `Pagination.tsx` no se usa para el blog.
- `/blog` tiene title y H1 descriptivos, párrafo de intro y la primera imagen sin `loading="lazy"`.

## Qué no se elige todavía

La variante visual no reemplaza el diseño de `/blog`. El PR queda en draft.
