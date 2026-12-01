# Plan de ejercicios: laboratorio ario-lab (plantillas en ArDrive)

## 1. Contexto del laboratorio (léelo siempre)

`ario-lab` es un **laboratorio conceptual** de la organización VeritaX-Protocol. **No es código de producto.** Son ejercicios cortos y **desechables** para entender cómo guardar **plantillas de certificado (SVG)** en **Arweave** de modo que **se vean y se administren en [ArDrive](https://ardrive.io/)**, cuánto cuesta y cómo paga cada entidad lo suyo. Sirve para tener criterio al diseñar el motor propio de VeritaX. Lo explorado aquí puede diferir del diseño final.

> **Destino final del laboratorio:** una plantilla subida por código **aparece en la aplicación de ArDrive** (`app.ardrive.io`), dentro de la unidad de su entidad, y el visor la carga por su id. Se demuestra en el ejercicio 10.

Aquí **no** se hace el motor, ni la base de datos de producto, ni el cifrado de datos personales, ni la interfaz web de producto. EAS y Stellar se cubren en `eas-lab` y `sas-lab`.

## 2. Mapa de piezas (para no confundirlas)

| Pieza | Qué es | Papel en este laboratorio |
|---|---|---|
| **Arweave** | Red de almacenamiento permanente | Donde queda el SVG |
| **ArFS** | Protocolo para organizar datos en unidades (drives), carpetas y archivos | Es lo que ArDrive sabe leer |
| **ArDrive** | `ardrive.io` es el sitio; los archivos se manejan en `app.ardrive.io` | **Destino final** |
| **`ardrive-core-js`** | Librería que crea las estructuras ArFS | **Librería principal** para subir |
| **`ardrive-cli`** | Lo mismo desde la terminal | Apoyo para comprobar |
| **Turbo** | Servicio de subida y créditos | Transporte y cobro |
| **`@ardrive/turbo-sdk`** | Librería de Turbo | Cotizar, fondear, saldo y la subida directa de contraste |
| **ar.io** | Red de gateways, documentación (`docs.ar.io`), consola (`console.ar.io`) y sandbox (`ar-io.dev`) | Lectura, créditos y pruebas |
| **Wayfinder** | Librería de lectura entre gateways | Leer con respaldo y verificación |

```
SVG → ardrive-core-js (ArFS) → Turbo (sube y cobra) → Arweave ─┬→ app.ardrive.io (la entidad lo ve)
                                                               └→ gateway ar.io (el visor lo carga)
```

Subir solo con el SDK de Turbo deja el archivo accesible por su id, pero **sin los datos ArFS**. Se deduce que por eso no aparece en ArDrive; los ejercicios 01, 02 y 10 lo comprueban.

## 3. Idea de diseño que se valida (del producto, no decidida aquí)

- La **plantilla** es un SVG genérico con variables (`{{campo}}`) que corresponden una a una con los campos del schema. Se sube **una vez** y sirve para muchos certificados.
- Cada attestation lleva un campo `templateId` **on-chain**, asignado al emitir. Es el **id de los datos del archivo**, no el File ID de ArDrive ni una URL. Los certificados viejos conservan su diseño.
- Distintas entidades pueden usar el mismo schema con plantillas distintas.
- **Cada entidad tiene su wallet de Arweave**, con sus unidades de ArDrive y su propio saldo de créditos. Paga solo sus diseños.
- El fondeo es con **USDC en Base**: la wallet de Base paga y los créditos se asignan a la dirección Arweave de la entidad.
- La unidad de ArDrive es **pública**: una privada va cifrada y el visor no podría mostrar la plantilla sin la llave.
- Los datos personales (nombre, identificación) **nunca** van en la plantilla, en sus nombres de archivo o carpeta, ni en etiquetas.
- La plantilla es **código no confiable**: el visor solo renderiza plantillas registradas y las sanea siempre.

### Decisión pendiente

**¿La entidad entra ella misma a ArDrive, o solo la plataforma custodia su wallet?** No está decidida. En el laboratorio las wallets son de prueba y las maneja quien ejecuta los ejercicios. El ejercicio 06 recoge las consecuencias de cada opción.

## 4. Decisiones del laboratorio (no del producto)

| Tema | Decisión |
|---|---|
| Subida | ArFS con `ardrive-core-js`, enviando por Turbo |
| Red | **Sandbox de ar.io (testnet)** del 00 al 07. 08 y 09 sin red. **Mainnet solo en el 10** y en cotizaciones de solo lectura (04 y 05) |
| Datos subidos | Solo SVG de prueba inventados |
| Gasto real | Ninguno sin confirmación. Cualquier compra de créditos o subida en mainnet se confirma antes |
| Configuración | Endpoints, gateways, red y tope de gasto vienen de configuración, nunca fijos en el código |
| Modo de trabajo | **Modo A**: Claude Code escribe y explica; el usuario lee, ejecuta y responde las preguntas |
| Lenguaje | **TypeScript** (sección 8) |
| Idioma | Explicaciones en español; código y nombres técnicos en inglés |

## 5. Fuente de verdad y datos consultados

> **Este documento y la memoria del asistente no son fuente de verdad. La documentación vigente, el paquete instalado y la red sí.**

Consultado el **2026-12-01**, sin instalar ni ejecutar las librerías. Cada ejercicio lo vuelve a verificar:

| Dato | Fuente |
|---|---|
| Sandbox: subida `https://upload.services.ar-io.dev`, pago `https://payment.services.ar-io.dev`, gateway `https://ar-io.dev` | https://docs.ar.io/build/testnet |
| Los datos del sandbox se borran en unos 3 días y **nunca llegan a Arweave real** | Misma página |
| El sandbox usa sobre todo Solana devnet. `base-eth` (Base Sepolia) es una vía opcional; el USDC de prueba que lista es `solana-usdc` | Misma página |
| Gratis hasta 105 KiB, con 10 MiB **de por vida** por wallet y otros 10 MiB por rango de IP | https://docs.ar.io/llms.txt |
| USDC en Base: SDK, CLI, API y consola sí; **la app de ArDrive no** (allí, tarjeta). El destino de los créditos puede ser otra wallet | https://docs.ar.io/build/upload/turbo-credits |
| Precio de pantalla (2026-11-19, consola v4.11.3): 1 GiB = USD 52,24 = 13,83 créditos | https://console.ar.io/pricing |
| `ardrive-core-js` 5.1.1: Node `>=22.12`, `Wallet` con implementación `JWKWallet` (Arweave), `turboSettings` para cambiar la URL de Turbo | Paquete publicado |
| En ese paquete no se encontró soporte de `paidBy` (créditos compartidos) | Paquete publicado |

### Contradicciones y riesgos a resolver

- **`ardrive-core-js` con el sandbox:** no se ha probado de punta a punta. Si falla en el 02, se detiene y se replantea.
- **Versiones:** `ardrive-core-js` 5.1.1 pide `@ardrive/turbo-sdk ^1.0.1` y el SDK actual consultado es 2.2.0. Declara además `axios ^0.21.1`, una rama antigua: auditar en el 00.
- **Cupo gratis del sandbox:** su página dice en un punto hasta 5 MiB (100 MiB por wallet) y en otro hasta 105 KiB.
- **Destino del fondeo:** el parámetro aparece como `destinationAddress` en la documentación y como `turboCreditDestinationAddress` en el README del SDK.

## 6. Principios del laboratorio

1. Ningún dato personal en Arweave. En mainnet **todo es público y permanente**, y no se puede borrar. Ocultar o renombrar en ArDrive no borra nada.
2. Solo se suben SVG de prueba, y solo después de revisarlos.
3. Nunca imprimas una llave, ni la subas a git. Las llaves viven en `wallets/` o `.env.local`, ignorados.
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
- Para el sandbox, las wallets y fondos de prueba que indique el ejercicio 00. El faucet de ARIO pide ingreso con GitHub: ese paso lo hace el usuario.

### Dependencias previstas (verificar al instalar)

`typescript`, `tsx`, `@types/node`, `dotenv`, `@noble/hashes`, `ardrive-core-js`, `@ardrive/turbo-sdk`, la librería de Wayfinder (07) y `ardrive-cli` (apoyo). Saneador de SVG (08) y PDF (09): **preguntar antes de elegirlos**.

## 9. Orden de los ejercicios

| # | Archivo | Tema | Red | Depende de |
|---|---|---|---|---|
| 00 | `ejercicio-00-herramientas.md` | Piezas, librerías, wallets y guarda de red | Sandbox | – |
| 01 | `ejercicio-01-subida-turbo.md` | Subida directa con Turbo (contraste) | Sandbox | 00 |
| 02 | `ejercicio-02-ardrive-arfs.md` | Subida a ArDrive con ArFS | Sandbox | 00, 01 |
| 03 | `ejercicio-03-ids.md` | Los ids y cuál va on-chain | Sandbox | 02 |
| 04 | `ejercicio-04-costos.md` | Costos y cupo gratis | Sandbox + cotización | 02 |
| 05 | `ejercicio-05-fondeo.md` | Fondeo por entidad | Sandbox + cotización | 00, 04 |
| 06 | `ejercicio-06-aislamiento.md` | Aislamiento entre entidades | Sandbox | 02, 05 |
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
- **Créditos Turbo:** saldo prepagado para subir; no es reembolsable ni retirable.
- **Gateway:** servidor HTTP que sirve datos de Arweave.
- **Sandbox:** entorno de pruebas de ar.io; sus datos son efímeros.
- **Plantilla:** SVG genérico con variables.
