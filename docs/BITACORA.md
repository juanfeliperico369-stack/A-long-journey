# Bitácora

- **28‑dic‑2026 · 1.1.0.** De 25 a 59 encuentros, portugués completo y datos corregidos.
  - Los encuentros nuevos pueden llevar `r: [desde, hasta]` en paradas; los propios de la región o del paisaje salen más. Se agregan siempre al final de `ENC`: la partida guarda su número.
  - Las cartas de cada idioma van en `src/contenido/<id>.txt`; el que no la tiene usa el inglés.
  - Datos que estaban viejos o mal: el reloj de La Paz volvió a girar normal en 2025, el Perito Moreno ya retrocede, el primer ascensor de Valparaíso sí usaba vapor, y la exposición de Kayenta no se pudo confirmar.
- **28‑dic‑2026 · 1.0.0.** Primera versión completa: cien tramos, historia en español e inglés, interfaz en diez idiomas, vuelta sin fin, web, Android y PC.
  - Se hizo un motor propio de perfil: Motor City es de ciudad vista desde arriba.
  - Pintar la textura rellenando la misma silueta, sin recortarla, bajó el peor tramo de unos 50 a 26 ms por cuadro (sin tarjeta gráfica).
  - Moto y furgoneta eran inalcanzables: bajaron a 260 y 480.
  - En Like Music y Like Book, `hermana.js` acepta mensajes `de: 'viaje'`. Los dos llevan el mismo archivo.
