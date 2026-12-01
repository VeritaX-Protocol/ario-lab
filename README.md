# ario-lab

**Laboratorio conceptual. No es código de producto.**

Ejercicios cortos y desechables para entender cómo guardar **plantillas de certificado (SVG)** en **Arweave** de modo que **se vean en [ArDrive](https://ardrive.io/)**, cuánto cuesta y cómo paga cada entidad solo sus diseños. El objetivo es tener criterio al diseñar el motor propio de [VeritaX Protocol](https://github.com/VeritaX-Protocol), no construir el producto.

```
SVG → ardrive-core-js (ArFS) → Turbo (sube y cobra) → Arweave ─┬→ app.ardrive.io (la entidad lo ve)
                                                               └→ gateway ar.io (el visor lo carga)
```

- **Librería principal:** `ardrive-core-js`. `@ardrive/turbo-sdk` se usa para cotizar, fondear y como contraste. El [mapa de piezas](LEEME.md#2-mapa-de-piezas-para-no-confundirlas) explica la diferencia entre ArDrive, Turbo y ar.io.
- **Red:** sandbox de ar.io (testnet, datos efímeros). Solo el ejercicio 10 sube a mainnet, porque lo del sandbox no llega a Arweave real.
- **Pago:** una wallet de Arweave por entidad, con créditos fondeados con USDC en Base.
- **Datos:** solo SVG de prueba inventados.
- **Relacionados:** [eas-lab](https://github.com/VeritaX-Protocol/eas-lab) y [sas-lab](https://github.com/VeritaX-Protocol/sas-lab).

Cada ejercicio es un proyecto TypeScript autocontenido en `resultados/NN-nombre/`. Reglas, preparación y plantilla de nota: [LEEME.md](LEEME.md).

## Ejercicios y estado

| # | Ejercicio | Qué se aprende | Red | Estado |
|---|---|---|---|---|
| 00 | [Herramientas](ejercicios/ejercicio-00-herramientas.md) | Librerías, wallets de prueba y guarda de red | Sandbox | Planteado |
| 01 | [Subida directa con Turbo](ejercicios/ejercicio-01-subida-turbo.md) | Qué queda y qué falta sin ArFS | Sandbox | Planteado |
| 02 | [Subida a ArDrive con ArFS](ejercicios/ejercicio-02-ardrive-arfs.md) | Unidad por entidad, carpeta y archivo | Sandbox | Planteado |
| 03 | [Los ids](ejercicios/ejercicio-03-ids.md) | Cuál va on-chain y cómo cabe en 32 bytes | Sandbox | Planteado |
| 04 | [Costos](ejercicios/ejercicio-04-costos.md) | Precio por tamaño y cupo gratis | Sandbox y cotización | Planteado |
| 05 | [Fondeo por entidad](ejercicios/ejercicio-05-fondeo.md) | Pagar desde Base y acreditar a la wallet Arweave | Sandbox y cotización | Planteado |
| 06 | [Aislamiento](ejercicios/ejercicio-06-aislamiento.md) | Que una entidad no pague lo de otra | Sandbox | Planteado |
| 07 | [Lectura y gateways](ejercicios/ejercicio-07-lectura-gateways.md) | Wayfinder, hash y caché | Sandbox | Planteado |
| 08 | [Saneador de SVG](ejercicios/ejercicio-08-sanitizador-svg.md) | La plantilla como código no confiable | Sin red | Planteado |
| 09 | [Plantilla con variables](ejercicios/ejercicio-09-plantilla-variables.md) | Variables, vista previa y PDF | Sin red | Planteado |
| 10 | [Prueba final en mainnet](ejercicios/ejercicio-10-mainnet.md) | **Ver la plantilla en ArDrive** | Mainnet | Planteado |
| 99 | [Cierre](ejercicios/99-cierre.md) | Resumen y decisiones | – | Planteado |

**Ruta sugerida:** 00 → 01 → 02 → 03 → 04 → 05 → 06 → 07; 08 → 09 en cualquier momento; 10 y 99 al final.

## Estado

Solo están planteados los ejercicios. No se ha ejecutado ninguno y `resultados/` se crea al empezar el primero.

## Fuera de este laboratorio

El motor, el back office, la base de datos de producto, el cifrado de datos personales, la política de intentos de verificación y la interfaz web de producto.
