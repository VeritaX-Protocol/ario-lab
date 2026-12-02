# Ejercicio 99: cierre

**Bloque:** documento | **Tiempo:** 1 a 2 h | **Depende de:** 00 a 10

## Objetivo

Consolidar lo aprendido en `resultados/RESUMEN.md`, para alimentar el diseño del almacenamiento de plantillas.

## Instrucciones para Claude Code

Con las notas de los ejercicios 00 a 10, generar `resultados/RESUMEN.md` con:

1. **Una línea por ejercicio:** qué se probó, en qué red y la conclusión.
2. **Respuesta a la incógnita central:** qué identidad (MetaMask, Arweave derivada o dos wallets) puede ser dueña de la unidad y firmar, y cuántas ventanas de firma pide cada plantilla.
3. **Mapa final de piezas y librerías** que sí se necesitan, con versiones, y cuáles corren en el navegador y cuáles en el servidor.
4. **Decisiones para la especificación** (con enlace a cada nota): estructura en ArDrive, id que va on-chain, tope de tamaño de plantilla, fondeo y saldo del panel, registro y aislamiento en el servidor, lectura y caché, lista blanca del saneador, manifiesto de variables y PDF.
5. **Qué se carga al usuario** (wallet, USDC y gas en Base o tarjeta, ventanas de firma, respaldo de la frase), con lo medido, y qué se evita por no custodiar llaves.
6. **Tabla de costos** con fecha, versiones y tipo de cambio, separando comisión de Turbo, gas y cupo gratis.
7. **Tabla de evidencia:** qué se probó en sandbox, qué en mainnet y **qué quedó solo documentado** (por ejemplo, USDC real en Base si no se hizo la compra opcional).
8. **Hallazgos que contradicen** la sección 5 del `LEEME.md`.
9. **Riesgos abiertos:** precio, cupo gratis y por IP, dependencia de gateways y del servicio de subida, dependencias antiguas (27 avisos altos del 00), pérdida o robo de llave de la entidad, publicaciones erróneas permanentes, `templateId` arbitrario y emisión por terceros con plantillas copiadas.
10. **Qué guarda la base de datos** (plantillas válidas: id de datos, entidad, hash, billetera, estado) frente a lo que va on-chain.
11. **Para después del laboratorio:** custodia de llaves por la plataforma (si conviene cargar con esa complejidad), rampa de pago, y mecanismos de lista de emisores (resolver y contrato por entidad).
12. **Preguntas abiertas.**

## Criterio de éxito

- `RESUMEN.md` existe, no copia notas enteras y cada decisión remite a su `NOTA.md`.
- Todo número lleva fecha, versión y tipo de cambio.

## Advertencias

- No reabrir ejercicios: si falta un dato, anotarlo como pregunta abierta.
- No dar por probado en mainnet lo que solo se probó en sandbox.
