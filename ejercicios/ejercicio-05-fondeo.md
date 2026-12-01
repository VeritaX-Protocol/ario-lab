# Ejercicio 05: fondeo por entidad

**Bloque:** consola | **Dificultad:** media | **Tiempo:** 3 h | **Depende de:** 00, 04

| Ficha | |
|---|---|
| Piezas | Turbo (pagos), Base |
| Librería | `@ardrive/turbo-sdk` |
| Red | Sandbox (Base Sepolia con ETH de prueba) y cotización de solo lectura |
| ¿Se ve en ArDrive? | El saldo pertenece a la wallet Arweave de la entidad; en mainnet se comprueba en el 10 |

## Objetivo

Pagar desde una wallet de **Base** y que los créditos queden en la **dirección Arweave de la entidad**.

## Qué vas a entender

- Quién paga y quién recibe los créditos son wallets distintas.
- Los créditos no son reembolsables ni retirables.
- Qué parte del flujo con USDC **no** se puede probar en testnet.

Límite conocido (verificar): el sandbox lista `base-eth` en Base Sepolia como vía opcional y `solana-usdc` como USDC de prueba. **No lista USDC en Base.** La app de ArDrive tampoco acepta USDC.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/05-fondeo/`)

- `src/pagos.ts`, `scripts/fondear.ts`, `scripts/saldo.ts`, `scripts/historial.ts`, `scripts/cotizar-usdc.ts`

### Pasos

1. Pasar por la guarda. El usuario consigue ETH de Base Sepolia en el faucet.
2. Verificar en el paquete instalado el nombre real del parámetro de destino (`destinationAddress` o `turboCreditDestinationAddress`).
3. Fondear un monto pequeño de prueba desde Base Sepolia con destino a la dirección Arweave de la entidad A.
4. Comprobar que el saldo sube en A, y no en la pagadora ni en B.
5. Casos negativos: dirección destino malformada (**validar antes de pagar**), fondos insuficientes y transacción pendiente. Guardar el hash de cada transacción para poder reclamarla.
6. Cómo conciliar: qué datos permiten saber qué pago de Base corresponde a qué entidad.
7. Para USDC en Base: **solo cotizar y documentar** el flujo (`base-usdc`, fondeo previo, pago al momento y x402). No ejecutar pagos reales.
8. Probar si el destino puede indicarse desde `console.ar.io` y documentarlo (sin pagar).

## Criterio de éxito

- Créditos de prueba acreditados en la wallet Arweave de A, con el hash del pago.
- Documento con las diferencias entre lo probado con `base-eth` y lo que queda por probar con USDC.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Qué pasa si se envían créditos a la dirección equivocada?
2. ¿Conviene que cada entidad pague desde su propia wallet de Base, o que la plataforma pague y le cobre?
3. ¿Qué registro necesitas para contabilidad?

## Qué anotar

Parámetro real, tiempos de acreditación, comisiones observadas y lo no probado con USDC.
