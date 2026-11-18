# ario-lab

**Laboratorio conceptual. No es código de producto.**

Ejercicios cortos y desechables para entender cómo guardar **plantillas de certificado (SVG)** en **Arweave** con el servicio de subida de la consola de [ar.io](https://console.ar.io/) (antes ArDrive Turbo): cuánto cuesta, qué id devuelve, cómo se lee y cómo se renderiza de forma segura. El objetivo es tener criterio al diseñar el motor propio de [VeritaX Protocol](https://github.com/VeritaX-Protocol), no construir el producto.

- **Datos:** solo SVG de prueba inventados. Todo lo subido a Arweave es público y permanente.
- **Lo explorado puede diferir del diseño final.** El código es desechable; sus conclusiones alimentan el diseño.
- **Relacionados:** [eas-lab](../eas-lab) (EAS en Base Sepolia) y [sas-lab](../sas-lab) (Soroban en Stellar).

Cada ejercicio es un proyecto TypeScript autocontenido en `resultados/NN-nombre/`. Reglas, preparación y plantilla de nota: [LEEME.md](LEEME.md).

## Ejercicios y estado

| # | Ejercicio | Qué se aprende | Estado |
|---|---|---|---|
| 00 | [Herramientas](ejercicios/ejercicio-00-herramientas.md) | Cuenta, SDK vigente, entorno de pruebas, tope de gasto | Planteado |
| 01 | [Subida de un SVG](ejercicios/ejercicio-01-subida-svg.md) | Subir, etiquetar y leer una plantilla | Planteado |
| 02 | [Costos por tamaño](ejercicios/ejercicio-02-costos-tamano.md) | Umbral gratuito, precio por tamaño, regla de créditos | Planteado |
| 03 | [Formato del id](ejercicios/ejercicio-03-formato-id.md) | Si el id cabe en 32 bytes para guardarlo on-chain | Planteado |
| 04 | [Gateways y hash](ejercicios/ejercicio-04-gateways-hash.md) | Lectura por varios gateways, caché y verificación | Planteado |
| 05 | [Saneador de SVG](ejercicios/ejercicio-05-sanitizador-svg.md) | Tratar la plantilla como código no confiable | Planteado |
| 06 | [Plantilla con variables](ejercicios/ejercicio-06-plantilla-variables.md) | Variables vs schema, vista previa, PDF en el navegador | Planteado |
| 99 | [Cierre](ejercicios/99-cierre.md) | Resumen y decisiones para el diseño | Planteado |

**Ruta sugerida:** 00 → 01 → 02, 03 y 04 (en cualquier orden después de 01), 05 → 06 sin gasto, y 99 al final.

## Estado

Solo están planteados los ejercicios. No se ha ejecutado ninguno y la carpeta `resultados/` se crea al empezar el primero.

## Fuera de este laboratorio

El motor, el back office, la base de datos de producto, el cifrado de datos personales, la política de intentos de verificación y la interfaz web de producto.
