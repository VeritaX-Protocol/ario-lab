# 00: herramientas, wallets de prueba y guarda de red

## Qué hace
Deja listo el entorno del laboratorio sin subir nada: instala las librerías, genera wallets de prueba, **impide trabajar contra mainnet por configuración** y consulta el sandbox de ar.io. Ilustra la diferencia entre la wallet de Arweave de cada entidad (firma y recibe créditos) y la wallet de Base (paga).

## Requisitos
- Node.js 22.12 o superior.
- No hacen falta fondos ni faucet.

## Cómo correrlo
```bash
npm ci --ignore-scripts
cp .env.example .env.local        # y completar con los valores de abajo
npx tsx scripts/generar-wallets.ts
npx tsx scripts/estado.ts
node --import tsx --test test/*.test.ts
npx tsc --noEmit
```

`.env.local`:
```
NETWORK=sandbox
UPLOAD_URL=https://upload.services.ar-io.dev
PAYMENT_URL=https://payment.services.ar-io.dev
GATEWAY_URL=https://ar-io.dev
BASE_RPC_URL=https://sepolia.base.org
MAX_SPEND_USD=0
```

`generar-wallets.ts` solo crea lo que no existe, en `wallets/` (ignorada por git), y muestra únicamente direcciones. Las llaves son de prueba: **nunca las fondees con valor real** ni las reutilices en el ejercicio 10.

## Salida esperada
- Subida, pago y gateway responden HTTP 200.
- Entidades A y B: saldo `0` y cupo gratis del sandbox.
- Base Sepolia: chainId `84532` y saldo en wei.
- El aviso `bigint: Failed to load bindings` es esperado: se instala sin scripts y se usa la versión en JavaScript.

## Casos negativos probados
La guarda rechaza: red distinta de `sandbox`, tope de gasto distinto de `0`, variables vacías, endpoints de mainnet, dominios parecidos, credenciales en la URL, otro puerto, otra ruta, `http` y un servicio puesto en el lugar de otro.

```bash
UPLOAD_URL=https://upload.ardrive.io npx tsx scripts/estado.ts   # debe fallar antes de conectarse
```

## Límite de la guarda
Revisa **la configuración**, no intercepta las peticiones que las librerías hagan por dentro. El ejercicio 02 debe comprobarlo con `ardrive-core-js`.
