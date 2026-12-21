# IndexNow (Bing y Yandex)

Hay dos avisos a IndexNow, los dos solo en producción:

1. **Deploy.** El postbuild compara el sitemap de este build con el que todavía está en línea y envía las URLs nuevas, las que cambiaron de `lastmod` y las que salieron del mapa.
2. **Cron horario.** A los 5 minutos de cada hora, `/api/indexnow` lee el sitemap vivo y envía solo las URLs cuyo `lastmod` cae en las últimas 2 horas. Así entran las notas con `publishAt`, que aparecen en el sitio sin un deploy.

Los preview no envían nada. El cron nunca manda el sitemap entero: hay un tope de 100 URLs por corrida, las de `lastmod` más reciente.

## Qué hay en el sitio

- Clave pública: `208da9a102e52aef431dc101d15ffc85`
- Archivo: `https://www.autoschinos.ar/208da9a102e52aef431dc101d15ffc85.txt`
- El archivo vive en `public/` y Next lo sirve en la raíz.

### Postbuild del deploy

Durante `npm run build`, Vercel ejecuta `postbuild` (`scripts/indexnow-deploy.ts`). Ese paso:

1. Sale sin enviar si `VERCEL_ENV` no es `production`.
2. Lee `https://www.autoschinos.ar/sitemap.xml` (el deploy anterior sigue publicado mientras corre el build).
3. Arma el sitemap de este build y compara `lastmod`.
4. Envía a `https://api.indexnow.org/indexnow` las URLs nuevas, las que cambiaron de fecha y las que salieron del mapa.
5. Si IndexNow o el sitemap anterior fallan, deja el error en el log del build y termina bien. El deploy no se cae por eso.

Se usa el diff contra el sitemap anterior, no `scripts/content-lastmod.ts`. El JSON de lastmod no incluye las notas del blog, la paginación, las categorías ni las etiquetas. El sitemap sí, y es lo que ven Bing y Yandex. El clon superficial de Vercel tampoco permite recalcular lastmod con `git log` en el build.

### Cron horario

`vercel.json` programa `5 * * * *` contra `/api/indexnow`. En cada corrida de producción:

1. Lee `https://www.autoschinos.ar/sitemap.xml`.
2. Elige las URLs con `lastmod` en las últimas 2 horas, hasta 100.
3. Si no hay ninguna, responde 200 con 0 URLs y no llama a IndexNow.
4. Si IndexNow falla, responde con el status de IndexNow y deja el error en los runtime logs.
5. Siempre loguea `IndexNow cron status=… urls=…`.

En preview o development el mismo endpoint responde 200 con `omitido: true` y no envía.

Una nota publicada a las 10:00 entra en las corridas de las 10:05 y, si el `lastmod` sigue dentro de la ventana, también en la de las 11:05. IndexNow admite ese reenvío acotado.

## Variables de entorno

El postbuild y el cron **funcionan sin** `CRON_SECRET` y sin `INDEXNOW_SUBMIT_TOKEN`. Esas variables no están cargadas en el proyecto de Vercel.

Si más adelante se carga `CRON_SECRET`, `/api/indexnow` exige `Authorization: Bearer <CRON_SECRET>` en producción. Si el header no coincide, responde 401. Vercel manda ese header solo en las invocaciones del cron. `INDEXNOW_SUBMIT_TOKEN` vale como alternativa cuando no hay `CRON_SECRET`. Ninguna de las dos es obligatoria: sin secreto, el cron corre igual y nunca responde 503.

`VERCEL_ENV` la pone Vercel. No hay que configurarla.

El plan Pro permite el cron cada hora. En Hobby un `5 * * * *` haría fallar el deploy.

## Pasos manuales del dueño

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
   - No hace falta cargar `CRON_SECRET` ni `INDEXNOW_SUBMIT_TOKEN` para el postbuild ni para el cron.  
   - Si se quiere cerrar el endpoint, cargar `CRON_SECRET` en Production y redeployar.  
   - Tras mergear a `main`, confirmar que el deployment de producción terminó en Ready, que el log del build muestra el postbuild de IndexNow y que en Schedules / Cron Jobs aparece `/api/indexnow` cada hora a los 5 minutos.  
   - En los runtime logs, cada corrida tiene que dejar `IndexNow cron status=… urls=…`.

5. **Reenvío manual de emergencia**  
   Si hace falta reenviar el sitemap completo, con el sitio ya en producción:

   ```bash
   npm run indexnow
   ```

   Eso no forma parte del deploy ni del cron.

## Qué no hace falta

- No pegar la clave de IndexNow en Vercel: es pública y ya está en el repo.
- No correr el aviso desde un preview.
- No hace falta un Deploy Hook.
