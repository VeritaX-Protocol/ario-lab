# Ejercicio 06: aislamiento entre entidades

**Bloque:** consola | **Dificultad:** media | **Tiempo:** 2 a 3 h | **Depende de:** 02, 05

| Ficha | |
|---|---|
| Piezas | Turbo, ArFS |
| Librería | `ardrive-core-js`, `@ardrive/turbo-sdk` |
| Red | Sandbox |
| ¿Se ve en ArDrive? | No aplica (ver 10) |

## Objetivo

Demostrar que cada entidad paga **solo sus diseños** y administra **solo su unidad**, usando una wallet de Arweave por entidad.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/06-aislamiento/`)

- `src/entidades.ts` (de una entidad a su wallet, sin llaves en el código)
- `scripts/escenarios.ts`, `test/entidades.test.ts`, `custodia.md`

### Escenarios

1. A sube una plantilla: solo cambia el saldo o el cupo de A.
2. B intenta escribir en la unidad de A. Comprobar qué rechaza la librería, qué el servicio y **qué considera válido quien lee la unidad** (el propietario).
3. Saldo y cupo agotados: error claro, sin pagar con otra wallet.
4. La aplicación pide subir para B usando por error la wallet de A: el código debe impedirlo.
5. Ambos comparten el mismo origen de red: observar el efecto del cupo por IP.
6. A y B usan el mismo SVG: comprobar que cada uno tiene su propio archivo.

> El cupo gratis puede impedir llegar a "saldo insuficiente" con archivos pequeños. Usa un tamaño mayor que el gratuito.

### Custodia (documento `custodia.md`)

Comparar las dos opciones de la decisión pendiente, sin decidir:

- **La entidad entra a ArDrive** con su llave: qué se le entrega, cómo se recupera y qué puede hacer fuera de la plataforma (subir, renombrar, ocultar).
- **Solo la plataforma custodia:** cómo se cifran las llaves, quién puede usarlas, respaldo y rotación. Nota: la identidad en Arweave es la dirección, así que cambiar de llave implica otra dirección.

### Créditos compartidos (solo investigación)

No son el camino principal: requieren `paidBy` y no se encontró soporte en `ardrive-core-js` 5.1.1. Confirmarlo en la versión instalada y anotarlo.

## Criterio de éxito

- Cada escenario tiene resultado observado y la capa que lo protege (librería, servicio, protocolo o tu código).
- Queda claro qué aislamiento **no** da la infraestructura y debe imponer la plataforma.
- `npx tsc --noEmit` y las pruebas pasan.

## Preguntas de comprensión

1. ¿Qué impide que la plataforma, si custodia las llaves, use el saldo equivocado?
2. ¿Qué pasa si se filtra la llave de una entidad?
3. ¿Qué opción de custodia recomiendas y por qué?

## Qué anotar

Resultados por escenario y recomendación de custodia para que el usuario decida.
