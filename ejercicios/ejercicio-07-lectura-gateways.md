# Ejercicio 07: lectura, gateways, hash y caché

**Bloque:** consola | **Dificultad:** media | **Tiempo:** 2 a 3 h | **Depende de:** 02, 03

| Ficha | |
|---|---|
| Piezas | Gateways ar.io |
| Librería | Wayfinder (verificar el paquete vigente en docs.ar.io) |
| Red | Sandbox |
| ¿Se ve en ArDrive? | No aplica: el visor lee por id, sin pasar por la app de ArDrive |

## Objetivo

Cargar una plantilla por su id de datos con respaldo entre gateways, verificar su integridad y guardarla en caché.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/07-lectura-gateways/`)

- `datos-entrada.json` (id de datos y SHA-256 de la plantilla; origen anotado)
- `src/leer.ts` (`leerPlantilla(id)`), `scripts/medir.ts`, `test/leer.test.ts`

### Pasos

1. Revisar qué ofrece Wayfinder: selección de gateway, failover y verificación. Usarlo en lo que cubra y no reimplementarlo.
2. El sandbox tiene un solo gateway: probar el failover con **gateways simulados** (caído, lento y con contenido alterado).
3. Anotar que el sandbox responde `x-ar-io-verified: false`, por lo que la verificación propia de la red no se puede validar allí.
4. Verificar siempre el SHA-256 contra el esperado y rechazar si no coincide.
5. Tiempo máximo por intento y límite de tamaño de la respuesta.
6. Caché local por id de datos (el contenido de ese id no cambia).

## Criterio de éxito

- Con el primer gateway caído, la lectura se completa con otro.
- Un contenido alterado o demasiado grande se rechaza.
- La segunda lectura sale de la caché, sin red.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Qué pasa con los certificados emitidos si desaparece un gateway?
2. ¿Dónde viviría la caché en producción?
3. ¿Quién guarda el hash esperado: la cadena o la base de datos?

## Qué anotar

Qué cubre Wayfinder, latencias, fallos y dónde debe vivir el hash.
