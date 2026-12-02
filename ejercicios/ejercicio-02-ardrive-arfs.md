# Ejercicio 02: subida a ArDrive con ArFS

**Bloque:** consola + navegador | **Dificultad:** alta | **Tiempo:** 4 a 6 h | **Depende de:** 00, 01

| Ficha | |
|---|---|
| Piezas | ArFS, Turbo, gateway del sandbox, wallet de la entidad |
| Librería | `ardrive-core-js` (versión Node en la parte A, versión `/web` en la parte B). Apoyo: `ardrive-cli` |
| Red | Sandbox |
| ¿Se ve en ArDrive? | **No se espera en `app.ardrive.io`** (lo del sandbox no llega a Arweave real). Aquí se verifica la estructura ArFS y la identidad dueña; la vista en ArDrive es el ejercicio 10 |

## Objetivo

- **Parte A (Node):** crear para una entidad de prueba una **unidad pública**, una carpeta de plantillas y subir el SVG como archivo ArFS por Turbo. Valida la estructura.
- **Parte B (navegador):** repetirlo **firmando con la wallet de la entidad** (MetaMask) en una página mínima. Resuelve la incógnita central: qué identidad es dueña de la unidad.

## Qué vas a entender

- La jerarquía unidad → carpeta → archivo y que cada operación publica varios elementos.
- Qué datos y metadatos describen un archivo.
- Cómo se dirige `ardrive-core-js` a un servicio de Turbo distinto del predeterminado.
- Cuántas ventanas de firma ve el usuario por plantilla.

> **Punto de control.** No está probado que `ardrive-core-js` funcione de punta a punta contra el sandbox. **Si no funciona, detente**, documenta dónde falla y propón alternativas al usuario. No cambies a mainnet para esquivarlo.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/02-ardrive-arfs/`)

- `src/ardrive.ts` (cliente Node apuntando al sandbox: URL de Turbo y gateway)
- `scripts/crear-unidad.ts`, `scripts/subir-plantilla.ts`, `scripts/listar.ts`, `scripts/verificar-arfs.ts`
- `web/` (parte B: página mínima y su configuración; **preguntar al usuario** qué empaquetador usar)
- `datos-salida.json` (todos los ids devueltos)

### Parte A: Node con llave de prueba

1. Verificar en el paquete instalado los nombres reales de las funciones y cómo se configuran Turbo, el pago y el gateway. **Comprobar que ninguna petición sale a un endpoint de mainnet**, incluidas las lecturas internas de la librería.
2. Probar primero en modo simulación (`dryRun`, si existe) y revisar qué se enviaría.
3. Crear una unidad **pública** para la entidad A y una carpeta `plantillas`. Nombres inventados, sin datos personales.
4. Subir el SVG como archivo público y guardar y explicar cada id devuelto.
5. Listar la unidad con la librería y comprobar que el archivo aparece.
6. Leer el contenido por su id de datos y compararlo byte a byte.
7. Comprobar por GraphQL las etiquetas ArFS y comparar con el ejercicio 01.
8. Opcional: listar la misma unidad con `ardrive-cli` apuntando al gateway del sandbox.

### Parte B: navegador con MetaMask (el usuario participa)

Requiere una **cuenta nueva de MetaMask, sin fondos**, creada solo para el laboratorio.

1. Crear una página local mínima con `ardrive-core-js/web`, con la guarda de red aplicada también en el navegador.
2. Conectar MetaMask y crear con ella la unidad y subir el SVG. Anotar **cada ventana de firma** que aparece y qué pide firmar.
3. Averiguar **quién figura como dueño** de la unidad y del archivo: la dirección EVM, una dirección de Arweave derivada o ninguna (error). Si la librería o ArFS no aceptan una firma EVM, anotar el error exacto.
4. Comprobar que se puede **listar** la unidad con esa identidad y que el contenido leído coincide.
5. Si MetaMask no sirve, y solo entonces, probar **Wander** (wallet de Arweave) con otra cuenta nueva de prueba, y anotar qué carga adicional supone para el usuario.
6. Responder a la incógnita central del `LEEME.md`: posibilidad 1, 2 o 3.

## Criterio de éxito

- La parte A lista unidad, carpeta y archivo desde el sandbox, y el contenido leído es idéntico.
- La parte B responde, con evidencia, qué wallet es dueña y cuántas firmas pide cada plantilla; o documenta con precisión por qué no funciona.
- Queda una tabla con cada elemento publicado, su tamaño y para qué sirve.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Cuántos elementos se publicaron para dejar un solo SVG en una carpeta?
2. ¿Por qué la unidad debe ser pública en este diseño?
3. Si la entidad cambia de wallet, ¿qué pasa con sus plantillas ya subidas y con los certificados ya emitidos?

## Qué anotar

Si la librería funciona en el sandbox, configuración exacta, ids obtenidos, número y tamaño de los elementos, identidad dueña con MetaMask, ventanas de firma por plantilla y cualquier petición inesperada.
