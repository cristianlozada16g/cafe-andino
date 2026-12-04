# Café Andino

Sitio web de varias páginas del grupo para **PA4 – Diseño y Desarrollo Web** (ISIL, NRC 4597.202620, 2026-20).

## Páginas
| Página | Archivo | Notas |
|---|---|---|
| Inicio | `index.html` | Slider con el plugin jQuery **bxSlider** |
| Proceso | `pages/proceso.html` | Línea de tiempo con CSS propio |
| Catálogo | `pages/catalogo.html` | Única página maquetada con **Bootstrap 5.3** |
| Contacto | `pages/contacto.html` | Formulario con jQuery y **SweetAlert2** |

## Estructura
```
index.html
pages/    proceso.html, catalogo.html, contacto.html
css/      estilos.css
js/       portada.js, contacto.js
media/    imágenes del sitio
```

## Trabajo con ramas
- `main`: versión estable que se publica en Netlify.
- `portada`, `proceso`, `contacto`, `catalogo-bootstrap`: una rama por página, unidas a `main` con `git merge --no-ff`.

## Fuentes
- Bootstrap 5.3.3, bxSlider 4.2.17 y SweetAlert2 11.10.8 cargados por CDN (jsDelivr). jQuery 3.7.1 desde code.jquery.com.
