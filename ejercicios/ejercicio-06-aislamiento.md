# Ejercicio 06: registro en el servidor y aislamiento entre entidades

**Bloque:** consola | **Dificultad:** media | **Tiempo:** 3 h | **Depende de:** 02, 05

| Ficha | |
|---|---|
| Piezas | Gateway del sandbox, ArFS |
| Librería | `ardrive-core-js` (lectura), `@ardrive/turbo-sdk` |
| Red | Sandbox |
| ¿Se ve en ArDrive? | No aplica (ver 10) |

## Objetivo

Con la subida firmada por la entidad en su navegador, demostrar lo que **sí** hace el servidor: verificar y **registrar** el id de datos de cada plantilla, y garantizar que una entidad no pueda ver ni usar las plantillas de otra **a través de nuestro sistema**. El servidor no tiene llaves.

## Qué vas a entender

- Qué puede comprobar el servidor sin firmar nada: que el id existe, quién lo firmó, su tamaño, su tipo y su hash.
- Que el aislamiento entre entidades lo impone la plataforma, no el almacenamiento (Arweave es público por id).
- Qué pasa cuando la entidad pierde su llave.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/06-aislamiento/`)

- `src/registro.ts` (registrar una plantilla recibida: `{ entidad, idDatos, billetera }`)
- `src/acceso.ts` (funciones que reciben siempre la **entidad que consulta**)
- `scripts/escenarios.ts`, `test/registro.test.ts`, `test/acceso.test.ts`, `limites.md`

No se crea un servidor HTTP: bastan funciones y pruebas.

### Registro, paso a paso

1. La entidad A sube una plantilla (como en el 02). El servidor recibe solo `{ idDatos, billetera }`.
2. El servidor lee el item desde el gateway y comprueba: existe, tamaño dentro del tope, tipo `image/svg+xml`, hash SHA-256 calculado por él y **dueño del item = billetera declarada por la entidad**.
3. Registra `{ entidad, idDatos, hash, billetera, estado }`.
4. Casos negativos: id inexistente, tamaño excedido, tipo distinto, dueño distinto de la billetera de la entidad, y un id ya registrado por otra entidad (¿se acepta? Documentar la decisión: es público, así que probablemente sí, pero queda a nombre de quien lo registró primero).

### Aislamiento

1. A y B registran plantillas. Probar que `listar(entidadA)` nunca devuelve las de B, ni `obtener(entidadA, idDeB)`.
2. Probar que una función sin entidad no compila o falla de forma explícita.
3. B intenta escribir en la unidad de A en el sandbox. Anotar qué rechaza la librería, qué el servicio y qué considera válido quien lee la unidad (el dueño).
4. Cada entidad gasta de **su** saldo y **su** cupo, no del de la otra.
5. El mismo SVG registrado por A y por B: dos registros independientes.

### Límites (`limites.md`)

Documentar, sin diseñar soluciones:
- Qué es privado en nuestro sistema y qué sigue siendo público en Arweave (todo lo subido, por id).
- **Pérdida de llave por la entidad:** pierde sus créditos y la capacidad de gestionar esa unidad. Las plantillas siguen disponibles y los certificados no cambian, porque apuntan al id de datos. Pasos para recuperarse: nueva wallet y unidad, volver a registrar las plantillas por id de datos.
- **Robo de llave:** qué puede hacer el atacante (gastar el saldo, añadir archivos o versiones en esa unidad) y qué no (alterar lo ya subido ni los certificados).
- Por qué un id registrado debe quedar ligado a una entidad y no a una billetera, para sobrevivir a un cambio de wallet.

## Criterio de éxito

- Cada escenario tiene resultado observado y la capa que lo protege (librería, servicio, protocolo o tu código).
- Queda claro qué aislamiento **no** da la infraestructura y debe imponer la plataforma.
- `npx tsc --noEmit` y las pruebas pasan.

## Preguntas de comprensión

1. ¿Qué verifica el servidor que la entidad no podría falsear?
2. ¿Qué pasa si dos entidades registran el mismo id de datos?
3. ¿Qué datos mínimos debe guardar el registro para sobrevivir a un cambio de wallet?

## Qué anotar

Resultados por escenario, decisión sobre ids repetidos y la lista de límites.
