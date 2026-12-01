# Ejercicio 99: cierre

**Bloque:** documento | **Tiempo:** 1 a 2 h | **Depende de:** 00 a 10

## Objetivo

Consolidar lo aprendido en `resultados/RESUMEN.md`, para alimentar el diseño del almacenamiento de plantillas.

## Instrucciones para Claude Code

Con las notas de los ejercicios 00 a 10, generar `resultados/RESUMEN.md` con:

1. **Una línea por ejercicio:** qué se probó, en qué red y la conclusión.
2. **Mapa final de piezas y librerías** que sí se necesitan, con versiones.
3. **Decisiones para la especificación** (con enlace a cada nota): estructura en ArDrive, id que va on-chain, fórmula de créditos y tope de tamaño, fondeo, aislamiento y custodia, lectura y caché, lista blanca del saneador, manifiesto de variables y PDF.
4. **Tabla de costos** con fecha, versiones y tipo de cambio.
5. **Tabla de evidencia:** qué se probó en sandbox, qué en mainnet y **qué quedó solo documentado** (por ejemplo, USDC en Base si no se hizo la compra opcional).
6. **Hallazgos que contradicen** la sección 5 del `LEEME.md`.
7. **Riesgos abiertos:** precio, cupo gratis y por IP, dependencia de gateways y del servicio de subida, dependencias antiguas, custodia de llaves, publicaciones erróneas permanentes y `templateId` arbitrario.
8. **Qué guarda la base de datos** (plantillas válidas: id de datos, hash, entidad, estado) frente a lo que va on-chain.
9. **Preguntas abiertas.**

## Criterio de éxito

- `RESUMEN.md` existe, no copia notas enteras y cada decisión remite a su `NOTA.md`.
- Todo número lleva fecha, versión y tipo de cambio.

## Advertencias

- No reabrir ejercicios: si falta un dato, anotarlo como pregunta abierta.
- No dar por probado en mainnet lo que solo se probó en sandbox.
