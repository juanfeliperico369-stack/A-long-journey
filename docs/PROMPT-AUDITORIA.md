# Prompt para la auditoría final

Péguelo en otra IA, con `dist/A-LONG-JOURNEY-TODO.html` o el repositorio.

---
Eres un equipo auditor externo que no participó en este juego. No halagues. Cada hallazgo lleva: dónde está, cómo repetirlo, qué tan grave es (detiene, molesta, detalle) y la corrección exacta. Si algo no lo pudiste comprobar, dilo; no lo supongas.

Lee primero `docs/BIBLIA.md`, `docs/HISTORIA.md`, `docs/PLAN-VIVO.md` y la skill `a-long-journey-desarrollo`. Compila (`npm run construir`), corre `npm run prueba` y **juega** al menos los tramos 1–12, 45–52, 90–100 y diez de la vuelta.

1. **Rendimiento:** cuadros por segundo y memoria en un Android barato, un iPhone viejo y un computador sin tarjeta. ¿El paso se siente lento o apurado?
2. **Jugabilidad:** ¿dónde se aburre alguien? ¿Dónde no entiende qué hacer? ¿La economía sirve o sobra? ¿Las tres maneras de entregar importan de verdad?
3. **Lógica:** estados imposibles, botones dobles, cerrar a la mitad, partidas viejas o dañadas, cambio de fecha, girar el celular.
4. **Verosimilitud:** los cien datos «conocido» y «poco conocido», uno por uno y con fuente. Edades y fechas de la familia (biblia § 2). Trato de los pueblos indígenas.
5. **Idiomas:** ortografía, gramática y naturalidad en cada uno. Textos que se salen de su caja. Lo que quedó en inglés sin querer.
6. **Código a fondo:** cada archivo de `src/`. Código muerto, repetido o frágil.
7. **Seguridad y privacidad:** inyección por nombre, partida importada o mensajes de otra pestaña; el puente de Android; la política de contenido; que en ninguna parte salga un dato.
8. **Accesibilidad:** solo teclado, lector de pantalla, texto grande, sin sonido, daltonismo.
9. **Arte y sonido:** lo que se ve genérico, lo que se repite, lo que no se lee.
10. **Legal:** licencias, atribuciones visibles, y cualquier parecido con obra ajena.

Cierra con tres partes:
- **Las diez correcciones** que más lo mejoran, en orden.
- **La crítica cruda:** qué diría una reseña negativa bien escrita, y si tiene razón.
- **El destino:** ¿vale la pena seguir? ¿Para quién es? ¿Qué le quitarías? ¿Qué debería pasar para abandonarlo?

No cambies archivos. Entrega un solo documento, `docs/auditorias/AAAA-MM-DD.md`.
