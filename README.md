# Identidad Digital — Piloto de 50 tarjetas

Proyecto estático administrado manualmente desde GitHub Pages. La marca es provisional.

## Publicación
1. Crea un repositorio llamado `identidad`.
2. Sube el contenido de esta carpeta a la raíz del repositorio.
3. En Settings → Pages selecciona Deploy from a branch, rama `main`, carpeta `/(root)`.
4. La URL será `https://identikitdigital.github.io/identidad/` (si el repositorio se crea dentro de la organización **IdentikitDigital** con el nombre **identidad**).

## Crear una tarjeta
1. Duplica `clientes/cliente-001` y renombra la carpeta, por ejemplo `cliente-002`.
2. Edita `datos.json` con los datos autorizados.
3. Sustituye `foto.svg` por la foto y cambia el campo `foto`.
4. En el `index.html` de esa tarjeta actualiza título, descripción, `og:url`, `og:image`, Twitter y canonical con la URL real.
5. Actualiza `contacto.vcf` y registra al cliente en `administracion/registro-clientes.csv`.
6. Haz Commit changes y prueba en móvil y escritorio.

## Diseños
El campo `tema` admite `ejecutivo`, `corporativo`, `creativo` y `comercial`.

## Privacidad
GitHub Pages publica archivos estáticos. Si el repositorio es público, sus archivos son visibles. Publica solo información autorizada. No guardes contraseñas, documentos de identidad ni información privada. Este piloto no incluye autoservicio, base de datos, pagos ni analítica avanzada.
