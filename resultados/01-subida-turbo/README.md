# 01: subida directa con Turbo y tipos de firma

## Qué hace
Sube la plantilla `plantilla-ejemplo.svg` al **sandbox** de ar.io usando solo el SDK de Turbo (sin ArFS), con dos tipos de firma: la llave de **Arweave** de la entidad A y la llave **EVM** de la wallet de Base. Luego la lee por id, consulta sus etiquetas y su dueño por GraphQL y mide a qué dirección se le descuenta el cupo gratis. Ilustra que **tener un id no es tener un archivo en ArDrive**.

## Requisitos
- Haber hecho el ejercicio 00 (de ahí vienen `.env.local` y `wallets/`, copiados con confirmación).
- Node.js 22.12 o superior. No hacen falta fondos: las subidas caben en el cupo gratis del sandbox.

## Cómo correrlo
```bash
npm ci --ignore-scripts
npx tsx scripts/cupo.ts                 # cupo y saldo ANTES (solo direcciones públicas)
npx tsx scripts/subir.ts arweave        # sube con la llave de Arweave
npx tsx scripts/subir.ts evm            # sube con la llave EVM
npx tsx scripts/leer.ts <id>            # lee por /raw/<id> y compara byte a byte
npx tsx scripts/etiquetas.ts <id>       # etiquetas, dueño y etiquetas ArFS presentes
npx tsx scripts/firmas.ts               # tabla comparativa de todas las subidas
npx tsx scripts/propietario.ts          # de dónde sale el owner de la firma EVM
node --import tsx --test test/*.test.ts
npx tsc --noEmit
```
Cada `subir.ts` añade una fila a `datos-salida.json`. Los ids del sandbox **caducan a los ~3 días**: pasado ese plazo hay que volver a subir.

## Salida esperada
- `winc: '0'` en todas las subidas (cupo gratis).
- Lectura `idéntico: true`.
- `etiquetas ArFS presentes: []`: el item solo tiene `Content-Type` y `App-Name`.
- `propietario.ts` imprime `coincide: true`.

## Casos negativos probados
La guarda de red (copiada del 00) rechaza mainnet y dominios parecidos: 23 pruebas. Ninguna firma fue rechazada por el sandbox, así que no hubo errores de firma que anotar.

## Aviso
Los clientes autenticados se construyen siempre con `gatewayUrl` del RPC de Base Sepolia y con los endpoints del sandbox; el SDK usa mainnet por defecto.
