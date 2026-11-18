# Ejercicio 00: herramientas, cuenta y tope de gasto

**Bloque:** consola | **Dificultad:** baja | **Tiempo:** 1 a 2 h | **Depende de:** –

## Objetivo

Dejar listo el entorno y saber qué ofrece hoy el servicio de subida de la consola de ar.io, sin subir nada importante.

## Qué vas a entender

- Cómo se llama hoy el servicio, qué SDK usa y cómo se autentica.
- Si existe un entorno de pruebas sin costo real.
- Cómo se compran y se consultan los créditos.

## Instrucciones para Claude Code

### Archivos a crear

- `resultados/00-herramientas/scripts/estado.ts` (consulta saldo y datos de la cuenta, sin subir nada)
- `resultados/00-herramientas/src/config.ts` (lee endpoints, gateways y tope de gasto desde `.env.local`)
- `resultados/00-herramientas/.env.example`

### Pasos

1. Leer la documentación vigente de https://console.ar.io/ y de su SDK de subida. Anotar nombre del servicio, paquete, versión y método de autenticación.
2. Confirmar si hay entorno de pruebas (endpoint y moneda de prueba) y cómo se usa.
3. Pedir al usuario que cree la cuenta y la llave de prueba. **No generar ni imprimir llaves reales.** Guardar solo en `.env.local`.
4. Definir, junto con el usuario, el **tope de gasto** del laboratorio y guardarlo en configuración.
5. Escribir `estado.ts`: muestra versión del SDK, endpoint usado y saldo, sin imprimir secretos.

## Criterio de éxito

- `estado.ts` imprime el saldo de la cuenta de prueba y el endpoint, sin secretos.
- `npx tsc --noEmit` pasa.
- `NOTA.md` contesta: nombre actual del servicio, paquete, método de autenticación, existencia del entorno de pruebas y tope de gasto.

## Preguntas de comprensión

1. ¿Qué diferencia hay entre pagar con créditos y pagar directo en Arweave?
2. ¿Qué pasa si se acaban los créditos a mitad de una subida?
3. ¿Qué cuenta usaría la plataforma en producción para pagar las plantillas de las entidades?

## Qué anotar

Nombre y versión del servicio y del SDK, autenticación, entorno de pruebas (sí o no), tope de gasto y cualquier diferencia con lo que supone `LEEME.md`.
