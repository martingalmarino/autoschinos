# Artículos del blog — borrador de formato

Este archivo es un borrador. No reemplaza a `FORMATO.md`. Las notas ya publicadas siguen siendo válidas: `paragraphs` y los bloques `paragraph`, `subheading`, `list` y `table` no cambian.

Cuando este borrador se apruebe, se copia sobre `FORMATO.md`. Hasta ese momento, Redacción no agrega los bloques nuevos a una nota que ya sale en `/blog`. El parser ya los acepta. En `/blog` se ven con el estilo actual. En `/propuesta-blog` se ven con la plantilla nueva.

## Lo que ya vale

Un archivo por artículo:

`src/data/blog/posts/{slug}.json`

El nombre del archivo es el `slug`.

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

`date` es `YYYY-MM-DD`. `sources` puede ser `[]`. Hace falta al menos una sección, con `paragraphs`, `blocks` o los dos. Si están los dos, primero van los párrafos y después los bloques.

`image` es obligatorio y el archivo tiene que estar en `public`. Extensiones: `.webp`, `.jpg`, `.jpeg`. `alt` en español. `credit` corto, por ejemplo `Imagen: BAIC Argentina`. `width` y `height` son los píxeles reales. La portada tiene que medir al menos 1200 px de ancho: el schema publica esa URL absoluta como `ImageObject`.

### Enlaces y redacción

Se escribe `[texto visible](url)`. El texto es un ancla. La URL no se muestra.

- `https://www.autoschinos.ar/ruta`, `https://autoschinos.ar/ruta` y una ruta `/ruta` enlazan adentro.
- Cualquier otra URL `http://` o `https://` enlaza afuera, en una pestaña nueva.
- El punto o la coma queda fuera del enlace.
- La ficha se enlaza con el ancla `{Marca} {Modelo}`, por ejemplo `[BAIC X55 II](/marcas/baic/x55-ii)`. La página de marca, con el nombre de la marca: `[BAIC](/marcas/baic)`. La URL no es el ancla.

Párrafos cortos. Los precios van en una tabla, con columnas `Modelo`, `Versión`, `Precio (US$)` y `Tipo de precio`. La nota de la tabla dice la fuente, la fecha y qué no incluye el importe.

## Campos nuevos, todos opcionales

```json
{
  "author": "Martín Galmarino",
  "series": "precios-mensual",
  "updated": "2026-12-17",
  "relatedModels": ["baic-x55-ii-2025", "haval-h6-2025"]
}
```

- `author`: firma visible. El schema la publica como `Person` con `url` a `/acerca-de`. Si falta, la firma es Martín Galmarino, que es quien opera el sitio según esa página. No se usa `Organization`.
- `series`: `precios-mensual`, `radar` o `balance-anual`. Pone el chip del formato en la tarjeta y en la nota. No reemplaza a `category`.
- `updated`: `YYYY-MM-DD`, solo si la nota se corrigió después de `date`. Pasa a `dateModified` en ISO 8601 con zona `-03:00`. Si falta, `dateModified` es `date` con la misma zona. La página muestra la fecha de publicación y, si hay `updated`, la de actualización.
- `relatedModels`: ids del catálogo (`haval-h6-2025`, no el slug de la URL). Alimenta el bloque «Modelos mencionados» al pie. Si un id no tiene ficha que responda 200, esa tarjeta no se muestra. Si el campo no está, el preview arma las tarjetas con los enlaces `/marcas/{marca}/{modelo}` del texto.

Categorías en uso: `Novedades`, `Lanzamientos`, `Precios`. Una nota puede ser `Precios` y, además, `precios-mensual`.

Cómo se reparte la semana:

| Día | Qué suele salir | `series` | `category` |
| --- | --- | --- | --- |
| Lunes | Precios, ficha o lanzamiento con número | `precios-mensual` solo en la nota mensual | `Precios` o `Lanzamientos` |
| Miércoles | Radar de novedades | `radar` | `Novedades` |
| Viernes | Lanzamiento, acuerdo o seguimiento | — | `Lanzamientos` o `Novedades` |
| Diciembre | Balance del año | `balance-anual` | `Novedades` o `Precios` |

La nota de noviembre de 2026 es `precios-mensual`. Cada mes tiene su propia URL (`/blog/precios-autos-chinos-argentina-{mes}-{año}`). No se reescribe el mes anterior en la misma dirección: el post de noviembre es el que citan los asistentes. La nota enlaza el mes anterior y el siguiente cuando esas notas existen.

La URL de una nota sigue siendo `/blog/{slug}`. Si un slug cambia, la anterior responde 301. El preview vive en `/propuesta-blog` y no reemplaza esas URLs.

## Bloques nuevos

Un bloque sigue siendo un objeto con `type`. A los cuatro de siempre se suman tres.

### `keyfacts`

Caja de datos clave, arriba del cuerpo o dentro de una sección. Cuatro ítems alcanzan. El valor acepta enlaces.

```json
{
  "type": "keyfacts",
  "title": "Datos clave",
  "items": [
    { "label": "Consulta", "value": "16 de noviembre de 2026" },
    { "label": "Moneda", "value": "Dólares, como informa cada marca" },
    { "label": "Al comprar", "value": "El valor final se confirma en el concesionario" }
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
    { "brand": "chery", "model": "tiggo-4-pro" },
    { "brand": "baic", "model": "x55-ii" }
  ]
}
```

`brand` y `model` son los slugs de `/marcas/{brand}/{model}`. Si esa ficha no existe, no se muestra la tarjeta. No se inventa una ficha para un modelo que el catálogo no tiene (hoy, por ejemplo, Geely EX5, Geely ICON, BYD Ti7 o Kaiyi X3 Pro).

La plantilla nueva también arma fichas con los enlaces `/marcas/{marca}/{modelo}` que ya están en el texto, y no repite las que Redacción puso en este bloque.

### `table`, en la plantilla nueva

El JSON no cambia. En la propuesta, la columna cuyo encabezado contiene «Precio» se numera en tabular figures. En pantallas chicas cada fila se apila: el encabezado pasa a ser la etiqueta de la celda, sin scroll horizontal.

## Ejemplo corto de una nota nueva

```json
{
  "slug": "ejemplo-radar",
  "title": "Título",
  "date": "2026-12-17",
  "description": "Resumen.",
  "category": "Novedades",
  "series": "radar",
  "author": "Martín Galmarino",
  "relatedModels": ["baic-x55-ii-2025"],
  "image": {
    "src": "/blog/ejemplo-radar/portada.webp",
    "alt": "Descripción",
    "credit": "Imagen: Marca",
    "width": 1600,
    "height": 900
  },
  "sources": [],
  "sections": [
    {
      "heading": "Qué pasó",
      "blocks": [
        { "type": "keyfacts", "items": [{ "label": "Fecha", "value": "17 de diciembre de 2026" }] },
        { "type": "paragraph", "text": "La ficha del [BAIC X55 II](/marcas/baic/x55-ii) está en el catálogo. La gama está en [BAIC](/marcas/baic)." },
        { "type": "models", "items": [{ "brand": "baic", "model": "x55-ii" }] }
      ]
    }
  ]
}
```

## Índice, categorías y paginación

El índice `/blog` usa el title `Blog de Autos Chinos en Argentina: Lanzamientos, Precios y Novedades`, el H1 `Blog de autos chinos en Argentina` y un párrafo que nombra lanzamientos, precios y novedades. La primera imagen no lleva `loading="lazy"`.

La home y `/blog` enlazan la nota `precios-mensual` vigente con el ancla `precios de autos chinos en Argentina {mes} {año}`.

La miga de una nota es `Inicio › Blog › {Categoría} › {Post}`. La categoría es un enlace. El `BreadcrumbList` usa los mismos nombres y las mismas URLs.

`/blog/categoria/{categoria}` se indexa solo si tiene al menos 3 notas. Con menos, `noindex` y fuera del sitemap. Hoy Precios llega a 3; Novedades y Lanzamientos, no.

Cuando el índice no entre en una página, la paginación es `/blog/page/2` con `<a href>`. Cada página se canoniciza a sí misma, no a `/blog`, y entra al sitemap solo si es canónica. El `Pagination.tsx` del catálogo, que es cliente y no tiene `href`, no se usa para el blog.

## Schema de la nota

`BlogPosting` publica:

- `author` como `Person`, con nombre y `url` de `/acerca-de`.
- `publisher` como `Organization`, con `@id` `https://www.autoschinos.ar/#organization` y `logo` en `ImageObject`.
- `datePublished` y `dateModified` en ISO 8601 con `-03:00`.
- `image` absoluta, de al menos 1200 px.
- `mainEntityOfPage` con la URL canónica.
- `articleSection` igual a la categoría.

## Pie de la nota y fichas

- «Modelos mencionados»: tarjetas desde `relatedModels`. El enlace dice `Ver ficha del {Marca} {Modelo}`. Sin precio.
- «Seguir leyendo»: 3 notas, primero de la misma categoría.
- En la ficha, «Notas sobre el {Marca} {Modelo}» lista las notas cuyo `relatedModels` incluye ese id, o que la enlazan en el texto. El enlace va a `/blog/{slug}`.
