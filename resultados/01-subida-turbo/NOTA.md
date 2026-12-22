# Nota del ejercicio 01
Fecha: 2026-12-02

Versiones usadas (Node, librerías, servicio): Node 26.13.0, npm 11.20.0. @ardrive/turbo-sdk 2.2.0, typescript 7.0.2, tsx 4.23.15, @types/node 26.6.11. Servicios del sandbox 0.2.0. Overrides de elliptic 6.6.1 y secp256k1 5.0.1. Auditoría de este ejercicio (sin ardrive-core-js): 0 críticos, 9 altos, 6 moderados, 11 bajos.

Red usada: sandbox. Sin gasto.

Código o datos copiados de otros ejercicios (y de cuál): del 00: `src/config.ts`, `src/guarda.ts`, `test/guarda.test.ts`, `tsconfig.json`, `.env.example`, `.env.local` (solo endpoints, sin secretos) y la carpeta `wallets/` (con confirmación del usuario).

Qué hice: subí el mismo SVG (1.146 bytes) con firma de Arweave (entidad A) y con firma EVM (wallet de Base), dos veces cada una; leí por id, consulté etiquetas y dueño por GraphQL y medí el cupo gratis por dirección.

Qué funcionó: el sandbox **acepta ambas firmas**, gratis. Lectura por `/raw/<id>` idéntica byte a byte (sha256 coincide). Indexación en GraphQL en 1,4 a 2 s.

Resultados:
| Firma | Id | Dueño en la respuesta y en GraphQL | Cupo descontado | Al repetir |
|---|---|---|---|---|
| Arweave (RSA) | cambia en cada subida | dirección de Arweave de la entidad A | 2.245 bytes por subida, a esa dirección | **Id distinto y vuelve a gastar cupo** |
| EVM (secp256k1) | `DEOROFn0…` | `dR4iMRS2…` (43 caracteres) | 1.351 bytes, a la dirección **`0x…` nativa** | **Mismo id y no gasta cupo** (duplicado reconocido) |

- El dueño de una firma EVM **no es la dirección 0x**: es `base64url(SHA-256(clave pública sin comprimir de 65 bytes))`, comprobado con `scripts/propietario.ts`. Es decir, una llave de MetaMask tiene una "dirección de Arweave" derivada.
- **El cupo cuenta el item completo, no solo el archivo:** para 1.146 bytes se descontaron 2.245 (RSA: ~1.100 de cabecera y firma) o 1.351 (EVM: ~200). Con el tope de 105 KiB de mainnet, el SVG útil queda por debajo de ese valor menos la cabecera y las etiquetas de ArFS. A medir en el 04.
- Las firmas RSA-PSS son aleatorias (el id cambia); las ECDSA de la llave EVM son deterministas (mismo contenido, mismo id): una subida repetida es idempotente.
- El item **no tiene ninguna etiqueta ArFS**: solo `Content-Type` y `App-Name`. Los nombres de etiquetas ArFS que busca el código (`ArFS`, `Entity-Type`, `Drive-Id`, `File-Id`, ...) son los que recordaba; **no los verifiqué contra la especificación**. Si el 02 muestra otros, hay que actualizar esa lista.

Qué falló o me sorprendió: nada falló. Sorprendió el dueño derivado de la firma EVM y que el cupo cuente la cabecera del item. La primera lectura tardó 3,6 s y la segunda 1,6 s.

Nombres o endpoints que difirieron del plan: se usan `ArweaveSigner` y `EthereumSigner` (exportados por el SDK), `TurboFactory.authenticated` y `getFreeStatus(direccion)`. La llave EVM se pasa **sin el prefijo `0x`**. La lectura es `https://ar-io.dev/raw/<id>` y la consulta de etiquetas `https://ar-io.dev/graphql`.

¿El resultado se vio en ArDrive?: no se esperaba y no se comprobó; el sandbox no llega a Arweave real.

Decisión para la especificación: el transporte acepta tanto firma de Arweave como EVM. **La incógnita central sigue abierta:** falta saber si ArFS/ArDrive reconocen como dueña una identidad EVM (ejercicio 02, parte B). Dato a favor: la identidad EVM tiene una dirección tipo Arweave bien definida.

Costos o tiempos medidos (con fecha y tipo de cambio): 0 winc en las cuatro subidas. Indexación 1,4 a 2 s. Cupo gratis inicial 104.857.600 bytes por dirección.

Preguntas abiertas:
- ¿ArFS acepta una firma EVM para crear unidad, carpeta y archivo? ¿Con qué dirección figura el dueño en ArDrive?
- ¿El cupo gratis de mainnet también cuenta el item completo? Con 105 KiB por archivo, ¿cuánto SVG queda?
- ¿Subir lo mismo con firma EVM sigue siendo idempotente cuando el item lleva etiquetas ArFS con identificadores aleatorios?
