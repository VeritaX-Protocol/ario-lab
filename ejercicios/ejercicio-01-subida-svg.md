# Ejercicio 01: subir un SVG y leerlo

**Bloque:** consola | **Dificultad:** baja | **Tiempo:** 1 a 2 h | **Depende de:** 00

## Objetivo

Subir una plantilla SVG de prueba con etiquetas, obtener su id y leerla de vuelta.

## Qué vas a entender

- Qué devuelve una subida (id, tamaño, costo) y cuánto tarda en estar disponible.
- Para qué sirven las etiquetas y cómo se busca por ellas.
- Que lo subido es permanente y público.

## Instrucciones para Claude Code

### Archivos a crear

- `resultados/01-subida-svg/datos-entrada.json` (copia de configuración del 00; anotar origen)
- `resultados/01-subida-svg/plantilla-ejemplo.svg` (inventada, pequeña, con 3 variables: `{{titulo}}`, `{{entidad}}`, `{{fecha}}`; **sin datos personales**)
- `resultados/01-subida-svg/scripts/subir.ts`
- `resultados/01-subida-svg/scripts/leer.ts`
- `resultados/01-subida-svg/scripts/buscar.ts`

### Pasos

1. Mostrar el SVG al usuario y **pedir confirmación** antes de subirlo.
2. Subir con etiquetas: `Content-Type: image/svg+xml`, `App-Name`, `Kind: certificate-template`, `Template-Version`. Verificar los nombres de etiquetas recomendados.
3. Guardar en un archivo de salida el id, el tamaño y el costo reportado.
4. Leer el SVG por el id y comparar byte a byte con el original.
5. Buscar la plantilla por etiqueta con la consulta GraphQL del gateway y comprobar que aparece.

## Criterio de éxito

- El SVG leído es idéntico al subido.
- La búsqueda por etiquetas lo encuentra, y se anota cuánto tardó en aparecer.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Qué pasa si subo la misma plantilla dos veces? ¿Genera el mismo id?
2. ¿Qué etiquetas necesitaría el catálogo de "diseños previos" para buscar por entidad o por schema?
3. ¿Qué significa para el producto que la subida no se pueda borrar?

## Qué anotar

Id obtenido, tiempos de disponibilidad, etiquetas usadas y si subir lo mismo dos veces repite el id.
