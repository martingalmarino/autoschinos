# Artículos del blog

Un archivo por artículo:

`src/data/blog/posts/{slug}.json`

El nombre del archivo es el `slug`. Sin archivos, el blog queda vacío.

La plantilla de `/blog`, del índice y de cada `/blog/{slug}` es Revista. La firma visible es **Redacción Autoschinos**. El schema publica el autor como `Organization` (Autoschinos, `https://www.autoschinos.ar`), no como persona.

## Nota

```json
{
  "slug": "solo-minusculas-y-guiones",
  "title": "Título del artículo",
  "date": "2026-11-16",
  "description": "Resumen corto para la tarjeta, el meta description y Open Graph.",
  "category": "Novedades",
  "image": {
    "src": "/blog/solo-minusculas-y-guiones/portada.webp",
    "alt": "Descripción de la foto, en español",
    "credit": "Imagen: Marca",
    "width": 1600,
    "height": 900
  },
  "sources": [
    { "title": "Nombre de la fuente", "url": "https://ejemplo.com/documento" }
  ],
  "sections": [
    {
      "heading": "Apartado",
      "paragraphs": ["Párrafo corto, con un [enlace a la marca](/marcas/ejemplo)."]
    }
  ]
}
```

`date` es `YYYY-MM-DD`. `updated` es opcional, también `YYYY-MM-DD`, y solo se completa cuando el contenido de la nota cambia: esa fecha es el `dateModified` del schema y se muestra en la nota. Si no está, la fecha de modificación es `date`. `updated` no puede ser anterior a `date`. `sources` puede ser `[]`. `url`, si está, empieza con `http://` o `https://`. Hace falta al menos una sección, con `paragraphs`, `blocks` o los dos. Si están los dos, primero van los párrafos y después los bloques.

`publishAt` es opcional, con la forma `YYYY-MM-DDTHH:mm:ss-03:00`. El día tiene que ser el de `date`. Si está, la nota no entra al índice, a la home, al sitemap ni a `/blog/{slug}` hasta ese instante. Sin `publishAt`, sigue publicándose con el build. El blog no filtra por hora en el build ni usa ISR ni un cron: mientras quede una nota pendiente, la home y las páginas del blog se renderizan en el request, y el sitemap es dinámico, así que la nota aparece a esa hora sin otro deploy. No hay un parámetro público ni una variable en el preview de Vercel. Para verla antes en local: `BLOG_AS_OF=2026-12-17T14:00:00-03:00 npm run dev`. En un deployment con `VERCEL_ENV=preview`, `/blog/preview/{slug}` muestra la nota. Sin `asOf` se ve como si ya hubiera salido. `?asOf=2026-12-17T14:00:00-03:00` usa ese instante, y uno anterior responde 404. En producción esa ruta responde 404 aunque lleve el parámetro. Con `publishAt`, `datePublished` del schema es ese instante; si no, el mediodía de `date` en `-03:00`.

`image` es obligatorio y el archivo tiene que estar en `public`. Extensiones: `.webp`, `.jpg`, `.jpeg`. `alt` en español. `credit` corto, por ejemplo `Imagen: BAIC Argentina`. `width` y `height` son los píxeles reales. La portada mide al menos 1200 px de ancho: el schema publica esa URL absoluta como `ImageObject`.

Desde el 1/1/2027, hora de Córdoba, un post tiene que llevar `seoTitle`, 3 `tags` o más y entre 1 y 3 imágenes en el cuerpo, además de la portada, con el bloque `image`. La fecha efectiva es `publishAt` si está; si no hay `publishAt`, es `date`. Si esa fecha es `2027-01-01` o posterior, y falta alguno de esos campos, fallan el test y el build. El archivo vive en `public/blog/{slug}/`, mide al menos 1200 px de ancho y pesa menos de 250 KB. `alt` en español, no vacío. `credit` es obligatorio. `creditUrl` es opcional; si es externo, el enlace lleva `nofollow`. Los posts con fecha anterior siguen con estos campos opcionales.

### Enlaces y redacción

Se escribe `[texto visible](url)`. El texto es un ancla. La URL no se muestra.

- `https://www.autoschinos.ar/ruta`, `https://autoschinos.ar/ruta` y una ruta `/ruta` enlazan adentro.
- Cualquier otra URL `http://` o `https://` enlaza afuera, en una pestaña nueva.
- El punto o la coma queda fuera del enlace.
- La ficha se enlaza con el ancla `{Marca} {Modelo}`, por ejemplo `[BAIC X55 II](/marcas/baic/x55-ii)`. Si el nombre del modelo ya empieza con la marca, el ancla es ese nombre, sin repetirla: `[ORA 3 (Good Cat)](/marcas/ora/ora-3-good-cat)`. La página de marca, con el nombre de la marca: `[BAIC](/marcas/baic)`. La URL no es el ancla.

Párrafos cortos. Los precios van en una tabla, con columnas `Modelo`, `Versión`, `Precio (US$)` y `Tipo de precio`. La nota de la tabla dice la fuente, la fecha y qué no incluye el importe. Si en la misma tabla hay dólares y pesos, el importe lleva la moneda en la celda (`US$ 21.900` o `$ 450.000`) y no hace falta una columna `Moneda`. No se escribe `USD` ni `ARS`. Una vigencia «Consultado el 17/12/2026» puede quedar como `17/12/2026` en la columna `Vigencia` cuando la nota de la tabla ya dice que se consultó esa fecha. En pantallas angostas la tabla se desplaza en horizontal: si no entra, se ve un fade en el borde y la leyenda «Deslizá hacia el costado para ver toda la tabla». Las filas no se apilan. En desktop la tabla no recorta columnas; si no entra en el ancho, el mismo desplazamiento queda a la vista.

## Campos opcionales

```json
{
  "shortTitle": "Geely ICON y EX5 en Argentina: potencia, autonomía y versiones",
  "seoTitle": "Autos chinos eléctricos: autonomía, carga y precios en Argentina",
  "series": "precios-mensuales",
  "updated": "2026-12-17",
  "relatedModels": ["baic-x55-ii-2025", "haval-h6-2025"]
}
```

- `shortTitle`: título del teaser de la home, sin importes. Hace falta cuando `title` trae un precio (`US$`, `$` o «desde» con una cifra). La home usa `shortTitle` si está y, si no, `title`. La nota y el H1 siguen con `title`.
- `seoTitle`: title de la pestaña, Open Graph y Twitter, cuando tiene que diferir del H1. Si no está, la metadata usa `title`. Es obligatorio cuando la fecha efectiva es `2027-01-01` o posterior, hora de Córdoba: `publishAt` si está y, si no, `date`. Mide entre 60 y 65 caracteres **sin** el sufijo ` | autoschinos.ar` que agrega el layout, y tiene que empezar por una marca o un modelo del catálogo (`src/data/models.json`, los mismos nombres de `/marcas` y de las fichas). Si la nota compara varios modelos, alcanza con que empiece por una de esas marcas o uno de esos modelos. El H1 sigue siendo `title`, con 80 caracteres como máximo. Los posts con fecha anterior conservan el `seoTitle` que ya tenían, y el campo sigue siendo opcional. Los posts mensuales de precios (categoría `Precios`, serie `precios-mensuales`) usan siempre `seoTitle` con la forma `Precios de autos chinos en Argentina, {mes} {año}` y no aplican el largo de 60 a 65 ni el prefijo de marca o modelo.
- `tags`: array de strings. Obligatorio, con 3 o más, cuando la fecha efectiva es `2027-01-01` o posterior, hora de Córdoba: `publishAt` si está y, si no, `date`. También hace falta, con 3 o más, cuando un post anterior trae `seoTitle` o imágenes en el cuerpo. El orden habitual es marca, modelo y tema u organismo. Se muestran como pills con las mismas clases que las pills de categoría. Hay páginas `/blog/tag/{slug}`: con 0 posts, 404; con 1 o 2, `noindex,follow` y fuera del sitemap; con 3 o más, indexable y en el sitemap. Una pill solo enlaza si el tag es indexable; si no, queda como texto.
- `previewOnly`: si es `true`, el loader saca la nota de listados, sitemap, categorías, tags, related y conteos. Solo se ve en `/blog/preview/{slug}` de un deployment preview, con `noindex`.
- La firma visible es siempre «Redacción Autoschinos». No se pone un autor persona en el JSON. El schema usa `Organization` con nombre `Autoschinos` y `url` `https://www.autoschinos.ar`. Quien opera el sitio sigue nombrado en Acerca de, el aviso legal y la privacidad.
- `series`: `precios-mensuales`, `radar` o `balance-anual`. Pone el chip del formato en la tarjeta y en la nota. No reemplaza a `category`. `precios-mensuales` marca el relevamiento de precios: la home y `/blog` enlazan el de fecha más nueva.
- `updated`: `YYYY-MM-DD`, solo si la nota se corrigió después de `date`. Pasa a `dateModified` en ISO 8601 con zona `-03:00`. Si falta, `dateModified` es `date` con la misma zona. La página muestra la fecha de publicación y, si hay `updated`, la de actualización.
- `relatedModels`: ids del catálogo (`haval-h6-2025`, no el slug de la URL). Alimenta el bloque «Modelos mencionados» al pie. Si un id no tiene ficha, esa tarjeta no se muestra. Si el campo no está, las tarjetas salen de los enlaces `/marcas/{marca}/{modelo}` del texto.

Categorías en uso: `Novedades`, `Lanzamientos`, `Precios`, `Comparativas`, `Posventa`, `Consumo`, `Guías de compra`, `Tecnología`. Una nota puede ser `Precios` y, además, `precios-mensuales`. `Posventa` reúne garantía, service y mantenimiento. `Consumo` reúne comparaciones de consumo declarado. `Guías de compra` reúne recorridos de la oferta por tipo de auto, como eléctricos, furgones y utilitarios. `Tecnología` reúne el funcionamiento de un sistema, como la arquitectura híbrida Chery Super Hybrid.

Formatos:

| Formato | `series` | `category` |
| --- | --- | --- |
| Precios, ficha o lanzamiento con número | `precios-mensuales` solo en el relevamiento de precios | `Precios` o `Lanzamientos` |
| Radar de novedades | `radar` | `Novedades` |
| Lanzamiento, acuerdo o seguimiento | — | `Lanzamientos` o `Novedades` |
| Balance del año | `balance-anual` | `Novedades` o `Precios` |

Cada relevamiento de precios publicado tiene su URL (`/blog/precios-autos-chinos-argentina-{mes}-{año}`). Si ya existe uno anterior, la nota puede enlazarlo con un texto como «Ver los precios de {mes} de {año}», sin título ni explicación. Si no hay uno anterior, ese enlace no se muestra. El ancla de la lista vigente es `Precios de autos chinos en Argentina: lista actualizada de {mes} {año}`.

La URL de una nota es `/blog/{slug}`. Si un slug cambia, la anterior responde 301.

## Bloques

Un bloque es un objeto con `type`. Sirven `paragraph`, `subheading`, `list`, `table`, `keyfacts`, `callout`, `models` e `image`. `paragraphs` en la sección sigue siendo válido.

### `keyfacts`

Caja de datos clave, arriba del cuerpo o dentro de una sección. Cuatro ítems alcanzan. El valor acepta enlaces.

```json
{
  "type": "keyfacts",
  "title": "Datos clave",
  "items": [
    { "label": "Consulta", "value": "16 de noviembre de 2026" },
    { "label": "Moneda", "value": "Dólares, como informa cada marca" }
  ]
}
```

`title` es opcional. `items` no puede ir vacío. Cada ítem tiene `label` y `value`.

### `callout`

Un párrafo que tiene que leerse antes que el resto: el conflicto entre dos comunicados, la vigencia de una lista, lo que el precio no incluye.

```json
{
  "type": "callout",
  "title": "Dos comunicados, una marca",
  "text": "Renault Argentina anunció la distribución. Autos Sustentables del Sur respondió que su acuerdo sigue vigente."
}
```

`title` es opcional. `text` es obligatorio y acepta enlaces.

### `models`

Fichas del catálogo. No lleva precio: el precio queda en la tabla de la nota, con fuente y vigencia. Cada ítem es el slug de una ficha que responde 200.

```json
{
  "type": "models",
  "title": "Modelos en el catálogo",
  "items": [
    { "brand": "haval", "model": "h6" },
    { "brand": "baic", "model": "x55-ii" }
  ]
}
```

`brand` y `model` son los slugs de `/marcas/{brand}/{model}`. Si esa ficha no existe, no se muestra la tarjeta. No se inventa una ficha para un modelo que el catálogo no tiene.

### `image`

Foto dentro del cuerpo, además de la portada. Reusa el `figure` y el crédito de la portada. `next/image` usa `width` y `height`, con carga lazy.

```json
{
  "type": "image",
  "src": "/blog/solo-minusculas-y-guiones/cuerpo-1.webp",
  "alt": "Descripción de la foto, en español",
  "credit": "Imagen: Marca",
  "creditUrl": "https://ejemplo.com/foto",
  "width": 1200,
  "height": 675
}
```

`creditUrl` es opcional. El archivo tiene que existir. Entre 1 y 3 por nota. Cuando la fecha efectiva es `2027-01-01` o posterior, hora de Córdoba (`publishAt` si está y, si no, `date`), hace falta al menos una, con `alt` y `credit`. El origen se anota en `docs/blog/imagenes.md`.

### `table`

El JSON no cambia de forma. La columna cuyo encabezado contiene «Precio» se numera en tabular figures y no parte la línea. Moneda, fechas y versiones cortas tampoco. El texto largo corta en los espacios, dentro de un ancho máximo, y no parte una palabra. El encabezado va sobre fondo gray-50 (`#F9FAFB`), con poco padding vertical.

No se agrega una columna `Moneda` si el importe ya dice `US$ 21.900` o el encabezado es `Precio (US$)`.

## Ejemplo completo (obligatorio desde enero de 2027)

```json
{
  "slug": "byd-dolphin-mini-autonomia-carga",
  "title": "BYD Dolphin Mini en Argentina: autonomía, carga y versiones",
  "seoTitle": "BYD Dolphin Mini: autonomía, carga y precios en Argentina 2027",
  "date": "2027-01-15",
  "publishAt": "2027-01-15T10:00:00-03:00",
  "description": "Autonomía, carga y precios publicados del BYD Dolphin Mini en Argentina, con fuente y fecha.",
  "category": "Lanzamientos",
  "tags": ["BYD", "Dolphin Mini", "eléctricos"],
  "image": {
    "src": "/blog/byd-dolphin-mini-autonomia-carga/portada.webp",
    "alt": "BYD Dolphin Mini visto de frente en tres cuartos",
    "credit": "Imagen: BYD Argentina",
    "width": 1600,
    "height": 900
  },
  "sources": [
    { "title": "BYD Argentina — Dolphin Mini", "url": "https://www.byd.com/ar/car/dolphin-mini" }
  ],
  "sections": [
    {
      "heading": "Autonomía y carga",
      "paragraphs": ["Párrafo corto, con un [enlace a la ficha](/marcas/byd/dolphin-mini)."],
      "blocks": [
        {
          "type": "image",
          "src": "/blog/byd-dolphin-mini-autonomia-carga/cuerpo-1.webp",
          "alt": "Puerto de carga del BYD Dolphin Mini, visto de costado",
          "credit": "Imagen: BYD Argentina",
          "creditUrl": "https://www.byd.com/ar/car/dolphin-mini",
          "width": 1200,
          "height": 675
        }
      ]
    }
  ]
}
```

El `seoTitle` de arriba tiene 62 caracteres, sin contar ` | autoschinos.ar`. Empieza por `BYD`, marca del catálogo. Desde el 1/1/2027, hora de Córdoba, `seoTitle`, los 3 `tags` y la imagen del cuerpo son obligatorios. Si el post no trae `publishAt`, rige `date`.

## Índice, categorías y paginación

El índice `/blog` usa el title `Blog de Autos Chinos en Argentina: Lanzamientos, Precios y Novedades | autoschinos.ar`. La paginación del índice agrega ` · Página N` antes de ese sufijo. El H1 sigue siendo `Blog de autos chinos en Argentina` y el párrafo visible nombra lanzamientos, precios y novedades. La primera imagen no lleva `loading="lazy"`.

La home enlaza la nota `precios-mensuales` vigente desde el bloque de destacados. `/blog` usa el mismo ancla.

La miga de una nota es `Inicio › Blog › {Categoría} › {Post}`. La categoría es un enlace solo si esa categoría es indexable. El `BreadcrumbList` usa los mismos nombres. En el schema, el nivel de categoría lleva `item` con la URL absoluta cuando `/blog/categoria/{categoria}` responde 200, aunque la miga visible no sea enlace.

`/blog/categoria/{categoria}` responde 200 cuando hay al menos una nota ya publicada, sin `publishAt` futuro. El breadcrumb visible, la etiqueta de categoría y el listado enlazan esa URL solo si la categoría es indexable. Si hay menos de 3 notas, el nombre queda como texto, con la misma clase. Si no hay nota publicada, la categoría responde 404 y ese nivel no entra al BreadcrumbList. La página se indexa solo si tiene al menos 3 notas. Con menos, `noindex` y fuera del sitemap. Precios ya llega a 3. Novedades, Lanzamientos, Posventa y Consumo no. Comparativas y Guías de compra llegan a 3 con las notas del 20/12 y desde esa hora se indexan: el umbral sigue en 3. Tecnología arranca el 20/12 con una nota y queda en `noindex`.

La paginación es `/blog/page/2` (y `/blog/categoria/{categoria}/page/2`) con `<a href>`. La página 1 es la URL limpia. Cada página se canoniciza a sí misma, no a `/blog`, y entra al sitemap. `Pagination.tsx` no se usa para el blog.

## Schema de la nota

`BlogPosting` publica:

- `author` como `Organization`, con nombre `Autoschinos` y `url` del sitio.
- `publisher` como `Organization`, con `@id` `https://www.autoschinos.ar/#organization` y `logo` en `ImageObject`.
- `datePublished` y `dateModified` en ISO 8601 con `-03:00`.
- `image` absoluta, de al menos 1200 px.
- `mainEntityOfPage` con la URL canónica.
- `articleSection` igual a la categoría.

## Pie de la nota y fichas

- «Modelos mencionados»: tarjetas desde `relatedModels`. El enlace dice `Ver ficha del {Marca} {Modelo}`, sin repetir la marca si el modelo ya la trae. Sin precio.
- «Seguir leyendo»: 3 notas, primero de la misma categoría.
- En la ficha, «Notas sobre el {Marca} {Modelo}» lista el relevamiento mensual vigente y las notas cuyo `relatedModels` incluye ese id, o que la enlazan en el texto. El enlace va a `/blog/{slug}`.

## Post comparativo

Una nota que compara dos o tres modelos usa este mismo formato y la categoría `Comparativas`. El título nombra los modelos y el eje de la comparación: precio, motor, consumo o equipamiento. Cada modelo enlaza a su ficha con el ancla `{Marca} {Modelo}`, por ejemplo [Haval Jolion](/marcas/haval/jolion) y [Chery Tiggo 4 Pro](/marcas/chery/tiggo-4-pro). Si el nombre del modelo ya empieza con la marca, el ancla no la repite.

La comparación va en una tabla. Con dos modelos, la primera columna es el dato y las otras son un modelo cada una. Con tres, puede ser una fila por modelo. Solo entran cifras que ya publica la ficha o la fuente oficial, y la nota de la tabla dice la fecha.

```json
{
  "heading": "Haval Jolion y Chery Tiggo 4 Pro",
  "blocks": [
    {
      "type": "paragraph",
      "text": "La [Haval Jolion](/marcas/haval/jolion) y el [Chery Tiggo 4 Pro](/marcas/chery/tiggo-4-pro) están entre los SUV compactos chinos que se ofrecen en el país."
    },
    {
      "type": "table",
      "caption": "Datos publicados de cada modelo",
      "headers": ["Dato", "Haval Jolion", "Chery Tiggo 4 Pro"],
      "rows": [
        ["Motor", "1.5 turbo", "1.498 cm³ turbo"]
      ],
      "note": "Cifras tomadas de las fichas. Si hay precio, es el de la lista con su fecha."
    }
  ]
}
```

No se declara un ganador si la fuente no lo dice. No se comparan versiones que la ficha no distingue.
