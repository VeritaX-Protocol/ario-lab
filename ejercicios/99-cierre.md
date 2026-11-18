# Ejercicio 99: cierre

**Bloque:** documento | **Tiempo:** 1 a 2 h | **Depende de:** 00 a 06

## Objetivo

Consolidar lo aprendido en `resultados/RESUMEN.md`, listo para alimentar el diseño del almacenamiento de plantillas del producto.

## Instrucciones para Claude Code

Cuando los ejercicios 00 a 06 tengan `NOTA.md`, generar `resultados/RESUMEN.md` con:

1. **Una línea por ejercicio:** qué se probó y la conclusión.
2. **Decisiones para la especificación** (copiar de cada nota, con enlace): servicio y SDK, umbral gratuito, fórmula de créditos y tope de tamaño, tipo del campo `templateId`, lista de gateways y caché, lista blanca del saneador, forma del manifiesto de variables, opción de PDF.
3. **Tabla de costos** tamaño → costo, con fecha, moneda y tipo de cambio.
4. **Hallazgos que contradicen lo supuesto** en `LEEME.md` (nombre del servicio, umbral gratuito, entorno de pruebas, formato del id).
5. **Riesgos abiertos:** variación del precio, dependencia de gateways, cambios de condiciones del servicio, plantillas mal subidas que no se pueden borrar, emisión directa con `templateId` arbitrario.
6. **Qué debe guardar la base de datos** (registro de plantillas válidas: id, hash, entidad, estado) frente a lo que va on-chain.
7. **Re-medición pendiente:** qué números conviene repetir antes de fijar precios.
8. **Preguntas abiertas** para el diseño.

## Criterio de éxito

- `RESUMEN.md` existe, no copia notas enteras y cada decisión remite a su `NOTA.md`.
- Todo número lleva fecha, versión del servicio y tipo de cambio.

## Advertencias

- No reabrir ejercicios: si falta un dato, anotarlo como pregunta abierta.
- No afirmar condiciones del servicio que no se hayan verificado en la documentación vigente.
