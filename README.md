# ario-lab

**Laboratorio conceptual. No es código de producto.**

Ejercicios cortos y desechables para entender cómo guardar **plantillas de certificado (SVG)** en **Arweave** de modo que **se vean en [ArDrive](https://ardrive.io/)**, cuánto cuesta y cómo paga cada entidad solo sus diseños. El objetivo es tener criterio al diseñar el motor propio de [VeritaX Protocol](https://github.com/VeritaX-Protocol), no construir el producto.

```
Navegador de la entidad                              Servidor de VeritaX
  SVG ─► ardrive-core-js (ArFS) ─► Turbo ─► Arweave ─┬─► app.ardrive.io (la entidad lo ve)
  firma con la wallet de la entidad                  └─► gateway ar.io ◄── el servidor lee, valida y registra el id
```

- **Custodia (etapa 1):** cada entidad guarda su propia llave (MetaMask u otra wallet) y es responsable de su fondeo, en USDC sobre Base o con tarjeta. La plataforma no guarda llaves. Si más adelante conviene cargar con esa complejidad, se analizará aparte.
- **Librería principal:** `ardrive-core-js`. `@ardrive/turbo-sdk` se usa para cotizar, fondear y como contraste. El [mapa de piezas](LEEME.md#2-mapa-de-piezas-para-no-confundirlas) explica la diferencia entre ArDrive, Turbo y ar.io.
- **Red:** sandbox de ar.io (testnet, datos efímeros). Solo el ejercicio 10 sube a mainnet, porque lo del sandbox no llega a Arweave real.
- **Datos:** solo SVG de prueba inventados. Lo subido a Arweave es público por id.
- **Relacionados:** [eas-lab](https://github.com/VeritaX-Protocol/eas-lab) y [sas-lab](https://github.com/VeritaX-Protocol/sas-lab).

Cada ejercicio es un proyecto TypeScript autocontenido en `resultados/NN-nombre/`. Reglas, preparación y plantilla de nota: [LEEME.md](LEEME.md).

## Ejercicios y estado

| # | Ejercicio | Qué se aprende | Red | Estado |
|---|---|---|---|---|
| 00 | [Herramientas](ejercicios/ejercicio-00-herramientas.md) | Librerías, wallets de prueba y guarda de red | Sandbox | Hecho · [resultado](resultados/00-herramientas/) |
| 01 | [Subida directa y firmas](ejercicios/ejercicio-01-subida-turbo.md) | Qué firmas acepta el sandbox y qué falta sin ArFS | Sandbox | Planteado |
| 02 | [Subida a ArDrive con ArFS](ejercicios/ejercicio-02-ardrive-arfs.md) | Unidad y archivo; **qué identidad es dueña con MetaMask** | Sandbox | Planteado |
| 03 | [Los ids](ejercicios/ejercicio-03-ids.md) | Cuál va on-chain y plantillas registradas | Sandbox | Planteado |
| 04 | [Costos](ejercicios/ejercicio-04-costos.md) | Precio, cupo gratis por wallet y saldo del panel | Sandbox y cotización | Planteado |
| 05 | [Fondeo por la entidad](ejercicios/ejercicio-05-fondeo.md) | Pagar con USDC en Base o con tarjeta | Sandbox y cotización | Planteado |
| 06 | [Registro y aislamiento](ejercicios/ejercicio-06-aislamiento.md) | Qué valida el servidor sin llaves y cómo se separan las entidades | Sandbox | Planteado |
| 07 | [Lectura y gateways](ejercicios/ejercicio-07-lectura-gateways.md) | Wayfinder, hash y caché | Sandbox | Planteado |
| 08 | [Saneador de SVG](ejercicios/ejercicio-08-sanitizador-svg.md) | La plantilla como código no confiable | Sin red | Planteado |
| 09 | [Plantilla con variables](ejercicios/ejercicio-09-plantilla-variables.md) | Variables, vista previa, PDF y estados de verificación | Sin red | Planteado |
| 10 | [Prueba final en mainnet](ejercicios/ejercicio-10-mainnet.md) | **Ver la plantilla en ArDrive** | Mainnet | Planteado |
| 99 | [Cierre](ejercicios/99-cierre.md) | Resumen y decisiones | – | Planteado |

**Ruta sugerida:** 00 → 01 → 02 → 03 → 04 → 05 → 06 → 07; 08 → 09 en cualquier momento; 10 y 99 al final.

## Estado

El ejercicio 00 está hecho y pendiente de revisión. Los demás solo están planteados. La carpeta de cada ejercicio se crea al empezarlo.

## Fuera de este laboratorio

El motor, el back office, la base de datos de producto, el cifrado de datos personales, la política de intentos de verificación, la lista de emisores autorizados (resolver o contrato), una rampa de pago propia, la custodia de llaves por la plataforma y la interfaz web de producto.
