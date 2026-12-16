# Leñas El Calañés — web

Web estática de **Leñas El Calañés**: venta de leña de encina para restaurantes y hogares, con reservas por WhatsApp (600 38 83 54) y envíos a toda la España peninsular.

No usa frameworks ni compilación: es HTML, CSS y JavaScript. Se puede subir tal cual a GitHub Pages, Netlify, Vercel o cualquier hosting.

## Estructura

```
├── index.html                  Portada (hero con vídeo, leña, cómo pedir, envíos, reserva, FAQ, blog)
├── blog/
│   ├── encina-chimenea/        Artículo: Por qué la encina es la mejor leña para tu chimenea
│   ├── lena-restaurantes/      Artículo: Leña de encina para restaurantes
│   └── almacenar-lena/         Artículo: Cómo almacenar la leña en casa
├── assets/
│   ├── css/styles.css          Todos los estilos
│   ├── js/main.js              WhatsApp, formulario, cookies, textos legales, vídeos
│   ├── img/                    Logo, icono, imágenes fijas de los vídeos y portadas del blog
│   └── video/                  Vídeos de fondo (MP4 H.264, sin audio, en bucle)
├── 404.html
├── robots.txt
└── sitemap.xml
```

## Datos del negocio (pendiente)

Abre `assets/js/main.js` y rellena el bloque **`DATOS`**: titular, NIF, dirección, email, horario, dominio y enlaces de Facebook e Instagram. Se actualizan solos en el pie de página y en el aviso legal, la política de privacidad y la de cookies.

## Publicar en GitHub Pages

1. Crea un repositorio y sube el contenido de esta carpeta (no la carpeta en sí) a la rama `main`.
2. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. Con dominio propio: añade el dominio en **Settings → Pages → Custom domain** (se crea el archivo `CNAME`) y apunta el DNS a GitHub Pages.
4. Sustituye `TU-DOMINIO` en `robots.txt` y `sitemap.xml` por el dominio real.

> Si publicas en una URL de proyecto (`usuario.github.io/repositorio/`) todo funciona, salvo la página 404, que usa rutas absolutas desde la raíz del dominio.

## Añadir un artículo al blog

1. Duplica una carpeta de `blog/` y cámbiale el nombre (será la URL).
2. Edita el `index.html` nuevo: `<title>`, descripción, imagen, título, fecha y texto.
3. Añade la tarjeta en la sección `#blog` de `index.html` y en el bloque "Sigue leyendo" de los demás artículos.
4. Añade la URL a `sitemap.xml`.

## Cookies

El aviso de cookies guarda la elección del usuario. Ahora mismo la web no usa cookies de análisis ni de marketing. Para añadir Google Analytics o el píxel de Meta, carga su código dentro de `applyConsent()` en `main.js`, para que solo se active si el usuario lo acepta, y añádelo a la tabla de la política de cookies.

## Créditos

Los vídeos de fuego proceden de Mixkit (licencia gratuita de Mixkit). Revisa sus condiciones antes de publicar.
