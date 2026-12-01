# Ejercicio 03: los ids y cuál va on-chain

**Bloque:** consola | **Dificultad:** media | **Tiempo:** 2 h | **Depende de:** 02

| Ficha | |
|---|---|
| Piezas | ArFS, gateway del sandbox |
| Librería | `ardrive-core-js` |
| Red | Sandbox |
| ¿Se ve en ArDrive? | No aplica (ver 10) |

## Objetivo

Distinguir Drive ID, Folder ID, File ID, id de metadatos e id de datos, y confirmar que el **id de datos** sirve como `templateId` (`bytes32` en EAS, `BytesN<32>` en Stellar).

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/03-ids/`)

- `datos-entrada.json` (ids del 02; si ya caducaron, volver a subir y anotarlo)
- `src/id.ts` (`idABytes32`, `bytes32AId`)
- `scripts/versionar.ts` (renombra, mueve y sube una nueva versión del archivo)
- `test/id.test.ts`

### Pasos

1. Tabular cada id: formato, largo y qué identifica.
2. Renombrar y mover el archivo. Comprobar qué ids cambian.
3. Subir una nueva versión con el mismo nombre. Comprobar qué pasa con el File ID, el id de metadatos y el id de datos.
4. Comprobar que el id de datos anterior sigue devolviendo el contenido anterior.
5. Si la librería permite ocultar archivos, ocultarlo y comprobar que el id de datos sigue sirviendo.
6. Implementar las conversiones a 32 bytes, validando largo y alfabeto, y rechazando entradas malformadas.
7. Pruebas de ida y vuelta con ids reales y casos inválidos.

## Criterio de éxito

- Queda demostrado qué id es estable respecto del contenido.
- Las conversiones pasan las pruebas, incluidos los casos inválidos, o se documenta por qué el id no mide 32 bytes.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Qué pasaría con certificados antiguos si on-chain se guardara el File ID?
2. ¿Qué hace el visor si el `templateId` es inválido o no está registrado?
3. ¿Qué riesgo hay si alguien emite directo en la cadena con un id arbitrario?

## Qué anotar

Tabla de ids, qué cambia en cada operación y la decisión sobre el campo on-chain.
