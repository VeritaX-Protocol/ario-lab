# Ejercicio 04: costos, cupo gratis y saldo del panel

**Bloque:** consola | **Dificultad:** media | **Tiempo:** 3 h | **Depende de:** 02

| Ficha | |
|---|---|
| Piezas | Turbo, ArFS |
| Librería | `@ardrive/turbo-sdk` (cotizar y consultar), `ardrive-core-js` (medir la subida completa) |
| Red | Sandbox, y **cotización de solo lectura** contra mainnet |
| ¿Se ve en ArDrive? | No aplica |

## Objetivo

Saber cuánto cuesta **una plantilla completa en ArDrive** (no solo el SVG), hasta dónde llega lo gratis para **cada entidad** y cómo mostrar en el panel cuánto saldo le queda.

## Qué vas a entender

- Que una subida ArFS publica datos y metadatos, y que crear la unidad y la carpeta es un costo aparte.
- Que lo gratis tiene límite por archivo **y** un cupo acumulado por wallet y por IP.
- Cómo pasar créditos (winc) a dólares para el panel.

Datos de partida (ya consultados el 2026-12-01; verificar):

| | Mainnet | Sandbox |
|---|---|---|
| Gratis por archivo | 105 KiB | 5 MiB |
| Cupo por wallet, de por vida | 10 MiB | 100 MiB |
| Cupo por IP | 10 MiB | 100 MiB |
| Recarga mínima | USD 5 | – |

Con la custodia en la entidad, cada una sube desde **su wallet y su IP**, así que el cupo por IP no se comparte entre entidades. Esta hipótesis hay que medirla.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/04-costos/`)

- `scripts/generar-svg.ts`, `scripts/cotizar.ts`, `scripts/medir.ts`, `scripts/informe.ts`
- `src/saldo.ts` (`wincAUsd(winc, cotizacion)` y `plantillasRestantes(winc, bytesPorPlantilla)`)
- `parametros.json` (tipo de cambio y comisión editables), `resultados.json`, `informe.md`
- `test/saldo.test.ts`

### Pasos

1. Cotizar en mainnet **con un cliente sin autenticar** (sin llave: no puede gastar) para 20, 50, 100, 104, 105, 106, 150, 200, 300 y 500 KiB.
2. Convertir a créditos y USD, y registrar la comisión de infraestructura de Turbo (35 % a la fecha) por separado.
3. En el sandbox, subir con ArFS y listar **cada elemento publicado** con su tamaño: unidad, carpeta, datos y metadatos.
4. Medir `getFreeStatus()` antes y después de cada operación, para ver qué descuenta cupo y si las etiquetas cuentan.
5. Con las wallets A y B desde la **misma IP**, comprobar si el cupo por IP las afecta a ambas, y a partir de qué volumen. Anotar que las reglas del sandbox difieren de las de mainnet.
6. Hallar el borde del tamaño gratuito en el sandbox (5 MiB) y confirmar el de mainnet por `/v1/info` (sin subir).
7. Estimar cuántas plantillas caben en el cupo de una wallet de mainnet (10 MiB) y cuántas rinde un fondeo de USD 5 y de USD 10 una vez agotado el cupo.
8. Implementar la conversión winc → USD para el panel, con prueba, y dejar claro que el valor es una **estimación** que depende del precio del momento.
9. Medir el ahorro de optimizar el SVG.

## Criterio de éxito

- Tabla tamaño → costo con fecha, versiones y tipo de cambio, con la comisión separada.
- Costo completo de: alta de una entidad (unidad y carpeta) y cada plantilla nueva.
- Cuántas plantillas rinde el cupo gratis y cuántas un fondeo de USD 5 y de USD 10.
- Tope de tamaño de plantilla recomendado, como parámetro.
- El informe separa lo cotizado en mainnet, lo medido en sandbox y lo no verificado.
- `npx tsc --noEmit` y las pruebas pasan.

## Preguntas de comprensión

1. ¿Cuánto cupo consume realmente una plantilla?
2. ¿Qué pasa con el panel si el precio cambia entre dos consultas?
3. ¿Conviene subir fuentes e imágenes como archivos aparte y reutilizarlos?

## Qué anotar

Precio por MiB, comportamiento del cupo por wallet y por IP, tope de tamaño recomendado y fórmula del saldo del panel.
