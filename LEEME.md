# Plan de ejercicios: laboratorio ario-lab (plantillas en ArDrive)

## 1. Contexto del laboratorio (léelo siempre)

`ario-lab` es un **laboratorio conceptual** de la organización VeritaX-Protocol. **No es código de producto.** Son ejercicios cortos y **desechables** para entender cómo guardar **plantillas de certificado (SVG)** en **Arweave** de modo que **se vean y se administren en [ArDrive](https://ardrive.io/)**, cuánto cuesta y cómo paga cada entidad lo suyo. Sirve para tener criterio al diseñar el motor propio de VeritaX. Lo explorado aquí puede diferir del diseño final.

> **Destino final del laboratorio:** una plantilla subida por una entidad **aparece en la aplicación de ArDrive** (`app.ardrive.io`), dentro de la unidad de esa entidad, y el visor la carga por su id. Se demuestra en el ejercicio 10.

Aquí **no** se hace el motor, ni la base de datos de producto, ni el cifrado de datos personales, ni la interfaz web de producto. EAS y Stellar se cubren en `eas-lab` y `sas-lab`.

## 2. Mapa de piezas (para no confundirlas)

| Pieza | Qué es | Papel en este laboratorio |
|---|---|---|
| **Arweave** | Red de almacenamiento permanente | Donde queda el SVG |
| **ArFS** | Protocolo para organizar datos en unidades (drives), carpetas y archivos | Es lo que ArDrive sabe leer |
| **ArDrive** | `ardrive.io` es el sitio; los archivos se manejan en `app.ardrive.io` | **Destino final** |
| **`ardrive-core-js`** | Librería que crea las estructuras ArFS (versión Node y versión navegador) | **Librería principal** para subir |
| **`ardrive-cli`** | Lo mismo desde la terminal | Apoyo para comprobar |
| **Turbo** | Servicio de subida y créditos | Transporte y cobro |
| **`@ardrive/turbo-sdk`** | Librería de Turbo | Cotizar, fondear, saldo y la subida directa de contraste |
| **ar.io** | Red de gateways, documentación (`docs.ar.io`), consola (`console.ar.io`) y sandbox (`ar-io.dev`) | Lectura, créditos y pruebas |
| **Wayfinder** | Librería de lectura entre gateways | Leer con respaldo y verificación |
| **Wallet de la entidad** | MetaMask u otra wallet que la entidad custodia | Firma los archivos y paga |

```
Navegador de la entidad                              Servidor de VeritaX
  SVG ─► ardrive-core-js (ArFS) ─► Turbo ─► Arweave ─┬─► app.ardrive.io (la entidad lo ve)
  firma con la wallet de la entidad                  └─► gateway ar.io ◄── el servidor lee, valida y registra el id
```

Subir solo con el SDK de Turbo deja el archivo accesible por su id, pero **sin los datos ArFS**. Se deduce que por eso no aparece en ArDrive; los ejercicios 01, 02 y 10 lo comprueban.

## 3. Idea de diseño que se valida (del producto, no decidida aquí)

- La **plantilla** es un SVG genérico con variables (`{{campo}}`) que corresponden una a una con los campos del schema. Se sube **una vez** y sirve para muchos certificados.
- Cada attestation lleva un campo `templateId` **on-chain**, asignado al emitir. Es el **id de los datos del archivo**, no el File ID de ArDrive ni una URL. Los certificados viejos conservan su diseño.
- Distintas entidades pueden usar el mismo schema con plantillas distintas.
- Los datos personales (nombre, identificación) **nunca** van en la plantilla, en sus nombres de archivo o carpeta, ni en etiquetas.
- La plantilla es **código no confiable**: el visor solo renderiza plantillas registradas y las sanea siempre.
- **Lo subido a Arweave es público por id.** El control de acceso entre entidades vale en el sistema de VeritaX (panel, API y registro), no en el almacenamiento. Una unidad privada va cifrada y el visor no podría mostrarla.
- Que un tercero copie una plantilla pública **no es una brecha**: la autenticidad la dan el registro on-chain y la lista de emisores autorizados (resolver en EAS, contrato por entidad en Stellar), no el diseño. Los mecanismos concretos se estudian después; aquí solo se simulan los casos negativos.

### Decisiones tomadas (2026-12-01)

- **Etapa 1: cada entidad custodia su propia llave**, con MetaMask o la wallet que prefiera. La plataforma **no guarda llaves**.
- **La entidad es responsable del fondeo.** Dispone de una wallet en **Base con USDC**. También puede pagar con tarjeta en Turbo, que acredita los créditos a la dirección que se indique.
- **La subida se firma en el navegador de la entidad.** El servidor valida y registra el resultado; no puede subir por ella.
- **Mínimo de recarga de Turbo: USD 5.** Ese saldo no es ganancia de la plataforma: solo sirve para guardar plantillas. El panel mostrará el saldo restante.
- Una entidad no debe acceder a las plantillas de otra **a través de nuestro sistema**.
- **Más adelante** se analizará si conviene facilitar una rampa de pago y si vale la pena cargar con la custodia de llaves. No se trata en este laboratorio, salvo documentar las opciones.

### Incógnita central (la resuelven los ejercicios 01 y 02)

**¿Qué identidad puede ser dueña de una unidad de ArDrive y firmar sus archivos?** Tres posibilidades:

1. Una llave de **MetaMask (EVM)** firma directamente y ArDrive la reconoce como dueña.
2. MetaMask **deriva una identidad de Arweave** que ArDrive sí lista (la ayuda de ArDrive habla de iniciar sesión con MetaMask, pero no se pudo abrir).
3. La entidad necesita **dos wallets**: una de Arweave para los archivos y otra de Base para pagar. Es la peor para el usuario.

## 4. Decisiones del laboratorio (no del producto)

| Tema | Decisión |
|---|---|
| Subida | ArFS con `ardrive-core-js`, enviando por Turbo |
| Red | **Sandbox de ar.io (testnet)** del 00 al 07. 08 y 09 sin red. **Mainnet solo en el 10** y en cotizaciones de solo lectura (04 y 05) |
| Datos subidos | Solo SVG de prueba inventados |
| Llaves | Llaves de prueba en `wallets/`. Para MetaMask o Wander reales, **una cuenta nueva** creada solo para el laboratorio, sin fondos |
| Gasto real | Ninguno sin confirmación. Cualquier compra de créditos o subida en mainnet se confirma antes |
| Configuración | Endpoints, gateways, red y tope de gasto vienen de configuración, nunca fijos en el código |
| Modo de trabajo | **Modo A**: Claude Code escribe y explica; el usuario lee, ejecuta y responde las preguntas |
| Lenguaje | **TypeScript** (sección 8) |
| Idioma | Explicaciones en español; código y nombres técnicos en inglés |

## 5. Fuente de verdad y datos consultados

> **Este documento y la memoria del asistente no son fuente de verdad. La documentación vigente, el paquete instalado y la red sí.**

Consultado el **2026-12-01**. Cada ejercicio lo vuelve a verificar:

| Dato | Fuente |
|---|---|
| Sandbox: subida `https://upload.services.ar-io.dev`, pago `https://payment.services.ar-io.dev`, gateway `https://ar-io.dev` | https://docs.ar.io/build/testnet |
| Los datos del sandbox se borran en unos 3 días y **nunca llegan a Arweave real** | Misma página |
| Fondeo aceptado en el sandbox: `ario`, `solana`, `solana-usdc`, `base-eth` y **`base-usdc` (Base Sepolia)**, `ethereum` y `usdc` (Sepolia). Rechaza `arweave`, `pol` y `kyve` | https://docs.ar.io/build/testnet/uploading-and-credits/ y `/v1/info` del servicio de pago |
| Cupo gratis del **sandbox**: 5 MiB por archivo, 100 MiB por wallet y 100 MiB por IP (máximo 10 MiB por archivo, según la documentación) | `/v1/info` del servicio de subida (ejercicio 00) |
| Cupo gratis de **mainnet**: 105 KiB (107.520 bytes) por archivo, 10 MiB por wallet y 10 MiB por IP | `https://upload.ardrive.io/v1/info` |
| Recarga mínima de mainnet: **USD 5** (máximo USD 10.000). Comisión de infraestructura de Turbo: 35 % (de USD 5 se acreditan unos USD 3,25) | `https://payment.ardrive.io/v1/currencies` y `/v1/price/usd/500` |
| Precio de mainnet: 1 GiB = 13.119.508.314.104 winc; 105 KiB = 1.322.443.564 winc; USD 5 = 1.415.688.970.084 winc. Se infiere 1 crédito = 10¹² winc | `https://payment.ardrive.io/v1/price/...` |
| USDC en Base: SDK, CLI, API y consola sí; **la app de ArDrive no** (allí, tarjeta) | https://docs.ar.io/build/upload/turbo-credits |
| Con tarjeta se pueden acreditar créditos a **cualquier dirección** | Misma página |
| `ardrive-core-js` 5.1.1: Node `>=22.12`; versión Node con `JWKWallet` (Arweave); versión navegador (`ardrive-core-js/web`) con un `ArDriveSigner` que extiende el `Signer` de arbundles y pide `signDataItem` con `saltLength: 0` (orientado a wallets de Arweave como Wander) | Paquete publicado |
| En ese paquete no se encontró soporte de `paidBy` (créditos compartidos); por eso no es el camino | Paquete publicado |
| Auditoría de dependencias (ejercicio 00): con el override de la documentación, 0 críticos y 27 altos. Decisión: seguir con wallets de prueba y **volver a revisar antes del ejercicio 10** y antes de usarlas en el producto | `resultados/00-herramientas/NOTA.md` |

### Contradicciones y riesgos a resolver

- **Identidad en ArFS con MetaMask:** la incógnita central de la sección 3. Si resulta la posibilidad 3, la carga al usuario sube mucho.
- **`ardrive-core-js` con el sandbox:** no se ha probado de punta a punta. Si falla en el 02, se detiene y se replantea.
- **Firmas Arweave en el sandbox:** el ejemplo de su documentación firma con Solana. Falta probar firmas de Arweave y de una llave EVM (ejercicio 01).
- **Cupo por IP:** con subida desde el navegador cada entidad sube desde su propia IP y wallet, así que el cupo de 10 MiB por IP ya no se comparte entre entidades. Hay que medirlo (ejercicio 04).
- **Versiones:** `ardrive-core-js` pide `@ardrive/turbo-sdk ^1.0.1` y el SDK directo es 2.2.0 (hay dos copias). Declara `axios ^0.21.1`.
- **Destino del fondeo:** el parámetro aparece como `destinationAddress` en la documentación y como `turboCreditDestinationAddress` en el README del SDK.

## 6. Principios del laboratorio

1. Ningún dato personal en Arweave. En mainnet **todo es público y permanente**, y no se puede borrar. Ocultar o renombrar en ArDrive no borra nada.
2. Solo se suben SVG de prueba, y solo después de revisarlos.
3. Nunca imprimas una llave, ni la subas a git. Las llaves viven en `wallets/` o `.env.local`, ignorados. Una cuenta real de MetaMask o Wander se crea nueva y solo para el laboratorio.
4. **El SDK usa mainnet por defecto.** Todo script que suba o pague pasa por la guarda del ejercicio 00 y falla si la red no es la esperada.
5. Todo número medido lleva fecha, versión de librerías y precio de cambio usado.
6. La plantilla es entrada no confiable: se verifica el hash y se sanea antes de renderizar.
7. El código de los spikes es desechable.

## 7. Reglas para Claude Code

Antes de empezar un ejercicio, lee este archivo y el archivo del ejercicio. Luego:

1. **No adelantes ejercicios.** Haz solo el que se pide y detente al terminar.
2. **Pasos pequeños.** Antes de cada bloque de código, explica en 2 a 4 líneas qué vas a hacer y por qué. Comentarios en español. Funciones cortas.
3. **No instales dependencias que no estén listadas** sin preguntar. Anota la versión de cada una.
4. **No confíes en tu memoria** para nombres de librerías, endpoints ni precios. Verifica contra la documentación y `node_modules`. Si algo difiere del enunciado, usa lo real y anótalo.
5. **Seguridad y gasto:** nunca imprimas secretos y pide confirmación antes de cualquier operación en mainnet que gaste o publique.
6. **Si algo falla, no lo parches en silencio.** Explica error, causa y cambio.
7. **Ante una duda de diseño, pregunta.**
8. **Al terminar:** ejecuta el criterio de éxito, escribe `README.md` y `NOTA.md` en la carpeta del ejercicio, muestra "Qué aprendí" y **detente a esperar** la revisión.

### Prompt sugerido

> Lee `LEEME.md` y `ejercicio-NN-nombre.md`. Ejecuta solo ese ejercicio en modo A, siguiendo las reglas. Explica cada paso, escribe la nota y detente al terminar.

## 8. Estructura: un ejercicio, un proyecto autocontenido

Cada ejercicio es un proyecto completo en `resultados/NN-nombre/`. **No hay carpetas compartidas.**

```
resultados/NN-nombre/
  package.json      (type: "module"; solo las dependencias de ESTE ejercicio)
  tsconfig.json     (strict)
  .gitignore        (node_modules, .env.local, wallets/, *.jwk.json, *.db)
  .env.example      (nombres de variables, sin valores)
  .env.local        (configuración; nunca se commitea)
  wallets/          (llaves de prueba; nunca se commitea)
  src/  scripts/  test/
  README.md         (cómo usarlo)
  NOTA.md           (qué se aprendió; plantilla de la sección 10)
```

1. Todo vive dentro de la carpeta del ejercicio y los comandos se ejecutan desde ahí.
2. Nada se importa de otro ejercicio. El código necesario **se copia** y se anota su origen.
3. Los datos que arrastra de otro (ids, tabla de costos) se copian a `datos-entrada.json`, con su origen. **Los ids del sandbox caducan a los ~3 días:** si el dato ya no existe, se vuelve a subir y se anota.
4. **Wallets:** se generan una sola vez, en el 00. Los siguientes las **copian**, con confirmación del usuario, sin regenerarlas ni imprimirlas.
5. Dependencias propias, con versiones fijas.
6. La carpeta se crea al empezar el ejercicio, no antes.
7. Cada `README.md`, en español, explica qué hace, requisitos, cómo correrlo y salida esperada con casos negativos.

### TypeScript (obligatorio)

- `.ts` en scripts, módulos y pruebas. `tsconfig.json` con `"strict": true`, `"module": "NodeNext"`, `"moduleResolution": "NodeNext"`.
- **Ejecutar:** `npx tsx scripts/archivo.ts`. **Pruebas:** `node --import tsx --test test/*.test.ts`. **Tipos:** `npx tsc --noEmit`, sin errores.
- Tipos explícitos; prohibido `any` sin comentario que lo justifique.

### Preparación inicial

- **Node.js 22.12 o superior**, npm y git.
- Para las pruebas en el navegador (ejercicio 02, parte B): una **cuenta nueva** de MetaMask y, si la prueba lo exige, de Wander, sin fondos reales. El faucet de ARIO pide ingreso con GitHub: ese paso lo hace el usuario.

### Dependencias previstas (verificar al instalar)

`typescript`, `tsx`, `@types/node`, `@noble/hashes`, `ardrive-core-js`, `@ardrive/turbo-sdk`, la librería de Wayfinder (07) y `ardrive-cli` (apoyo). Página mínima de navegador (02, parte B), saneador de SVG (08) y PDF (09): **preguntar antes de elegirlos**.

## 9. Orden de los ejercicios

| # | Archivo | Tema | Red | Depende de |
|---|---|---|---|---|
| 00 | `ejercicio-00-herramientas.md` | Piezas, librerías, wallets y guarda de red | Sandbox | – |
| 01 | `ejercicio-01-subida-turbo.md` | Subida directa y tipos de firma | Sandbox | 00 |
| 02 | `ejercicio-02-ardrive-arfs.md` | ArFS: parte A en Node, parte B en el navegador con MetaMask | Sandbox | 00, 01 |
| 03 | `ejercicio-03-ids.md` | Los ids, cuál va on-chain y plantillas registradas | Sandbox | 02 |
| 04 | `ejercicio-04-costos.md` | Costos, cupo gratis y saldo del panel | Sandbox + cotización | 02 |
| 05 | `ejercicio-05-fondeo.md` | Fondeo por la entidad | Sandbox + cotización | 00, 04 |
| 06 | `ejercicio-06-aislamiento.md` | Registro en el servidor y aislamiento | Sandbox | 02, 05 |
| 07 | `ejercicio-07-lectura-gateways.md` | Lectura, hash y caché | Sandbox | 02, 03 |
| 08 | `ejercicio-08-sanitizador-svg.md` | SVG no confiable | Sin red | – |
| 09 | `ejercicio-09-plantilla-variables.md` | Variables, vista previa y PDF | Sin red | 08 |
| 10 | `ejercicio-10-mainnet.md` | **Prueba final: verlo en ArDrive** | **Mainnet** | 02, 03, 07, 08 |
| 99 | `99-cierre.md` | Resumen y decisiones | – | 00 a 10 |

Cada ejercicio abre con una **ficha**: piezas, librería, red y si el resultado se ve en ArDrive.

## 10. Plantilla de nota (`NOTA.md`)

```
# Nota del ejercicio NN
Fecha:
Versiones usadas (Node, librerías, servicio):
Red usada (sandbox / mainnet / sin red):
Código o datos copiados de otros ejercicios (y de cuál):
Qué hice:
Qué funcionó:
Qué falló o me sorprendió:
Nombres o endpoints que difirieron del plan:
¿El resultado se vio en ArDrive?:
Decisión para la especificación:
Costos o tiempos medidos (con fecha y tipo de cambio):
Preguntas abiertas:
```

## 11. Glosario mínimo

- **Drive / unidad:** contenedor de ArDrive; pública o privada.
- **File ID:** identificador ArFS del archivo; se mantiene entre sus versiones.
- **Id de datos:** id del contenido subido; apunta siempre a los mismos bytes.
- **Id de metadatos:** id del registro ArFS que describe una versión del archivo (nombre, id de datos, etc.).
- **Data item:** elemento firmado que Turbo agrupa y publica.
- **Créditos Turbo / winc:** saldo prepagado para subir (1 crédito = 10¹² winc, según se infiere); no es reembolsable ni retirable.
- **Gateway:** servidor HTTP que sirve datos de Arweave.
- **Sandbox:** entorno de pruebas de ar.io; sus datos son efímeros.
- **Plantilla:** SVG genérico con variables.
- **Resolver (EAS):** contrato que EAS consulta al registrar una attestation y que puede rechazarla si el emisor no está autorizado.
