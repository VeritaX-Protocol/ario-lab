# Ejercicio 08: SVG no confiable y render seguro

**Bloque:** consola + navegador mínimo | **Dificultad:** media | **Tiempo:** 2 a 3 h | **Depende de:** –

| Ficha | |
|---|---|
| Piezas | Ninguna de Arweave |
| Librería | Saneador (se elige con el usuario) |
| Red | Sin red |
| ¿Se ve en ArDrive? | No aplica |

## Objetivo

Tratar la plantilla como código no confiable: definir qué se permite en un SVG, rechazar o limpiar lo demás y renderizar aislado. No gasta créditos.

## Qué vas a entender

- Qué puede hacer un SVG malicioso (scripts, atributos de evento, recursos externos, `foreignObject`).
- Qué se debe permitir para que una plantilla se vea bien.
- Qué protege el aislamiento del render (iframe con sandbox, CSP) aunque falle el saneado.

## Instrucciones para Claude Code

### Archivos a crear

- `resultados/08-sanitizador-svg/src/sanear.ts` (`sanearSvg(entrada): { svg, rechazos }`)
- `resultados/08-sanitizador-svg/casos/` (un SVG por caso malicioso y un par de plantillas legítimas)
- `resultados/08-sanitizador-svg/test/sanear.test.ts`
- `resultados/08-sanitizador-svg/scripts/render-aislado.ts` (página mínima que muestra el SVG saneado en un iframe con `sandbox` y CSP)

### Antes de empezar

**Pregunta al usuario qué librería usar** para sanear (por ejemplo una conocida de saneado de SVG/HTML) o si prefiere una lista blanca propia. No instales nada sin responder.

### Casos a probar

1. `<script>` embebido.
2. Atributos `onload`, `onclick` y similares.
3. `<foreignObject>` con HTML.
4. `href` / `xlink:href` externos y `javascript:`.
5. `<use>` hacia recursos remotos y `<image>` remota.
6. Entidades XML y DOCTYPE (expansión de entidades).
7. Estilos con `url(...)` externos y `@import`.
8. SVG enorme o con anidación excesiva.
9. Plantilla legítima con textos, formas, degradados y una fuente referenciada: debe sobrevivir intacta.

### Pasos

1. Definir la lista blanca de elementos y atributos permitidos y los límites (tamaño, profundidad).
2. Implementar `sanearSvg` y devolver también la lista de elementos rechazados, para mostrarla a la entidad al subir.
3. Pruebas con todos los casos: los maliciosos deben quedar neutralizados o rechazados.
4. Renderizar el resultado en un iframe aislado con `sandbox` sin permisos y una CSP estricta, y comprobar en el navegador que nada se ejecuta ni sale a la red.

## Criterio de éxito

- Ningún caso malicioso ejecuta código ni hace peticiones externas.
- La plantilla legítima se ve igual antes y después.
- `npx tsc --noEmit` y las pruebas pasan.

## Preguntas de comprensión

1. ¿Por qué sanear al subir y también al renderizar?
2. ¿Qué haría el visor ante una plantilla que no pasa el saneado?
3. ¿Qué parte de la protección depende del aislamiento y no del saneado?

## Qué anotar

Lista blanca elegida, casos que costó neutralizar y la librería o criterio adoptado.
