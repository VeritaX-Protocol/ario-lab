# Ejercicio 10: prueba final en mainnet (ver la plantilla en ArDrive)

**Bloque:** consola + navegador | **Dificultad:** media | **Tiempo:** 2 a 3 h | **Depende de:** 02, 03, 07, 08

| Ficha | |
|---|---|
| Piezas | ArFS, Turbo, Arweave, ArDrive |
| Librería | `ardrive-core-js` |
| Red | **Mainnet** |
| ¿Se ve en ArDrive? | **Sí: es el criterio de éxito del laboratorio** |

## Objetivo

Demostrar el recorrido completo: una plantilla subida por código **se ve en `app.ardrive.io`** y el visor la carga por su id de datos.

> **Irreversible.** Lo que se suba es **público y permanente**. No se puede borrar. Es obligatorio, pero **cada subida requiere confirmación expresa del usuario**.

## Antes de subir (lista de control, todo marcado)

- [ ] El ejercicio 02 funcionó completo en el sandbox.
- [ ] El SVG es de prueba, sin datos personales, logos ni firmas reales, sin marcas de terceros, y pasó el saneador del 08.
- [ ] Los nombres de unidad, carpeta, archivo y etiquetas no tienen datos personales.
- [ ] Cada archivo mide menos del límite gratuito vigente y `getFreeStatus()` confirma cupo suficiente. Si algo tiene costo, **detenerse e informar** el monto.
- [ ] Se usa la **identidad que resultó del ejercicio 02, parte B** (por ejemplo una cuenta de MetaMask nueva), **sin fondos y solo para este ejercicio**, con su respaldo guardado. La firma la hace el **usuario en su navegador**: Claude Code no maneja esa llave.
- [ ] Se mostró al usuario la lista exacta de lo que se publicará (con `dryRun` si existe) y **lo aprobó**.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/10-mainnet/`)

- `src/guarda-mainnet.ts` (exige una variable explícita de confirmación y un tope de gasto de 0 salvo autorización)
- `scripts/plan.ts` (solo muestra lo que se publicaría), `scripts/verificar.ts`
- `web/` (la página del ejercicio 02, parte B, copiada y apuntando a mainnet con confirmación explícita)
- `datos-salida.json`

### Pasos

1. Ejecutar `plan.ts` y esperar la aprobación.
2. **El usuario**, desde la página y con su wallet, crea la unidad pública y la carpeta, y sube **una** plantilla. Anotar cada ventana de firma.
3. Guardar todos los ids que devuelva.
4. **El usuario** abre `app.ardrive.io` y comprueba que ve la unidad, la carpeta y el archivo. Probar las dos formas:
   - con el enlace de la unidad pública, sin iniciar sesión (verificar que exista esta vía);
   - iniciando sesión con la wallet de prueba (el usuario carga la llave; Claude no la muestra).
5. Anotar cuánto tardó en aparecer.
6. Leer por el id de datos desde al menos dos gateways con el código del 07 y verificar el hash.
7. Registrar el id con la lógica del ejercicio 06 (copiada) y comprobar que el servidor valida el dueño del item contra la wallet declarada.
8. Volver a comprobar pasados unos días, después del plazo en que caducaría el sandbox.

## Compra de créditos con USDC (opcional, aparte)

Solo si el usuario lo pide: fondear el **monto mínimo (USD 5)** con USDC en Base hacia la dirección de la entidad de prueba, para validar con dinero real lo que el 05 solo probó en Base Sepolia. Gasta dinero real (con la comisión de Turbo, unos USD 3,25 llegan como créditos) y los créditos no son reembolsables. Requiere su propia confirmación; el usuario maneja su wallet de Base y firma él mismo.

## Criterio de éxito

- El usuario confirma que **ve la plantilla en ArDrive**.
- El contenido leído por id desde los gateways coincide con el original.
- Se anota el costo real (se espera cero si cabe en el cupo) y el cupo consumido.

## Preguntas de comprensión

1. ¿Qué diferencia hubo entre el sandbox y mainnet?
2. ¿Qué habrías hecho si el diseño hubiera quedado mal?
3. ¿Qué pasos de este ejercicio debe tener el back office antes de publicar una plantilla de una entidad?

## Qué anotar

Capturas o evidencia de la vista en ArDrive, tiempos, ids, cupo consumido y diferencias con el sandbox.
