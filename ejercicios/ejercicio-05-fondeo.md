# Ejercicio 05: fondeo por la entidad

**Bloque:** consola | **Dificultad:** media | **Tiempo:** 3 a 4 h | **Depende de:** 00, 04

| Ficha | |
|---|---|
| Piezas | Turbo (pagos), Base, wallet de la entidad |
| Librería | `@ardrive/turbo-sdk` |
| Red | Sandbox (Base Sepolia con ETH y USDC de prueba) y cotización de solo lectura |
| ¿Se ve en ArDrive? | El saldo pertenece a la dirección de la entidad; en mainnet se comprueba en el 10 |

## Objetivo

Que **la entidad** pague desde su wallet de Base con USDC y que los créditos queden en **su** dirección, y mostrar su saldo restante como lo haría el panel. La plataforma **no** paga ni custodia nada.

## Qué vas a entender

- Quién paga y quién recibe los créditos, y cuándo son la misma dirección.
- Que los créditos no son reembolsables ni retirables.
- Qué cuesta realmente un fondeo de USD 5 (comisión de Turbo, gas en Base).
- Qué alternativas de pago existen (USDC en Base, tarjeta) y cuáles requieren cripto del usuario.

El sandbox acepta `base-usdc` en Base Sepolia (documentación y `/v1/info` del servicio de pago). **Verificar que funcione de verdad en el flujo.** La app de ArDrive no acepta USDC; sí lo aceptan el SDK, la CLI y `console.ar.io`.

## Instrucciones para Claude Code

### Archivos a crear (en `resultados/05-fondeo/`)

- `src/pagos.ts`, `scripts/fondear.ts`, `scripts/saldo.ts`, `scripts/historial.ts`, `scripts/cotizar-usdc.ts`, `rampas.md`

### Pasos

1. Pasar por la guarda. **El usuario** consigue ETH de Base Sepolia y USDC de prueba (verificar qué faucet entrega USDC en Base Sepolia).
2. Verificar en el paquete instalado el nombre real del parámetro de destino (`destinationAddress` o `turboCreditDestinationAddress`).
3. Fondear un monto pequeño con `base-usdc` desde la wallet de Base de prueba, con destino a la **dirección que usará la entidad** para subir (la identidad que resultó del ejercicio 02). Registrar cuántas transacciones y cuánto gas.
4. Comprobar que el saldo sube en esa dirección y no en otra.
5. Casos negativos: dirección destino malformada (**validar antes de pagar**), USDC insuficiente, sin ETH para el gas, y transacción pendiente. Guardar el hash de cada transacción.
6. Mostrar el saldo como lo haría el panel (créditos → USD, con el módulo del ejercicio 04 copiado) y cuántas plantillas rinde.
7. Probar la alternativa **tarjeta** con la tarjeta de prueba del sandbox (por ejemplo 4242 4242 4242 4242) y anotar si exige tener una wallet y qué datos pide.
8. En `rampas.md`, **solo documentar** (sin decidir): qué ofrece Turbo con tarjeta, qué haría falta para comprar USDC en Base dentro de la app, y por qué las comisiones fijas pesan en tickets de USD 5. El análisis de una rampa propia queda para después.
9. Para mainnet, **solo cotizar y documentar** el flujo (`base-usdc`, fondeo previo, pago al momento y x402). No ejecutar pagos reales.

## Criterio de éxito

- Créditos de prueba acreditados en la dirección de la entidad, con el hash del pago.
- `rampas.md` con las opciones y su carga para el usuario.
- Documento con las diferencias entre lo probado en sandbox y lo que queda por probar con USDC real.
- `npx tsc --noEmit` pasa.

## Preguntas de comprensión

1. ¿Qué pasa si se acreditan créditos a una dirección distinta de la que firma?
2. ¿Qué necesita tener hoy un club sin cripto para subir su primera plantilla?
3. ¿Qué dato necesita el panel para mostrar el saldo y de dónde lo saca?

## Qué anotar

Parámetro real, tiempos de acreditación, comisiones y gas observados, y qué se necesita para pagar con tarjeta.
