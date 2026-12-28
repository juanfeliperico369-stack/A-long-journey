# Instrucciones para agentes (Claude, Codex, Gemini, Antigravity, Cursor…) · A Long Journey

> **Protocolo del autor: `PROTOCOLO-AUTOR.md`.** Skills en `.claude/skills/` y `.agents/skills/`; cómo instalarlas: `docs/SKILLS.md`.

1. Lee `docs/RELEVO.md` (el prompt y lo que sigue), `docs/PLAN-VIVO.md` (estados) y la skill `a-long-journey-desarrollo` (el código).
2. **Comprobar (un minuto):** `npm run construir && npm run prueba`. Lo largo, solo si el autor lo pide.
3. **Ramas:** nadie sube directo a `main`. Nunca `push --force`. Nunca llaves ni datos personales.
4. **Al terminar:** plan, una línea en `docs/BITACORA.md`, relevo al día y `node tools/historia.mjs && node tools/todo.mjs`.
