# Plantilla maestra IdentikitDigital

Esta carpeta es el punto de partida para crear cada nueva tarjeta. Está preparada para usar el motor compartido del proyecto:

- `../../assets/css/estilos.css`
- `../../assets/js/tarjeta.js`

**No copies ni modifiques esos dos archivos para cada cliente.** La tarjeta carga los datos desde `datos.json` y utiliza los cuatro temas existentes: `ejecutivo`, `corporativo`, `creativo` y `comercial`.

## Crear un cliente nuevo

1. Copia la carpeta `plantillas/plantilla-maestra`.
2. Pega la copia dentro de `clientes/`.
3. Renombra la carpeta con el código único del cliente, por ejemplo `acps`.
4. Edita `datos.json` con los datos que el cliente autorizó.
5. Sustituye `foto.svg` por la fotografía del cliente. Es preferible usar un nombre nuevo y claro, por ejemplo `foto-acps-v1.jpg`; después cambia el valor de `"foto"` en `datos.json`.
6. Si corresponde, agrega el logotipo en esa carpeta y escribe su nombre en `"logo"`.
7. Completa `contacto.vcf` con los mismos datos de contacto autorizados.
8. En `index.html`, actualiza `title`, `description`, `og:title`, `og:description`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image` y `canonical`. Reemplaza `CODIGO` por el código de carpeta y actualiza el nombre y cargo.
9. Registra el cliente en `administracion/registro-clientes.csv`.
10. Publica los cambios y prueba todos los enlaces desde la URL del cliente.

## Enlaces personalizados

La dirección pública tendrá esta forma:

`https://identikitdigital.github.io/identidad/CODIGO/`

Ejemplo para Ana Cecilia Pizarro Silva:

`https://identikitdigital.github.io/identidad/acps/`

La carpeta debe llamarse exactamente `acps` para que esa URL funcione. Antes de asignar un código, verifica que no exista otra carpeta con el mismo nombre.

## Campos de `datos.json`

- `tipo`: `profesional` o `empresa`.
- `tema`: `ejecutivo`, `corporativo`, `creativo` o `comercial`.
- `foto`: nombre del archivo de fotografía.
- `logo`: nombre del archivo del logotipo; dejar `""` si no se usa.
- `contacto.whatsapp`: número internacional con código de país, solo dígitos.
- `contacto.telefono`: número para llamada directa, preferentemente con código de país.
- `contacto.correo`: dirección de correo.
- `redes`: lista de objetos con `nombre`, `icono` y `url`.
- `servicios`: lista de objetos con `nombre` y `descripcion`.

Deja vacías las redes y los datos de contacto que el cliente no tenga; el motor compartido filtra los canales no disponibles. Los servicios también pueden quedar como lista vacía.

## Reglas importantes

- No publiques datos personales sin autorización expresa.
- No incluyas contraseñas, documentos de identidad ni información privada.
- No cambies las rutas `../../assets/...`: son correctas tanto para esta carpeta como para una carpeta de cliente ubicada directamente dentro de `clientes/`.
- El `noindex` de esta plantilla evita que el ejemplo se presente como una página de cliente en buscadores. Al copiarla, actualiza los metadatos para el cliente y elimina la etiqueta `robots` si deseas que su tarjeta pueda indexarse.
- GitHub Pages es alojamiento estático. La creación de la carpeta, edición de datos y publicación siguen siendo manuales en este piloto.

## Lista de control antes de publicar

- [ ] Nombre y cargo revisados.
- [ ] Tema seleccionado.
- [ ] Fotografía correcta y autorizada.
- [ ] Logotipo correcto, si corresponde.
- [ ] Teléfono, WhatsApp y correo probados.
- [ ] Redes sociales probadas.
- [ ] Archivo VCF actualizado y probado.
- [ ] Servicios revisados.
- [ ] Metadatos y URL actualizados.
- [ ] Tarjeta comprobada en móvil y computadora.
