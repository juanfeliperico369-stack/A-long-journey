# Llaves, claves y secretos

> **Aquí nunca va una clave.** Este documento dice qué existe, quién la tiene y qué pasa si se pierde.

| Qué | Dónde está | Si se pierde |
|---|---|---|
| Llave de firma de Android `alongjourney.p12` | La tiene solo el autor, entregada por fuera del repositorio | No se puede actualizar la app instalada desde la página. En Play sí se puede pedir una nueva, si se activa la firma de Google |
| Clave de esa llave | Con el autor, en un sitio distinto al de la llave | Igual que perder la llave |
| `ALJ_LLAVE_B64` y `ALJ_CLAVE` | GitHub → Settings → Secrets and variables → Actions. **Por poner** | Se vuelven a poner |
| Cuentas de Play, Steam, Epic, Microsoft, Amazon y GOG | Del autor. **Por crear** | Se recuperan en cada tienda |
| Red de anuncios | No hay | — |

Huella pública del certificado (se puede mostrar; sirve para comprobar que una APK es la verdadera):
`53:9F:85:2C:64:01:5C:E6:91:41:1E:49:0D:DE:6C:E8:E6:09:30:00:F3:82:B3:93:8B:44:4A:C0:94:FC:75:43`

## Hacerlo una vez
1. Guardar `alongjourney.p12` y su clave en dos sitios distintos: por ejemplo, un gestor de contraseñas y una memoria USB.
2. Para que GitHub arme la APK sola: `base64 -w0 alongjourney.p12`, y pegar el resultado en `ALJ_LLAVE_B64`. La clave va en `ALJ_CLAVE`.
3. En Play, aceptar la «firma de apps de Google Play».

## Si una se filtra
Cambiarla el mismo día, borrar el secreto de GitHub y avisar en la bitácora sin escribirla. Borrar un archivo no basta: queda en la historia de git.
