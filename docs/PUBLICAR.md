# Publicar

**Una versión nueva:** cambiar `version` en `package.json`; `npm run construir && npm run prueba`; bitácora; unir a `main`. Lo demás lo hace `.github/workflows/publicar.yml`: web, APK firmada (si están los secretos) y programas de PC en Releases.

| Qué | Cómo a mano |
|---|---|
| Web | Subir lo que hay en `dist/` |
| APK y AAB | `cd android && ALJ_LLAVE=… ALJ_CLAVE=… gradle assembleRelease bundleRelease` (Java 17 o más, Android SDK 36) |
| PC | `node tools/escritorio.mjs && cd escritorio && npm ci && npm run empacar`, en cada sistema |
| Íconos y muestras | `node tools/iconos.mjs` |
| Historia y documento único | `node tools/historia.mjs && node tools/todo.mjs` |

En GitHub: Settings → Pages → Source debe decir **GitHub Actions**.

**Antes de una tienda de pago:** revisar los datos curiosos, los idiomas y la auditoría. Windows y Mac avisan que el programa no está firmado; en Steam ese aviso no sale.
