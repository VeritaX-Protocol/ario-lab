# Ejercicio 03: formato del id y su guarda on-chain

**Bloque:** consola | **Dificultad:** baja | **Tiempo:** 1 h | **Depende de:** 01

## Objetivo

Confirmar si el id de lo subido cabe en 32 bytes para guardarlo en el campo `templateId` de una attestation (`bytes32` en EAS, `BytesN<32>` en Stellar) y convertirlo sin pérdida en ambos sentidos.

## Qué vas a entender

- Qué formato tiene el id (largo, alfabeto) y si todos los ids son de 32 bytes.
- La diferencia entre un item de lote y una transacción directa, si afecta al id.
- Cómo reconstruir la URL de lectura a partir del valor guardado.

## Instrucciones para Claude Code

### Archivos a crear

- `resultados/03-formato-id/datos-entrada.json` (ids de varias subidas del 01; anotar origen)
- `resultados/03-formato-id/src/id.ts` (`idABytes32`, `bytes32AId`)
- `resultados/03-formato-id/test/id.test.ts`

### Pasos

1. Decodificar los ids guardados (base64url) y comprobar el largo en bytes.
2. Implementar las dos conversiones con validación: largo exacto, alfabeto válido y rechazo de entradas malformadas.
3. Prueba de ida y vuelta con ids reales y con casos inválidos (largo incorrecto, caracteres no válidos, vacío).
4. Construir la URL de lectura desde el valor `bytes32` y comprobar que sirve la misma plantilla.
5. Anotar el tamaño que ocupa en el campo y qué pasaría si el servicio cambiara el formato del id.

## Criterio de éxito

- Todos los ids reales cumplen el largo de 32 bytes, o se documenta la excepción.
- Las pruebas pasan, incluidos los casos inválidos.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Qué debe hacer el visor si el `templateId` on-chain no es un id válido?
2. ¿Por qué guardar el id y no la URL completa?
3. ¿Qué riesgo hay si alguien emite directo en la cadena con un id arbitrario?

## Qué anotar

Largo real de los ids, formato de conversión y la decisión sobre el tipo del campo.
