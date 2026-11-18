# Ejercicio 04: gateways, caché y verificación de hash

**Bloque:** consola | **Dificultad:** media | **Tiempo:** 2 h | **Depende de:** 01

## Objetivo

Leer una plantilla desde varios gateways con respaldo automático, verificar su hash y guardarla en caché, para no depender de un solo servidor.

## Qué vas a entender

- Que los datos son permanentes pero el acceso HTTP depende de los gateways.
- Cómo se comportan varios gateways en latencia y disponibilidad.
- Por qué el hash del contenido descargado debe verificarse siempre.

## Instrucciones para Claude Code

### Archivos a crear

- `resultados/04-gateways-hash/datos-entrada.json` (id y hash SHA-256 de la plantilla del 01; anotar origen)
- `resultados/04-gateways-hash/src/leer.ts` (`leerPlantilla(id)`: prueba gateways en orden, verifica hash, usa caché)
- `resultados/04-gateways-hash/scripts/medir-gateways.ts`
- `resultados/04-gateways-hash/test/leer.test.ts`

### Pasos

1. Listar al menos dos gateways desde configuración (verificar los vigentes en la documentación de ar.io).
2. Medir latencia y éxito de cada uno en varias lecturas.
3. Implementar `leerPlantilla` con orden de gateways, tiempo máximo por intento y paso al siguiente si falla.
4. Verificar el hash SHA-256 del contenido contra el esperado. Si no coincide, **rechazar** y probar otro gateway.
5. Cachear en disco local por id (el id es inmutable, así que la caché no caduca).
6. Pruebas con gateways simulados: uno caído, uno lento y uno que devuelve contenido alterado.

## Criterio de éxito

- Con el primer gateway caído, la lectura se completa con el siguiente.
- Un contenido alterado se rechaza por hash.
- Segunda lectura sale de la caché sin red.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Qué pasa con los certificados ya emitidos si desaparece un gateway?
2. ¿Dónde viviría la caché en producción?
3. ¿Quién guarda el hash esperado: la cadena o la base de datos?

## Qué anotar

Latencias por gateway, comportamiento ante fallos y dónde debe guardarse el hash esperado.
