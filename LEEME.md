# Web de Nácar

HTML, CSS y JavaScript sin dependencias. Para publicarla, sube esta carpeta entera a cualquier alojamiento web.

## Pendiente

1. **Correo:** ponlo en `js/config.js`, donde también está el WhatsApp. Mientras falte, el botón de correo no se muestra.
2. **Fotos del equipo:** `img/dayana.webp` e `img/suany.webp`, cuadradas, 640 × 640 px. En `index.html`, sección Equipo, cambia cada recuadro de iniciales por la línea `<img>` que tiene encima.
3. **Dominio:** si cambias de dirección, actualiza `canonical`, `og:url` y `og:image` al principio de `index.html`.
4. **Demo académica:** está oculta porque el dominio no respondía. Cuando funcione, busca `DEMO OCULTA` en `index.html` y borra la palabra `hidden`.

## Dónde está cada cosa

- `index.html`: todos los textos
- `css/estilos.css`: colores y tipografías al principio, después una parte por sección
- `js/principal.js`: menú móvil, botones de contacto y año del pie
- `img/`: logo e imagen para redes; aquí van también las fotos del equipo
- `fonts/`: Bricolage Grotesque e Instrument Sans, con su licencia abierta (OFL)
