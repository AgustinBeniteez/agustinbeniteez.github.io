# Porfolio de Agustín Benítez

[Visitar el porfolio](https://agustinbeniteez.github.io/)

La portada ilustrada da paso a Sobre mí, los proyectos web, la formación y las prácticas profesionales. El modo Juegos presenta *Arch: Origins of a King* y permite consultar la galería, la wiki y la documentación de la API.

## Desarrollo

El proyecto usa Angular 21, TypeScript y CSS. Para reproducir el entorno de GitHub Actions, usa Node.js 22 y ejecuta estos comandos desde la raíz del repositorio.

```sh
npm ci --legacy-peer-deps
npm start
```

El servidor de desarrollo se abre en [localhost:4200](http://localhost:4200).

## Cómo actualizar el contenido

- Edita los proyectos, los enlaces, la formación y las prácticas en [portfolio.data.ts](src/app/data/portfolio.data.ts).
- Guarda las capturas en [public/assets/images/projects](public/assets/images/projects). Para cada tarjeta web, usa una miniatura WebP de unos 736 píxeles de ancho en la subcarpeta `thumbs`. El campo `thumbnail` apunta a la miniatura, `image` a la portada completa y `gallery` a las capturas adicionales.
- El [CV](src/app/components/cv-modal/cv-modal.component.html) conserva su propia maquetación de una página A4. Si cambias la experiencia o los proyectos destacados, actualiza también el CV y comprueba la descarga.
- DM Sans, Anton y Permanent Marker se sirven en local. Sus licencias se incluyen en [la carpeta de fuentes](public/assets/fonts/).

## Cambiar el personaje de la portada

Sustituye [agusDibujo.webp](public/assets/images/agusDibujo.webp) por una imagen WebP transparente y recompila. Si cambia el encuadre, actualiza las dimensiones en [app.html](src/app/app.html) y ajusta `aspect-ratio` y `translate` de `.person` en [app.css](src/app/app.css) para centrar la cara entre las letras.

## Capas de la ventana

La [foto de Chiclana](public/assets/images/chiclana.webp) se mueve detrás del [marco transparente](public/assets/images/studio.webp). La [versión compacta](public/assets/images/studio-compact.webp) oculta la estantería en móvil. Si cambias la foto, ajusta el encuadre con `object-position` en `.landscape img` y actualiza sus dimensiones en [app.html](src/app/app.html).

La [mesa](src/app/art/desk.svg) queda fija en primer plano. Las portadas, la etiqueta del cartucho y las pegatinas del portátil se guardan en [WebP](public/assets/images/desk/). Si cambias una pegatina, ajusta también su contorno `clipPath` en la ilustración de la mesa.

En [app.html](src/app/app.html), `data-depth` indica la fracción del desplazamiento que compensa cada capa. Un valor mayor hace que la capa tarde más en salir de la pantalla. El primer hijo de cada capa se mueve con el puntero. Si el dispositivo tiene activada la reducción de movimiento, la escena queda estática.

## Rendimiento y comprobaciones

La aplicación monta un solo modo a la vez. El reproductor de YouTube se inserta al pulsar el botón de reproducción. Las fichas y la vista previa del CV se cargan al abrirlas. La biblioteca de PDF se descarga al solicitar el archivo.

Antes de publicar, comprueba los filtros, el acceso a las fichas con teclado, las galerías, el cambio de modo y el PDF en escritorio y móvil. La compilación de producción avisa si los recursos iniciales superan los 350 kB.

## GitHub Pages

`npm run build:gh-pages` genera la versión estática en `dist/portfolio/browser/`. El [flujo de GitHub Actions](.github/workflows/deploy.yml) compila y publica esa carpeta al hacer push a `main` o `NuevoPorfolio`.

El archivo de entrada de la raíz también permite servir la copia de `docs/`. En Windows, `npm run build:docs` regenera esa carpeta completa. Guarda los originales en `src/` y `public/` para conservarlos entre compilaciones.
