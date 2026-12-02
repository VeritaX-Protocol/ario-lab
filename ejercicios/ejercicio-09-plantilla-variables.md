# Ejercicio 09: plantilla con variables, vista previa y PDF

**Bloque:** consola + navegador mínimo | **Dificultad:** media | **Tiempo:** 3 a 4 h | **Depende de:** 08

| Ficha | |
|---|---|
| Piezas | Ninguna de Arweave |
| Librería | PDF (se elige con el usuario) |
| Red | Sin red |
| ¿Se ve en ArDrive? | No aplica |

## Objetivo

Validar que las variables de una plantilla corresponden una a una con los campos del schema, generar una vista previa con datos de ejemplo y producir el PDF en el navegador. No gasta créditos.

## Qué vas a entender

- Cómo declarar las variables de una plantilla y validarlas contra un schema.
- Cómo rellenar el SVG sin permitir inyección desde los valores.
- Cómo se genera el PDF en el navegador, sin pasar los datos personales por más servidores.

## Instrucciones para Claude Code

### Archivos a crear

- `resultados/09-plantilla-variables/datos-entrada.json` (schema de ejemplo con campos, p. ej. `curso`, `entidad`, `fecha`, `horas`, más `nombre` y `cedula` como datos de la base; **todo inventado**)
- `resultados/09-plantilla-variables/src/variables.ts` (extraer `{{campo}}` y validar contra el schema)
- `resultados/09-plantilla-variables/src/rellenar.ts` (sustituir con escape XML)
- `resultados/09-plantilla-variables/scripts/vista-previa.ts`
- `resultados/09-plantilla-variables/test/*.test.ts`

### Antes de empezar

**Pregunta al usuario qué librería usar** para el PDF (o si basta con imprimir a PDF desde el navegador con CSS de impresión). No instales nada sin responder.

### Pasos

1. Definir el manifiesto: lista de variables de la plantilla y de cuáles vienen de la attestation (públicas) y cuáles de la base de datos (nombre y cédula, solo tras validar).
2. Validar: toda variable de la plantilla existe en el schema o en la base, y se avisa de campos del schema no usados. Una variable desconocida rechaza la plantilla.
3. Rellenar con escape de caracteres especiales de XML. Probar valores con `<`, `&`, comillas y texto largo.
4. Vista previa con datos de ejemplo, **antes** de aceptar una plantilla. Mostrar qué variables se usaron.
5. Variante sin nombre ni cédula (la vista del QR): esas variables se sustituyen por un texto neutro o se ocultan, sin dejar el placeholder a la vista.
6. Generar el PDF en el navegador con la opción elegida, y comprobar que incluye el QR o el espacio previsto, sin datos personales en la plantilla original.
7. Medir el tamaño del PDF resultante y el tiempo de generación.
8. **Estados de la vista pública (simulados, sin red).** Con un dato de entrada que diga `estado` (`vigente`, `anulado`, `emisor-no-reconocido`, `plantilla-desconocida`), mostrar el banner correspondiente. Comprobar que:
   - `emisor-no-reconocido` se ve **claramente distinto** de `vigente`, aunque el diseño sea idéntico: un tercero puede copiar la plantilla pública, pero no aparecer en la lista de emisores autorizados;
   - `plantilla-desconocida` usa un diseño genérico y **no bloquea** la verificación ("no encontrado" no significa "falso");
   - el dominio de verificación aparece en la vista (el QR debe llevar al dominio oficial).
   Cómo se decide cada estado (resolver, contrato, base de datos) **no se resuelve aquí**.

## Criterio de éxito

- Una plantilla con variable desconocida se rechaza con un mensaje claro.
- Los valores con caracteres especiales no rompen ni inyectan nada en el SVG.
- La vista del QR no muestra nombre ni cédula, y la vista completa sí.
- El PDF se genera en el navegador.
- Los cuatro estados de la vista pública se distinguen a simple vista.
- `npx tsc --noEmit` y las pruebas pasan.

## Preguntas de comprensión

1. ¿Qué variables deben considerarse sensibles y quién decide cuáles?
2. ¿Qué pasa con textos largos que no caben en el diseño?
3. ¿Quién ve la vista previa y en qué momento del flujo de la entidad?

## Qué anotar

Forma del manifiesto, opción elegida para el PDF, tamaño del PDF y cómo se resolvió el texto largo.
