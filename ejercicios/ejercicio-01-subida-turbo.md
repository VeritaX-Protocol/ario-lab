# Ejercicio 01: subida directa con Turbo (el contraste)

**Bloque:** consola | **Dificultad:** baja | **Tiempo:** 1 a 2 h | **Depende de:** 00

| Ficha | |
|---|---|
| Piezas | Turbo, gateway del sandbox |
| Librería | `@ardrive/turbo-sdk` |
| Red | Sandbox |
| ¿Se ve en ArDrive? | **No se espera:** no se crean datos ArFS |

## Objetivo

Subir un SVG con Turbo "a secas" para entender qué es el transporte y qué le falta para ser un archivo de ArDrive. **No es el camino del producto.**

## Qué vas a entender

- Qué devuelve una subida y cómo se lee por id.
- Para qué sirven las etiquetas.
- Que tener un id no es lo mismo que tener un archivo en ArDrive.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/01-subida-turbo/`)

- `plantilla-ejemplo.svg` (inventada, con `{{titulo}}`, `{{entidad}}`, `{{fecha}}`; sin datos personales)
- `scripts/subir.ts`, `scripts/leer.ts`, `scripts/etiquetas.ts`

### Pasos

1. Pasar por la guarda de red.
2. Mostrar el SVG al usuario y pedir confirmación.
3. Subir con `Content-Type: image/svg+xml` y una etiqueta propia del laboratorio.
4. Leer por id desde el gateway del sandbox y comparar byte a byte.
5. Consultar por GraphQL las etiquetas del item y confirmar que **no** tiene las de ArFS (`Drive-Id`, `File-Id`, `Entity-Type`, etc.; verificar los nombres en la especificación ArFS).
6. Subir el mismo archivo dos veces y comparar los ids.

## Criterio de éxito

- El contenido leído es idéntico al subido.
- Queda documentado qué etiquetas faltan para que sea un archivo ArFS.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Qué sabe Turbo sobre carpetas y nombres de archivo?
2. ¿Por qué ArDrive no podría listar este item en una unidad?
3. ¿Cuándo dejará de estar disponible este id?

## Qué anotar

Id, tiempo hasta poder leerlo, etiquetas presentes y ausentes, y el resultado de subirlo dos veces.
