# Ejercicio 02: costos por tamaño

**Bloque:** consola | **Dificultad:** media | **Tiempo:** 2 a 3 h | **Depende de:** 00, 01

## Objetivo

Medir cuánto cuesta subir una plantilla según su tamaño, hallar dónde termina lo gratuito y producir una regla fija de créditos y de tamaño máximo.

## Qué vas a entender

- Cuál es el umbral gratuito real y bajo qué condiciones aplica.
- Cómo crece el costo con el tamaño y en qué moneda se cobra.
- Cómo calcular de antemano cuántos créditos cobrar a la entidad.

## Instrucciones para Claude Code

### Archivos a crear

- `resultados/02-costos-tamano/scripts/generar-svg.ts` (genera SVG de prueba válidos de tamaños dados)
- `resultados/02-costos-tamano/scripts/medir.ts`
- `resultados/02-costos-tamano/scripts/informe.ts`
- `resultados/02-costos-tamano/parametros.json` (precio de cambio y margen editables)
- `resultados/02-costos-tamano/resultados.json` (salida) e `informe.md` (tabla legible)

### Tamaños a medir

Aproximadamente 20, 50, 100, 150, 200, 300 y 500 KB. La página de precios declara gratis lo que pese **menos de 105 KiB** (ver `LEEME.md`), así que incluir también 100 KiB, 104 KiB, 105 KiB y 106 KiB para hallar el borde exacto y ver si las etiquetas cuentan en el tamaño.

### Pasos

1. **Cotizar antes de subir** con la función de precio del SDK, para cada tamaño, y guardar la cotización.
2. Subir solo si la cotización cabe en el tope de gasto del 00 (**pedir confirmación** antes de gastar créditos reales).
3. Comparar el costo cotizado con el cobrado y con el saldo antes y después.
4. Medir con y sin etiquetas, para ver cuánto pesan en el costo.
5. Repetir la cotización en otro momento para estimar la variación del precio.
6. Calcular la fórmula: `créditos = cotización × (1 + margen)` con el margen por variación de precio y de tipo de cambio, parametrizado.
7. Probar el efecto de optimizar el SVG (quitar metadatos, redondear coordenadas) sobre el tamaño y el costo.

## Criterio de éxito

- Una tabla tamaño → costo con fecha, moneda, tipo de cambio y versión del servicio.
- Se declara el umbral gratuito real y su condición, o que no existe.
- Se propone un tope de tamaño por plantilla y la fórmula de créditos, ambos como parámetros.
- El informe declara qué datos cambian con el tiempo y deben revisarse antes de fijar precios.

## Preguntas de comprensión

1. ¿Qué parte del costo depende del tamaño y cuál es fija por subida?
2. ¿Cuánto margen cubre razonablemente la variación del precio?
3. ¿Conviene subir las fuentes e imágenes como items aparte y reutilizarlas entre plantillas?

## Qué anotar

Umbral gratuito, precio por MiB, margen propuesto, tope de tamaño y el ahorro de optimizar el SVG.
