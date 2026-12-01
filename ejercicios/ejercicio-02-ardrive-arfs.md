# Ejercicio 02: subida a ArDrive con ArFS

**Bloque:** consola | **Dificultad:** alta | **Tiempo:** 3 a 5 h | **Depende de:** 00, 01

| Ficha | |
|---|---|
| Piezas | ArFS, Turbo, gateway del sandbox |
| Librería | `ardrive-core-js` (apoyo: `ardrive-cli`) |
| Red | Sandbox |
| ¿Se ve en ArDrive? | **No se espera en `app.ardrive.io`** (lo del sandbox no llega a Arweave real). Aquí se verifica la estructura ArFS; la vista en ArDrive es el ejercicio 10 |

## Objetivo

Crear para una entidad una **unidad pública**, una carpeta de plantillas y subir el SVG como archivo ArFS, enviado por Turbo.

## Qué vas a entender

- La jerarquía unidad → carpeta → archivo y que cada operación publica varios elementos.
- Qué datos y metadatos describen un archivo.
- Cómo se dirige `ardrive-core-js` a un servicio de Turbo distinto del predeterminado.

> **Punto de control.** No está probado que `ardrive-core-js` funcione de punta a punta contra el sandbox (subida, pago y consultas al gateway). **Si no funciona, detente**, documenta dónde falla y propón alternativas al usuario. No cambies a mainnet para esquivarlo.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/02-ardrive-arfs/`)

- `src/ardrive.ts` (crea el cliente apuntando al sandbox: URL de Turbo y gateway)
- `scripts/crear-unidad.ts`, `scripts/subir-plantilla.ts`, `scripts/listar.ts`
- `scripts/verificar-arfs.ts` (consulta por GraphQL)
- `datos-salida.json` (todos los ids devueltos)

### Pasos

1. Verificar en el paquete instalado los nombres reales de las funciones y cómo se configuran Turbo, el pago y el gateway. **Comprobar que ninguna petición sale a un endpoint de mainnet**, incluidas las lecturas internas de la librería.
2. Probar primero en modo simulación (`dryRun`, si existe) y revisar qué se enviaría.
3. Crear una unidad **pública** para la entidad A y una carpeta `plantillas`. Nombres inventados, sin datos personales.
4. Subir el SVG como archivo público.
5. Guardar y explicar cada id devuelto.
6. Listar la unidad con la librería y comprobar que el archivo aparece.
7. Leer el contenido por su id de datos y compararlo byte a byte.
8. Comprobar por GraphQL las etiquetas ArFS y comparar con el ejercicio 01.
9. Opcional: listar la misma unidad con `ardrive-cli` apuntando al gateway del sandbox.

## Criterio de éxito

- La librería lista unidad, carpeta y archivo desde el sandbox.
- El contenido leído es idéntico al original.
- Queda una tabla: cada elemento publicado, su tamaño y para qué sirve.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Cuántos elementos se publicaron para dejar un solo SVG en una carpeta?
2. ¿Por qué la unidad debe ser pública en este diseño?
3. ¿Conviene una unidad por entidad o varias?

## Qué anotar

Si la librería funciona en el sandbox, configuración exacta, ids obtenidos, número y tamaño de los elementos y cualquier petición inesperada.
