---
name: a-long-journey-desarrollo
description: Trabajar en A Long Journey (repositorio A-long-journey), el juego de caminar América entregando cien cartas. Mapa del código, reglas, cómo agregar encuentros, cartas, idiomas o estilos, el puente con Like Music, Android y PC. Úsala siempre que se toque ese repositorio.
---
# A Long Journey · desarrollo

**Antes:** `docs/RELEVO.md` y `docs/PLAN-VIVO.md`. **Comprobar (un minuto):** `npm run construir && npm run prueba`.

## Mapa
`tools/build.mjs` une `src/*.js` en este orden, dentro de una sola función, y deja un HTML sin dependencias:

| Archivo | Qué tiene |
|---|---|
| `base.js` | Azar con semilla, partida `S`, `guardar()`, traducción `T()` |
| `mundo.js` | Biomas, clima, sol, cosas, precios, vehículos, compañía, ropa |
| `dibujo.js` | `ESTILO`, texturas, `M()` (mancha con contorno), `lomaje()`, personas, animales, plantas, hitos |
| `sonido.js` | `Son` (viento, pasos, fuego) y `Musica` (archivos, Like Music, Android) |
| `encuentros.js` | `ENC` y las piezas `VUELTA` de las cartas nuevas |
| `escena.js` | `paso()` mueve, `pintar()` dibuja, secretos |
| `ui.js` | Todas las pantallas: `UI.hoja(html, acciones, opciones)` |
| `main.js` | Toque, teclado, control, arranque |

Datos: `datos/ruta.json` (paradas, alturas, trazado), `src/contenido/` (`es.txt`, `en.txt`, `pt.txt`; un idioma sin archivo usa el inglés) (`@n` y cinco campos con `|`: para, carta, hoy, conocido, poco conocido).

## Reglas
1. Todo texto visible pasa por `T('…')`, con el español como llave. Sin eso no se traduce.
2. Lo que escribe la persona o llega de afuera pasa por `esc()` antes de ir al HTML.
3. Dentro del dibujo nada de `Math.random`: usar `hash()` o `azar(semilla)`, o el paisaje tiembla.
4. No recortar (`clip`) para poner textura: se rellena la misma silueta otra vez.
5. Todo archivo comparte los nombres. Antes de crear una constante, buscarla.
6. Una partida vieja siempre abre: a `S` se le agregan campos, no se le cambian.
7. Nunca castigar ni apurar. Las fechas de la familia están en la biblia § 2.

## Recetas
- **Encuentro:** una entrada en `ENC`: `b` biomas, `q` quién, `t` qué dice, `o` lista de `[respuesta, resultado, efectos]`. Opcional `r: [desde, hasta]` en paradas. Agregar solo al final: la partida guarda el número.
- **Idioma:** `node tools/idioma.mjs fr falta.json`, traducir los valores, `node tools/idioma.mjs fr --unir falta.json`.
- **Estilo:** una entrada en `ESTILO` y su nombre en `COS.lente`.
- **Android:** `Viaje.java` ofrece `window.ALJ`. Cada método nuevo lleva `@JavascriptInterface`, y el juego debe funcionar sin él.
- **Like Music en la web:** canal `infinite-tree`, con `de: 'viaje'`. El otro lado está en `Like-Music/web/js/hermana.js`, idéntico en Libros.
