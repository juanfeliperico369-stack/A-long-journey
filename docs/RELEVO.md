# Relevo · A Long Journey

## El prompt maestro (copiar desde aquí)

> Vas a continuar **A Long Journey**, de OneZero (Infinite Tree), en `juanfeliperico369-stack/A-long-journey`. Es un juego tranquilo: quien juega entrega a pie cien cartas de agradecimiento de su abuela, por un solo camino real de las Malvinas a la punta de Alaska.
>
> **Lee, en orden:** `PROTOCOLO-AUTOR.md`, `docs/PLAN-VIVO.md`, `docs/BIBLIA.md`, `docs/REPORTE-ACTUALIDAD.md` y la skill `a-long-journey-desarrollo`. Luego compila, prueba y juega diez minutos antes de tocar algo.
>
> **Tres propósitos:** cada versión profesional y completa, nunca una demo; diseño original, inspirado y nunca copiado; divertido, atractivo, intuitivo y profundo.
>
> **Cómo se trabaja:** poco chat y sin capturas. Se comprueba con la sintaxis, las conexiones y la prueba corta; las largas, cuando el autor las pida. No te detengas por una duda: decide, sigue y anótala en `docs/PREGUNTAS-PENDIENTES.md`. No audites a las otras IA: suma lo que hicieron.
>
> **Nunca:** energía de pago, castigo ni afán; material ajeno; datos de quien juega; llaves o datos personales en el repositorio; subir directo a `main`; `push --force`; romper una partida guardada.
>
> **Al terminar:** estados en el plan, una línea en la bitácora, este relevo al día, `node tools/historia.mjs && node tools/todo.mjs`, y un informe de cinco a diez líneas.

## Lo que sigue, en orden
1. Que el autor lo juegue en un celular real y diga qué está mal. Corregir eso antes que nada.
2. Unir a `main`, cuando él lo diga, y revisar que Pages, la APK y los programas salgan.
3. Terminar francés, italiano, alemán, ruso, japonés, chino e hindi, de a uno: encuentros (`node tools/idioma.mjs`) y cartas (`src/contenido/<id>.txt`, con el formato de `pt.txt`).
4. Verificar los datos curiosos que faltan: 84 paradas (`docs/INVESTIGACION.md` § 3).
5. Escoger de `docs/PROPUESTAS.md`.
6. Auditoría externa con `docs/PROMPT-AUDITORIA.md`, aplicar lo que diga y mudar al repositorio privado.

## Lo que cuesta descubrir
- El orden de los archivos importa, y comparten nombres: `alza` se declaró dos veces y dañó la cámara.
- Los archivos de `src/` tienen líneas larguísimas: un comentario `//` en la mitad se traga el resto. Van al final o en línea propia.
- La vuelta impar va de norte a sur. Usar `desde()`, `hasta()` y `TR()`, nunca el número del tramo a secas.
- En la portada el juego camina solo: `S.xg` guarda el lugar verdadero.
- La app de Android no tiene permiso de internet, a propósito. Una red de anuncios obliga a cambiar eso, la privacidad y la ficha de Play.
