# Plan de ejercicios: laboratorio ar.io (Arweave + Turbo)

## 1. Contexto del laboratorio (léelo siempre)

`ario-lab` es un **laboratorio conceptual** de la organización VeritaX-Protocol. **No es código de producto.** Son ejercicios cortos y **desechables** para entender cómo guardar **plantillas de certificado (SVG)** en **Arweave** usando el servicio de subida que se administra desde la consola de ar.io (https://console.ar.io/, antes ArDrive Turbo), y cuánto cuesta. Sirve para tener criterio al diseñar el motor propio de VeritaX. Lo explorado aquí puede diferir del diseño final.

Cubre solo el almacenamiento de plantillas: subida, costos por tamaño, formato del id, lectura por gateways, saneado de SVG y renderizado con variables. EAS y Stellar ya se cubrieron en `eas-lab` y `sas-lab`. Aquí **no** se hace el motor, ni la base de datos de producto, ni cifrado de datos personales, ni interfaz web de producto.

### Idea de diseño que este laboratorio valida (del producto, no decidida aquí)

- La **plantilla** es un SVG genérico con variables (`{{campo}}`) que corresponden una a una con los campos del schema. Se sube **una vez** y sirve para muchos certificados.
- Cada attestation lleva un campo `templateId` **on-chain** con el id de la plantilla (no la URL), que se asigna al emitir. Los certificados viejos conservan su diseño.
- Distintas entidades pueden usar el mismo schema con plantillas distintas.
- Los datos personales (nombre, identificación) **nunca** van en la plantilla ni en Arweave: se obtienen descifrados de la base de datos al ver el certificado, y el PDF se genera en el navegador.
- La plantilla es **código no confiable**: el visor solo renderiza plantillas registradas y las sanea siempre.

### Decisiones del laboratorio (no del producto)

| Tema | Decisión |
|---|---|
| Servicio de subida | El de la consola de ar.io (https://console.ar.io/); verifica su nombre, SDK y condiciones vigentes (ejercicio 00) |
| Datos subidos | **Solo SVG de prueba inventados.** Nada real, nada personal |
| Gasto | Mínimo y con tope. Pide confirmación antes de comprar créditos |
| Configuración | Gateways, endpoints y tope de gasto vienen de configuración, nunca fijos en el código |
| Modo de trabajo | **Modo A**: Claude Code escribe y explica; el usuario lee, ejecuta y responde las preguntas |
| Lenguaje | **TypeScript** (sección 5.1) |
| Idioma | Explicaciones en español; código y nombres técnicos en inglés |

## 2. Fuente de verdad

> **Esta documentación y mi memoria no son fuente de verdad. La documentación vigente de ar.io/Turbo, el paquete instalado y la red sí.**

Cosas que se dan por hipótesis y cada ejercicio debe verificar y anotar:

- El servicio antes llamado ArDrive Turbo ahora se gestiona desde `console.ar.io`: nombre actual, SDK y endpoints.
- **Umbral gratuito (visto en https://console.ar.io/pricing el 2026-11-19, v4.11.3 de la consola):** "Files under 105 KiB upload free". Condiciones por confirmar (¿requiere cuenta o créditos? ¿límite diario o mensual? ¿cuenta el tamaño con etiquetas?).
- **Precio de referencia en la misma página, a la misma fecha:** 1 GiB = USD 52,24 = 13,83 créditos (la página no muestra más tarifas sin iniciar sesión). Es un dato de pantalla, no una medición: el ejercicio 02 debe cotizar con el SDK.
- Existe un entorno de pruebas sin costo real. Por confirmar si existe y cómo se usa.
- El id de un item subido decodifica a 32 bytes (base64url de 43 caracteres). Por confirmar.
- Los items subidos por el servicio se sirven desde varios gateways. Por confirmar cuáles y con qué demora.
- Moneda de créditos, precio por MiB y tipo de cambio. Por medir, con fecha.

## 3. Principios del laboratorio

1. Ningún dato personal en Arweave. Jamás: **todo lo subido es público y permanente**, no se puede borrar.
2. Solo se suben SVG de prueba, y solo después de revisarlos.
3. Nunca imprimas una llave o token completo, ni lo subas a git (`.env.local`).
4. Todo número medido lleva **fecha, versión del SDK y del servicio**, y el precio de cambio usado. Los precios cambian.
5. Gasto con tope: define un tope de créditos antes de empezar y no lo superes sin preguntar.
6. La plantilla es entrada no confiable: se verifica el hash y se sanea antes de renderizar.
7. El código de los spikes es desechable. No se reutiliza como producto.

## 4. Reglas para Claude Code

Antes de empezar un ejercicio, lee este archivo y el archivo del ejercicio pedido. Luego:

1. **No adelantes ejercicios.** Haz solo el que se pide y detente al terminar.
2. **Pasos pequeños.** Antes de cada bloque de código, explica en 2 a 4 líneas qué vas a hacer y por qué. Comentarios del código en español. Funciones cortas.
3. **No instales dependencias que no estén listadas** sin preguntar primero. Anota la versión instalada de cada una.
4. **No confíes en tu memoria** para nombres del SDK, endpoints ni precios. Verifica contra la documentación vigente y el paquete instalado (`node_modules`). Si un nombre difiere del enunciado, usa el real y anótalo.
5. **Seguridad y gasto:** nunca imprimas secretos, nunca hagas commit de `.env.local`, y pide confirmación antes de cualquier subida que consuma créditos reales.
6. **Si algo falla, no lo parches en silencio.** Explica error, causa y cambio.
7. **Ante una duda de diseño, pregunta** en vez de decidir.
8. **Al terminar:** ejecuta el criterio de éxito, escribe el `README.md` (qué hace y cómo se corre) y `NOTA.md` en la carpeta del ejercicio con la plantilla de la sección 7, muestra un resumen "Qué aprendí" y **detente a esperar** que el usuario revise.

### Prompt sugerido para iniciar un ejercicio

> Lee `LEEME.md` y `ejercicio-NN-nombre.md`. Ejecuta solo ese ejercicio en modo A, siguiendo las reglas. Explica cada paso, escribe la nota en `resultados/NN-nombre/NOTA.md` y detente al terminar.

## 5. Estructura de los spikes: un ejercicio, un proyecto autocontenido

**Regla central:** cada ejercicio es un proyecto completo e independiente dentro de `resultados/NN-nombre/`. **No hay carpetas compartidas entre ejercicios.** Se podría borrar cualquier otra carpeta de ejercicio y el ejercicio seguiría funcionando.

```
resultados/
  00-herramientas/
    package.json          (type: "module"; solo las dependencias de ESTE ejercicio)
    tsconfig.json         (strict; propio de este ejercicio)
    node_modules/
    .gitignore            (node_modules, .env.local, *.db)
    .env.example          (nombres de variables, sin valores)
    .env.local            (llaves y configuración; nunca se commitea)
    src/                  (módulos propios del ejercicio)
    scripts/              (los scripts que se ejecutan)
    test/                 (pruebas con node:test, en .test.ts)
    README.md             (qué hace y cómo correrlo; ver regla 8)
    NOTA.md               (la nota del ejercicio, plantilla de la sección 7)
```

Reglas:

1. **Todo dentro de la carpeta del ejercicio:** código, `package.json`, `node_modules`, `.env.local`, datos de entrada y salida, pruebas, informes y la nota. Los comandos se ejecutan desde esa carpeta.
2. **Nada se importa de otro ejercicio.** Si un ejercicio necesita código de uno anterior, **se copia** a su carpeta y se anota de dónde vino en `NOTA.md`. Se admite la duplicación.
3. **Datos que arrastra un ejercicio de otro** (id de una plantilla subida, tabla de costos, lista de gateways) se copian a un archivo propio (por ejemplo `datos-entrada.json`) y se anota el ejercicio de origen.
4. **Credenciales:** el `.env.local` con la cuenta o llave de prueba se crea en el ejercicio 00. Los posteriores lo **copian** (nunca regeneran ni imprimen llaves), y se pide confirmación al usuario antes de copiarlo.
5. **Dependencias:** cada ejercicio instala solo las suyas, con versiones fijas, y las anota en `NOTA.md`.
6. Crea la carpeta al empezar el ejercicio, no antes, y no crees las de ejercicios posteriores.
7. **Cada ejercicio trae su `README.md`**, en español, con: (a) qué hace y qué concepto ilustra, (b) requisitos previos, (c) cómo correrlo paso a paso (instalación, scripts, pruebas y revisión de tipos), (d) salida esperada y casos negativos probados. El README dice *cómo usarlo*; la nota registra *qué se aprendió*.

### 5.1 Lenguaje: TypeScript (obligatorio)

- Extensión `.ts` para scripts, módulos y pruebas (`*.test.ts`).
- Cada ejercicio trae su `tsconfig.json` con `"strict": true`, `"module": "NodeNext"` y `"moduleResolution": "NodeNext"`. Verifica las opciones en la documentación vigente.
- **Ejecutar:** `npx tsx scripts/archivo.ts`. **Pruebas:** `node --import tsx --test test/*.test.ts`. **Revisar tipos:** `npx tsc --noEmit`, que debe pasar sin errores antes de dar el ejercicio por terminado.
- Tipos explícitos en firmas, interfaces con nombre para estructuras de datos. Prohibido `any` salvo que se justifique en un comentario.
- Si un paquete no trae tipos, instala los `@types/...` o declara los mínimos y anótalo en `NOTA.md`.

### Preparación inicial (una sola vez)

- **Node.js 22 o superior**, npm y git (verifica con `node -v`).
- Una cuenta en `console.ar.io` con **créditos mínimos de prueba** y su método de autenticación (llave o wallet de prueba, nunca una con fondos reales significativos). Detalle en el ejercicio 00.

### Dependencias previstas (verificar nombres y versiones al instalar)

**TypeScript** (`typescript`, `tsx`, `@types/node`), `dotenv`, `@noble/hashes`, `node:test`, y el SDK de subida de ar.io/Turbo (nombre por confirmar en el ejercicio 00). Para el ejercicio 05 y 06 se necesitarán un saneador de SVG y una librería de PDF: **pregunta antes de elegirlas**.

## 6. Tabla de contenido: orden de los ejercicios

| # | Archivo | Tema | Depende de |
|---|---|---|---|
| 00 | `ejercicios/ejercicio-00-herramientas.md` | Cuenta, SDK, entorno de pruebas y tope de gasto | – |
| 01 | `ejercicios/ejercicio-01-subida-svg.md` | Subir un SVG, etiquetas y lectura | 00 |
| 02 | `ejercicios/ejercicio-02-costos-tamano.md` | Costos por tamaño y umbral gratuito | 00, 01 |
| 03 | `ejercicios/ejercicio-03-formato-id.md` | El id cabe en 32 bytes | 01 |
| 04 | `ejercicios/ejercicio-04-gateways-hash.md` | Lectura por varios gateways y verificación de hash | 01 |
| 05 | `ejercicios/ejercicio-05-sanitizador-svg.md` | SVG no confiable y render seguro | – |
| 06 | `ejercicios/ejercicio-06-plantilla-variables.md` | Variables, vista previa y PDF en el navegador | 05 |
| 99 | `ejercicios/99-cierre.md` | Resumen y decisiones | 00 a 06 |

Los ejercicios 05 y 06 no gastan créditos y se pueden hacer sin subir nada.

## 7. Plantilla de nota (`NOTA.md` dentro de la carpeta del ejercicio)

```
# Nota del ejercicio NN
Fecha:
Versiones usadas (Node, paquetes, SDK y servicio):
Código o datos copiados de otros ejercicios (y de cuál):
Qué hice:
Qué funcionó:
Qué falló o me sorprendió:
Nombres del SDK o endpoints que difirieron del plan:
Decisión para la especificación:
Costos o tiempos medidos (con fecha y tipo de cambio):
Preguntas abiertas:
```

## 8. Glosario mínimo

- **Arweave:** red de almacenamiento permanente de pago único.
- **ar.io:** red de gateways y servicios sobre Arweave. Su consola es https://console.ar.io/.
- **Turbo:** servicio de subida por lotes con créditos (antes ArDrive Turbo).
- **Data item / id:** elemento subido y su identificador; con él se lee y no cambia.
- **Gateway:** servidor HTTP que sirve datos de Arweave por id.
- **Tags:** pares clave-valor que se adjuntan a lo subido y permiten buscarlo.
- **Créditos:** saldo prepagado con el que se paga la subida.
- **Plantilla:** SVG genérico con variables que se rellenan con los datos del certificado.
