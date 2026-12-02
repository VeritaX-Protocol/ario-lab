# Ejercicio 03: los ids, cuál va on-chain y plantillas registradas

**Bloque:** consola | **Dificultad:** media | **Tiempo:** 2 a 3 h | **Depende de:** 02

| Ficha | |
|---|---|
| Piezas | ArFS, gateway del sandbox |
| Librería | `ardrive-core-js` |
| Red | Sandbox |
| ¿Se ve en ArDrive? | No aplica (ver 10) |

## Objetivo

- Distinguir Drive ID, Folder ID, File ID, id de metadatos e id de datos, y confirmar que el **id de datos** sirve como `templateId` (`bytes32` en EAS, `BytesN<32>` en Stellar).
- Simular el **registro de plantillas válidas** que consultará el visor, y los casos negativos de un `templateId` ajeno.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/03-ids/`)

- `datos-entrada.json` (ids del 02; si ya caducaron, volver a subir y anotarlo)
- `src/id.ts` (`idABytes32`, `bytes32AId`)
- `src/registro.ts` (registro simulado en memoria: `{ idDatos, entidad, hash, estado }` y `resolverPlantilla(id)`)
- `scripts/versionar.ts` (renombra, mueve y sube una nueva versión del archivo)
- `test/id.test.ts`, `test/registro.test.ts`

### Pasos

1. Tabular cada id: formato, largo y qué identifica.
2. Renombrar y mover el archivo. Comprobar qué ids cambian.
3. Subir una nueva versión con el mismo nombre. Comprobar qué pasa con el File ID, el id de metadatos y el id de datos.
4. Comprobar que el id de datos anterior sigue devolviendo el contenido anterior.
5. Si la librería permite ocultar archivos, ocultarlo y comprobar que el id de datos sigue sirviendo.
6. Implementar las conversiones a 32 bytes, validando largo y alfabeto, y rechazando entradas malformadas.
7. Pruebas de ida y vuelta con ids reales y casos inválidos.
8. **Registro simulado.** `resolverPlantilla(id)` devuelve una de tres respuestas: `registrada` (con entidad, hash y estado), `retirada` o `desconocida` (diseño genérico, **sin bloquear** la verificación). Probar:
   - un id con formato válido que **no está registrado**;
   - un id de **otra entidad** usado por una attestation de un tercero: el registro lo reconoce como de la entidad X, pero la comprobación del emisor es una pieza aparte (resolver o contrato). Dejarlo anotado como **responsabilidad de otra capa** y no resolverlo aquí;
   - una plantilla marcada como `retirada`.

## Criterio de éxito

- Queda demostrado qué id es estable respecto del contenido.
- Las conversiones pasan las pruebas, incluidos los casos inválidos, o se documenta por qué el id no mide 32 bytes.
- Los tres casos del registro simulado tienen prueba.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Qué pasaría con certificados antiguos si on-chain se guardara el File ID?
2. ¿Qué hace el visor si el `templateId` es inválido o no está registrado?
3. Si un tercero copia una plantilla pública y emite con su `templateId`, ¿qué capa lo detecta y qué muestra el verificador?

## Qué anotar

Tabla de ids, qué cambia en cada operación, la decisión sobre el campo on-chain y qué responsabilidades quedan en otras capas.
