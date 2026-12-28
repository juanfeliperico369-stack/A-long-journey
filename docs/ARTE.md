# Arte · A Long Journey

**La idea:** una novela gráfica donde el dibujante cambia con la tierra. La persona siempre se dibuja igual; lo que cambia es el mundo.

| Desde el tramo | Estilo | De dónde viene la idea |
|---:|---|---|
| 1 | Grabado | Las planchas de los viajeros del siglo XIX en la Patagonia |
| 11 | Papel recortado | El fileteado y el cartel del Río de la Plata |
| 21 | Cordel | La xilografía popular del nordeste de Brasil |
| 31 | Telar | El tejido andino: todo en escalones |
| 41 | Acuarela | El páramo y la niebla |
| 51 | Mural | Los muros pintados de Medellín |
| 61 | Serigrafía | El cartel del Caribe |
| 71 | Papel picado | México y Centroamérica |
| 81 | Historieta | La tira de periódico |
| 91 | Tinta | El blanco del norte: casi nada |

Son tradiciones populares vistas de lejos; no se copia ninguna obra ni autor. Los números exactos están en `ESTILO`, en `src/dibujo.js`.

## Reglas
1. **Contorno oscuro y manchas planas.** La textura va encima y se mueve con la tierra, no con la pantalla.
2. **El camino siempre se lee:** es lo más claro del suelo.
3. **Cada bioma tiene siete colores:** cielo, horizonte, lejos, medio, cerca, suelo y camino. Cambiar de bioma es mezclar esas listas.
4. **Un hito por parada,** reconocible en silueta y dibujado de cero.
5. **Letras:** Londrina Solid para títulos y botones, porque nació de las letras pintadas a mano en las calles de São Paulo. Alegreya cursiva para las cartas. Alegreya Sans para leer.
6. **Papel, no vidrio:** fichas crema, borde de tinta, sombra dura. Sin degradados morados, sin brillos.
7. **La noche se ve.** Se oscurece hacia el azul y nunca hasta perder el camino.

**Sonido:** todo se fabrica con código: viento, pasos según el suelo, lluvia, mar, fuego y tres toques cortos. No hay canciones propias, a propósito.

**Ícono:** un sobre que camina. `node tools/iconos.mjs` lo redibuja junto con las muestras de la página.
