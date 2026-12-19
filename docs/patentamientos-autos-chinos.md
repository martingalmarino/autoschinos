# Actualizar /patentamientos-autos-chinos

La página lee `src/data/patentamientos-chinos.json`. No consulta el CSV de la DNRPA en runtime.

## Cada mes

1. Esperar a que datos.jus.gob.ar publique el CSV del mes anterior, o el ZIP anual actualizado.
2. Correr:

```bash
npx tsx scripts/patentamientos-dnrpa.ts
```

El script:
- lee la API CKAN del dataset «Inscripciones iniciales de autos»;
- baja el ZIP del año y, si existe, el CSV mensual más nuevo;
- cuenta filas, sin deduplicar cotitulares;
- deja autos y comerciales livianos (pick-ups, furgones y utilitarios);
- aplica la lista cerrada de marcas chinas;
- verifica que las fichas enlazadas respondan 200 y, si alguna deja de responder, saca el enlace;
- escribe el JSON con el mes, la fecha de publicación del dataset y la fecha de consulta, en hora de Córdoba.

3. Revisar que el último mes y el acumulado cierren con el CSV.
4. Correr `npm test`, `npx tsc --noEmit`, `npm run lint` y `npm run build`.
5. Hacer el commit con `TZ=America/Argentina/Cordoba`, para que la fecha quede en `-03:00`. Después regenerar el lastmod y revisar que `src/data/content-lastmod.json` no tenga fechas en `+00:00`:

```bash
TZ=America/Argentina/Cordoba npm run lastmod
```

6. Si la DNRPA corrige un mes ya publicado, volver a correr el script: recalcula toda la serie del año.

## Recorte

- Marcas: lista cerrada de `src/lib/patentamientos-conteo.ts`. Si aparece una marca nueva, se revisa a mano antes de sumarla.
- Tipos: SEDAN*, RURAL*, TODO TERRENO, FAMILIAR, CONVERTIBLE, DESCAPOTABLE, PHAETON, PICK-UP*, FURGON* y UTILITARIO.
- Coupés de pasajeros: `COUPE` y las variantes cuya descripción empieza con `COUPE ` (`COUPE ROADSTER`, `COUPE CONVERTIBLE`, `COUPE SEDAN 2 PUERTAS`, `COUPE SPORT`) más `MICROCOUPE`. En 2026 esas variantes son inscripciones de auto clásico, de uso privado.
- El denominador de la participación usa el mismo filtro.
- Quedan afuera camiones, chasis, buses, remolques y cuadriciclos.
- El acumulado enero–noviembre de 2026 da 486.561. La tabla de la metodología suma 486.560 porque febrero figura en 39.148 y el CSV de ese mes tiene 39.149: la unidad de más es un `MICROCOUPE` del 6 de febrero, inscripción inicial de auto clásico, origen nacional, año 1960, uso privado, marca `SIN ESPECIFICACION`. Enero ya incluye su propio `MICROCOUPE` en los 62.646 de la metodología. Como es un auto de pasajeros, febrero queda en 39.149 y el acumulado en 486.561. La participación acumulada sigue en 10,3 %.
