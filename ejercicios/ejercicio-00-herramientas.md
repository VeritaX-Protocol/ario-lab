# Ejercicio 00: herramientas, wallets de prueba y guarda de red

**Bloque:** consola | **Dificultad:** media | **Tiempo:** 2 a 3 h | **Depende de:** –

| Ficha | |
|---|---|
| Piezas | ar.io (sandbox), Turbo, ArDrive |
| Librería | `ardrive-core-js`, `@ardrive/turbo-sdk` (solo instalar, auditar y consultar) |
| Red | Sandbox |
| ¿Se ve en ArDrive? | No aplica: no sube nada |

## Objetivo

Dejar listo el entorno, saber si las librerías son usables y garantizar que nada toque mainnet por accidente.

## Qué vas a entender

- Qué hace cada pieza (mapa del `LEEME.md`) y qué librería corresponde a cada una.
- La diferencia entre la wallet de Arweave de la entidad y la wallet de Base que paga.
- Que el SDK usa mainnet si no se le indica otra cosa.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/00-herramientas/`)

- `src/config.ts` (red, endpoints y tope de gasto desde `.env.local`)
- `src/guarda.ts` (`exigirSandbox(config)`: falla si algún endpoint no es del sandbox)
- `scripts/generar-wallets.ts`, `scripts/estado.ts`
- `test/guarda.test.ts`
- `.env.example`

### Pasos

1. Leer la página de avisos de dependencias del SDK (https://docs.ar.io/sdks/turbo-sdk/dependency-advisories/) **antes de instalar**.
2. Instalar con versiones fijas, ejecutar `npm audit` y revisar el árbol: versiones de `@ardrive/turbo-sdk` instaladas (se esperan dos líneas si `ardrive-core-js` sigue pidiendo la 1.x) y la de `axios`. **Mostrar el resultado al usuario y esperar su decisión** si hay avisos altos o críticos.
3. Implementar la guarda con lista permitida de dominios del sandbox. Probar que rechaza endpoints de mainnet, valores vacíos y dominios parecidos.
4. Generar **dos wallets de Arweave de prueba** (entidad A y entidad B) y una de Base Sepolia, en `wallets/`. No imprimir llaves; mostrar solo direcciones. Nunca fondearlas con valor real.
5. `estado.ts`: consulta la salud de los servicios del sandbox, el saldo y el cupo gratis de cada wallet.
6. Indicar al usuario qué pasos del faucet hace a mano.

## Criterio de éxito

- `estado.ts` muestra servicios disponibles, direcciones, saldo y cupo, sin secretos.
- La prueba de la guarda pasa, incluidos los casos de rechazo.
- `git status` no muestra ninguna llave.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Qué wallet firma el archivo y cuál paga los créditos?
2. ¿Qué pasaría sin la guarda si falta una variable de configuración?
3. ¿Qué se pierde si se extravía la llave de una entidad?

## Qué anotar

Versiones, resultado de la auditoría, decisión sobre los avisos y diferencias con la sección 5 del `LEEME.md`.
