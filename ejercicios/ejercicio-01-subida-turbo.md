# Ejercicio 01: subida directa con Turbo y tipos de firma

**Bloque:** consola | **Dificultad:** media | **Tiempo:** 2 a 3 h | **Depende de:** 00

| Ficha | |
|---|---|
| Piezas | Turbo, gateway del sandbox |
| Librería | `@ardrive/turbo-sdk` |
| Red | Sandbox |
| ¿Se ve en ArDrive? | **No se espera:** no se crean datos ArFS |

## Objetivo

1. Subir un SVG con Turbo "a secas" para entender qué es el transporte y qué le falta para ser un archivo de ArDrive. **No es el camino del producto.**
2. Averiguar **qué tipos de firma acepta el sandbox**: una llave de Arweave y una llave EVM (la de Base). Es la primera pista para la incógnita central del `LEEME.md`.

## Qué vas a entender

- Qué devuelve una subida y cómo se lee por id.
- Que el dueño del archivo, el saldo y el cupo gratis quedan asociados a la dirección que firma.
- Que tener un id no es lo mismo que tener un archivo en ArDrive.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/01-subida-turbo/`)

- `plantilla-ejemplo.svg` (inventada, con `{{titulo}}`, `{{entidad}}`, `{{fecha}}`; sin datos personales)
- `scripts/subir.ts`, `scripts/leer.ts`, `scripts/etiquetas.ts`, `scripts/firmas.ts`
- `datos-salida.json`

### Pasos

1. Pasar por la guarda de red. Copiar `wallets/` del 00 **con confirmación del usuario**.
2. Mostrar el SVG al usuario y pedir confirmación.
3. Subir con `Content-Type: image/svg+xml` y una etiqueta propia del laboratorio, **firmando con la llave de Arweave de la entidad A**. Verificar en el SDK el nombre real del firmador.
4. Leer por id desde el gateway del sandbox (`/raw/<id>`) y comparar byte a byte.
5. Consultar por GraphQL las etiquetas y el **dueño** del item. Confirmar que **no** tiene las de ArFS (`Drive-Id`, `File-Id`, `Entity-Type`, etc.; verificar los nombres en la especificación ArFS).
6. Repetir la subida **firmando con la llave EVM** (la de la wallet de Base del 00). Anotar si el sandbox la acepta, qué dirección figura como dueña y a qué dirección se descuenta el cupo gratis (`getFreeStatus`).
7. Si alguna firma se rechaza, anotar el error exacto y qué propone la documentación. **No** cambiar a otro tipo de firma sin avisar.
8. Subir el mismo archivo dos veces con la misma llave y comparar los ids.

## Criterio de éxito

- Queda una tabla: tipo de firma → aceptada o no, dirección dueña, id y cupo descontado.
- El contenido leído es idéntico al subido.
- Queda documentado qué etiquetas faltan para que sea un archivo ArFS.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Qué sabe Turbo sobre carpetas y nombres de archivo?
2. ¿Por qué ArDrive no podría listar este item en una unidad?
3. Si la llave EVM firma bien, ¿qué falta para que sea dueña de una unidad de ArDrive?

## Qué anotar

Id, tiempo hasta poder leerlo, firmas aceptadas y rechazadas con su error, etiquetas presentes y ausentes, y si subir lo mismo dos veces repite el id.
