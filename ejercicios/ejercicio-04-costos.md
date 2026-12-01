# Ejercicio 04: costos y cupo gratis

**Bloque:** consola | **Dificultad:** media | **Tiempo:** 3 h | **Depende de:** 02

| Ficha | |
|---|---|
| Piezas | Turbo, ArFS |
| Librería | `@ardrive/turbo-sdk` (cotizar y consultar), `ardrive-core-js` (medir la subida completa) |
| Red | Sandbox, y **cotización de solo lectura** contra mainnet |
| ¿Se ve en ArDrive? | No aplica |

## Objetivo

Saber cuánto cuesta **una plantilla completa en ArDrive** (no solo el SVG), hasta dónde llega lo gratis y proponer la regla de créditos y el tope de tamaño.

## Qué vas a entender

- Que una subida ArFS publica datos y metadatos, y que crear la unidad y la carpeta es un costo aparte.
- Que lo gratis tiene límite por elemento **y** un cupo acumulado.

Dato de partida (verificar): gratis hasta 105 KiB, con 10 MiB de por vida por wallet **y** otros 10 MiB por rango de IP. Si un servidor sube por todas las entidades, comparten el cupo de su IP.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/04-costos/`)

- `scripts/generar-svg.ts`, `scripts/cotizar.ts`, `scripts/medir.ts`, `scripts/informe.ts`
- `parametros.json` (precio de cambio y margen editables)
- `resultados.json` e `informe.md`

### Pasos

1. Cotizar en mainnet **con un cliente sin autenticar** (sin llave: no puede gastar) para 20, 50, 100, 104, 105, 106, 150, 200, 300 y 500 KiB.
2. Convertir a créditos y USD, y cotizar en USDC de Base si el SDK lo permite.
3. En el sandbox, subir con ArFS y listar **cada elemento publicado** con su tamaño: unidad, carpeta, datos y metadatos.
4. Medir `getFreeStatus()` antes y después de cada operación para ver qué descuenta cupo y si las etiquetas cuentan.
5. Hallar el borde del tamaño gratuito. Anotar que las reglas del sandbox pueden diferir de las de mainnet.
6. Estimar cuántas plantillas caben en el cupo de una wallet y de una IP.
7. Proponer la fórmula `créditos a cobrar = cotización × (1 + margen)` para dos casos: dentro y fuera del cupo. **No suponer que será gratis.**
8. Medir el ahorro de optimizar el SVG.

## Criterio de éxito

- Tabla tamaño → costo con fecha, versiones y tipo de cambio.
- Costo completo de: alta de una entidad (unidad y carpeta) y cada plantilla nueva.
- Tope de tamaño y fórmula propuestos como parámetros.
- El informe separa lo cotizado en mainnet, lo medido en sandbox y lo no verificado.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Cuánto cupo consume realmente una plantilla?
2. ¿Qué le pasa a tu precio cuando se agota el cupo de la IP?
3. ¿Conviene subir fuentes e imágenes como archivos aparte y reutilizarlos?

## Qué anotar

Precio por MiB, comportamiento del cupo, margen y tope propuestos.
