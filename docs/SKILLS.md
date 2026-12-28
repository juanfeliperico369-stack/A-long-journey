# Skills: cuáles hay y cómo instalarlas

| Skill | Para qué |
|---|---|
| `a-long-journey-desarrollo` | Trabajar en este juego |
| `protocolo-autor` | Cómo trabajan todas las IA con el autor |
| `plan-vivo-y-relevo` | El plan y el relevo, paso a paso |

Están en `.claude/skills/` y su copia en `.agents/skills/`. Se edita la primera y se copia: `cp -r .claude/skills/. .agents/skills/`.

| IA | Qué hacer |
|---|---|
| Claude Code | Nada: las lee solas. Para todos sus proyectos: `cp -r .claude/skills/* ~/.claude/skills/` |
| Codex (ChatGPT) | Lee `AGENTS.md`. Para todos: `cp -r .agents/skills/* ~/.codex/skills/` |
| Gemini CLI y Antigravity | Leen `GEMINI.md`. Para todos: `cp -r .agents/skills/* ~/.gemini/skills/` |
| Cursor | Lee `AGENTS.md`; o copiar cada `SKILL.md` a `.cursor/rules/<nombre>.mdc` |
| Una IA en la web | Pegar el `SKILL.md` al empezar |

El resto del kit del ecosistema está explicado en `SKILLS-ECOSISTEMA.md`; se reparte desde `motorcity`.
