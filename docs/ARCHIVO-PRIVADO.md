# El archivo privado: qué es y cómo se hace

Un repositorio público deja leer todo: código, historia con el final, plan de negocio. La idea del autor es trabajar en uno privado y dejar en el público solo lo que se publica. **Todavía no está hecho.**

| Se queda público | Pasa al privado |
|---|---|
| El juego compilado y la página oficial | `src/`, `tools/`, `datos/`, `android/`, `escritorio/` |
| `README.md`, `AVISO-LEGAL.md` y las licencias | `docs/` completo y las skills |
| Las descargas (Releases) | Los flujos de trabajo que compilan |

1. El autor crea `A-long-journey-privado`, privado.
2. Se copia todo **con su historia**: `git clone --mirror` del público y `git push --mirror` al privado. La historia es la prueba de autoría.
3. Los secretos de firma se ponen en el privado.
4. En el público se sube una versión que solo contiene lo publicado.
5. Se comprueba que la web sigue igual.

**Lo que casi nadie dice:** pasar a privado no borra lo que ya fue público. Quien lo haya copiado lo tiene, y los commits viejos siguen ahí mientras no se reescriba la historia, cosa que el autor no quiere. El aviso legal es lo que protege esa parte. En los repositorios privados, además, los minutos de GitHub Actions tienen un tope gratuito, y Pages puede pedir un plan de pago: por eso la web sigue en el público.
