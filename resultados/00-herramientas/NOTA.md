# Nota del ejercicio 00
Fecha: 2026-12-01

Versiones usadas (Node, librerías, servicio): Node 26.13.0, npm 11.20.0. ardrive-core-js 5.1.1, @ardrive/turbo-sdk 2.2.0 (directa) y 1.44.1 (la que trae ardrive-core-js), @noble/hashes 2.4.0, typescript 7.0.2, tsx 4.23.15, @types/node 26.6.11. Servicios de subida y pago del sandbox: 0.2.0.

Red usada: sandbox (solo lectura) y Base Sepolia (solo lectura).

Código o datos copiados de otros ejercicios: ninguno.

Qué hice: leí los avisos de dependencias, instalé con `--ignore-scripts`, audité, apliqué el override, escribí la guarda y sus pruebas, generé dos wallets de Arweave y una de Base, y consulté el sandbox.

Qué funcionó: 25 pruebas y `tsc --noEmit`. `ardrive-core-js` carga y calcula la misma dirección Arweave que el código del ejercicio. Los tres servicios respondieron. La guarda detuvo un endpoint de mainnet. Las consultas de saldo y cupo solo necesitan la dirección pública.

Auditoría y decisión:
| | Críticos | Altos | Moderados | Bajos |
|---|---|---|---|---|
| Instalación limpia | 3 | 27 | 16 | 14 |
| Con override (elliptic 6.6.1, secp256k1 5.0.1) | 0 | 27 | 16 | 17 |

El usuario eligió la **opción A**: aplicar el override y seguir solo con wallets nuevas de prueba, sin fondos reales. **Volver a decidir antes del ejercicio 10 y antes de usar estas librerías en el producto.** Altos a vigilar: axios 0.21.4 y node-forge 1.4.0 (vienen de ardrive-core-js), ws y bigint-buffer. No se analizó si el flujo del lab ejecuta el código vulnerable. Los arreglos de `npm audit` bajan a versiones antiguas y no se aplicaron.

Qué falló o me sorprendió: se omitieron scripts de instalación (bigint-buffer, bufferutil, keccak, es5-ext, esbuild, fsevents, utf-8-validate, secp256k1). Solo se vio el aviso de bigint, que usa la versión en JavaScript. No se probó firmar ni subir.

Nombres o endpoints que difirieron del plan:
- **El sandbox sí acepta `base-usdc` (USDC de prueba en Base Sepolia)** y x402 con ese USDC. Fuente: docs.ar.io/build/testnet/uploading-and-credits y el mapa `addresses` de `/v1/info` del pago. Contradice la sección 5 del LEEME y el ejercicio 05.
- Cupo gratis del sandbox, según `/v1/info` de subida: 5 MiB por elemento, 100 MiB de por vida por wallet y 100 MiB por IP (la documentación dice por subred /24). Máximo por elemento: 10 MiB (documentación). Mucho mayor que el de mainnet (105 KiB y 10 MiB).
- El sandbox rechaza fondear con `arweave`. La consulta de saldo y cupo de una dirección Arweave sí respondió. **Falta probar que acepte subidas firmadas con llave Arweave** (el ejemplo de la documentación firma con Solana): ejercicios 01 y 02.
- La lectura de datos documentada es `https://ar-io.dev/raw/<id>`.
- Se usó `process.loadEnvFile` y `crypto` de Node en vez de dotenv y de otra librería de wallets.

¿El resultado se vio en ArDrive?: no aplica.

Decisión para la especificación: todo script que suba o pague pasa por la guarda. Las dependencias de este lab no pasan al backend del producto sin una revisión nueva.

Costos o tiempos medidos: ninguno.

Preguntas abiertas: ¿el sandbox acepta firmas Arweave? ¿Cómo probar "saldo insuficiente" (ejercicio 06) si el sandbox regala archivos de hasta 5 MiB? Habrá que usar elementos de más de 5 MiB y menos de 10 MiB.
