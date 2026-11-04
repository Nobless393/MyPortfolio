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
│   └── main.js       Navbar, menú móvil, scroll-spy, animaciones, año del footer
└── img/
    └── perfil.jpg    Foto de perfil (340×340 px, optimizada)
```

## Publicar en GitHub Pages

**Opción recomendada — URL corta `https://nobless393.github.io`:**

1. En GitHub, entra a este repo → **Settings → General** y renómbralo a `Nobless393.github.io`.
2. Ve a **Settings → Pages**, en *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En 1-2 minutos el sitio estará en **https://nobless393.github.io**.

**Si prefieres mantener el nombre `MyPortfolio`:** activa Pages igual (paso 2) y el sitio quedará en
`https://nobless393.github.io/MyPortfolio/`. En ese caso cambia la URL de las etiquetas
`canonical`, `og:url` y `og:image` en `index.html`.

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
