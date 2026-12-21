# IndexNow (Bing y Yandex)

Cada deploy a producción avisa a IndexNow solo las URLs cuyo `lastmod` cambió respecto del sitemap que todavía está en línea. Los preview no envían nada.

## Qué hay en el sitio

- Clave pública: `208da9a102e52aef431dc101d15ffc85`
- Archivo: `https://www.autoschinos.ar/208da9a102e52aef431dc101d15ffc85.txt`
- El archivo vive en `public/` y Next lo sirve en la raíz.

Durante `npm run build`, Vercel ejecuta `postbuild` (`scripts/indexnow-deploy.ts`). Ese paso:

1. Sale sin enviar si `VERCEL_ENV` no es `production`.
2. Lee `https://www.autoschinos.ar/sitemap.xml` (el deploy anterior sigue publicado mientras corre el build).
3. Arma el sitemap de este build y compara `lastmod`.
4. Envía a `https://api.indexnow.org/indexnow` las URLs nuevas, las que cambiaron de fecha y las que salieron del mapa.
5. Si IndexNow o el sitemap anterior fallan, deja el error en el log del build y termina bien. El deploy no se cae por eso.

Se usa el diff contra el sitemap anterior, no `scripts/content-lastmod.ts`. El JSON de lastmod no incluye las notas del blog, la paginación, las categorías ni las etiquetas. El sitemap sí, y es lo que ven Bing y Yandex. El clon superficial de Vercel tampoco permite recalcular lastmod con `git log` en el build.

El cron diario que reenviaba el sitemap entero se sacó: IndexNow pide avisar cambios, no repetir URLs iguales.

## Variables de entorno

El aviso del deploy **no usa** `CRON_SECRET` ni `INDEXNOW_SUBMIT_TOKEN`. Esas variables no están cargadas en el proyecto de Vercel; el endpoint `/api/indexnow` respondía 503 por eso.

No hace falta crearlas para que el postbuild funcione. Si más adelante se cargan, `/api/indexnow` deja de responder 503 en producción cuando llega `Authorization: Bearer …`, y sigue sin reenviar el sitemap entero.

`VERCEL_ENV` la pone Vercel. No hay que configurarla.

## Pasos manuales del dueño

Nada de esto está hecho en este cambio. Hay que hacerlo a mano:

1. **Confirmar la clave en producción**  
   Abrir `https://www.autoschinos.ar/208da9a102e52aef431dc101d15ffc85.txt` y verificar que el cuerpo sea exactamente `208da9a102e52aef431dc101d15ffc85`.

2. **Bing Webmaster Tools**  
   - Entrar a [https://www.bing.com/webmasters](https://www.bing.com/webmasters).  
   - Agregar o verificar la propiedad `https://www.autoschinos.ar` si todavía no está verificada (DNS, archivo XML o meta tag).  
   - Enviar el sitemap `https://www.autoschinos.ar/sitemap.xml` si no está enviado.  
   - Después del primer deploy a producción con este cambio, revisar el informe de IndexNow y la cobertura.

3. **Yandex Webmaster** (opcional, IndexNow comparte el aviso)  
   - Entrar a [https://webmaster.yandex.com](https://webmaster.yandex.com).  
   - Verificar `https://www.autoschinos.ar` si se quiere ver el diagnóstico ahí.  
   - Enviar el mismo sitemap.

4. **Vercel**  
   - No hace falta cargar `CRON_SECRET` ni `INDEXNOW_SUBMIT_TOKEN` para el aviso del deploy.  
   - No hace falta un Deploy Hook.  
   - Tras mergear a `main`, confirmar que el deployment de producción terminó en Ready y que el log del build muestra `IndexNow … URLs cambiadas` o `IndexNow: no hay URLs cambiadas`.

5. **Reenvío manual de emergencia**  
   Si hace falta reenviar el sitemap completo, con el sitio ya en producción:

   ```bash
   npm run indexnow
   ```

   Eso no forma parte del deploy.

## Qué no hace falta

- No configurar un cron.
- No pegar la clave de IndexNow en Vercel: es pública y ya está en el repo.
- No correr el aviso desde un preview.
