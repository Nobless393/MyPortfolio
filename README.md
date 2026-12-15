# Portfolio — Jason Alexander Castillo Rojas

Portafolio estático de un desarrollador backend C# / .NET, pensado para **GitHub Pages**.
Sin build tools ni dependencias: HTML + CSS + JS vanilla, en español e inglés.

## Estructura

```
├── index.html        Página principal (estructura y contenido en español)
├── css/
│   └── styles.css    Estilos (variables, componentes, responsive)
├── js/
│   ├── i18n.js       Textos ES / EN y selector de idioma
│   └── main.js       Navbar, menú móvil, scroll-spy, animaciones, año del footer, botón CV
├── img/
│   ├── perfil.jpg    Foto de perfil (400×400 px, optimizada)
│   └── og-image.jpg  Imagen de vista previa al compartir el enlace (1200×630)
└── cv/
    └── CV-Jason-Alexander-Castillo.pdf   CV (el botón "Descargar CV" aparece solo si existe)
```

## Publicación

Publicado en GitHub Pages desde la rama `main` del repo `MyPortfolio`:
**https://nobless393.github.io/MyPortfolio/**

Si renombras el repo a `Nobless393.github.io`, la URL pasa a ser `https://nobless393.github.io`
y hay que cambiar las URLs de `canonical`, `og:url`, `og:image` y `twitter:image` en `index.html`.

## Añadir o cambiar el CV

Guarda tu CV en PDF como `cv/CV-Jason-Alexander-Castillo.pdf` y haz push.
El botón "Descargar CV" se muestra solo cuando el archivo existe.

## Vista previa al compartir

`index.html` lleva etiquetas Open Graph que usan `img/og-image.jpg`. Si cambias la imagen
y LinkedIn sigue mostrando la antigua, pega la URL en el Post Inspector de LinkedIn
para que la vuelva a leer.

## Editar textos

Todo texto traducible tiene un atributo `data-i18n="clave"` en `index.html` y su traducción en
`js/i18n.js` (bloques `es` y `en`). Si cambias un texto, cámbialo en los dos idiomas.

## Agregar proyectos

Copia la estructura del `<article class="featured">` en la sección `#proyectos` y añade sus claves
en `js/i18n.js`. Enlaza solo repos públicos con README y código actualizado en la rama principal.

## Vista previa local

```bash
python -m http.server 8000
```

Y abre `http://localhost:8000`.
