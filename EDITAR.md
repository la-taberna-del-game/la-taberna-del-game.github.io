# Cómo editar la web de La Taberna del Game

La web está en **https://la-taberna-del-game.github.io/**. Cualquier cambio que guardes
aquí aparece en la web en uno o dos minutos. No hace falta instalar nada: todo se hace
desde el navegador, también desde el celular.

## Editar un texto

1. Entra en el repositorio: https://github.com/la-taberna-del-game/la-taberna-del-game.github.io
2. Abre el archivo que quieras cambiar (mira la tabla de abajo).
3. Pulsa el **lápiz** (✏️ «Edit this file») arriba a la derecha.
4. Cambia el texto. Toca solo lo que está **entre las etiquetas**, por ejemplo:
   `<p>Este texto sí se puede cambiar</p>`. No borres los `<` `>` ni las comillas.
5. Pulsa **Commit changes…**, escribe en una línea qué cambiaste y pulsa otra vez
   **Commit changes**.
6. Espera uno o dos minutos y recarga la web (en el celular, cierra y abre la pestaña).

## Qué hay en cada archivo

| Quiero cambiar… | Archivo | Dónde |
|---|---|---|
| Títulos, textos, tarjetas, normas, preguntas | `index.html` | Busca el texto con Ctrl+F |
| El enlace de invitación al Discord | `app.js` | Línea `const INVITACION = "…";` (solo el código, sin `discord.gg/`) |
| Día y hora del cine | `app.js` | Línea `const CINE = { dia: 6, hora: 21, … }` (dia: 0 = domingo … 6 = sábado; hora de España) |
| Países que salen en el cine | `app.js` | Lista `PAISES` |
| Colores y tamaños | `estilos.css` | Al principio están los colores (`--ambar`, `--madera-noche`…) |
| Imágenes | carpeta `assets/` | Sube una nueva con el **mismo nombre** para reemplazarla |

Secciones de `index.html`, en orden: portada (`id="inicio"`), qué hay (`id="que-hay"`),
Valheim (`id="valheim"`), cine (`id="cine"`), el bot (`id="tabernero"`),
normas (`id="normas"`), cómo entrar (`id="unirse"`) y preguntas (`id="preguntas"`).

## Subir o cambiar una imagen

1. Entra en la carpeta `assets`.
2. **Add file → Upload files**, arrastra la imagen y pulsa **Commit changes**.
3. Si tiene otro nombre, cámbialo también en `index.html` (busca `assets/`).

Usa imágenes en PNG o JPG de menos de 1 MB para que la web cargue rápido.

## Si algo se rompe

Nada se pierde: GitHub guarda todas las versiones.

1. En el archivo que rompiste, pulsa **History** (arriba a la derecha).
2. Abre la versión anterior que funcionaba, pulsa **…** → **View file** y copia su contenido.
3. Edita el archivo actual, pega ese contenido y guarda.

O avisa en el Discord a quien lleve la web para que lo revierta.

## Normas para editar entre varios

- Escribe en el commit qué cambiaste («Cambio la hora del cine a las 22:00»).
- Si vas a hacer un cambio grande, avisa antes en el canal de admins.
- No pongas datos personales, contraseñas ni la IP del servidor de Valheim.
