# Entre líneas · PEC3

Proyecto de Alejandro Ramón Albaladejo Beltrán para Herramientas HTML y CSS II de la UOC. Parte de UOC Boilerplate 3.14.0, de Jordi Tarrida, con licencia MIT.

## Ejecución local

El proyecto utiliza Node.js 24.13.1. Desde la raíz, `npm ci` instala las versiones registradas en `package-lock.json`. Para editar y previsualizar el sitio, ejecuta `npm run dev` y abre http://localhost:8123/.

Detén el servidor de desarrollo antes de generar la versión de producción. Ambos procesos utilizan la carpeta `dist`.

```sh
npm run build
npm test
```

Parcel compila las tres entradas de `package.json` y guarda los archivos para publicar en `dist`. Las pruebas de Node.js comprueban esa salida, los estilos, las plantillas, las dimensiones reales de los retratos, los identificadores y los destinos locales de enlaces y recursos. Netlify utiliza la misma tarea de compilación.

## Organización del sitio

La página de inicio y la página de ponentes reproducen las dos páginas de la PEC2 con Tailwind CSS 4. La página de talleres parte de un diseño editable en Figma y se ha integrado con ayuda de Codex.

Las tres páginas utilizan las mismas plantillas de PostHTML en `src/views`, los componentes de `src/views/components` y el menú de `src/assets/scripts/main.js`. Los datos se pasan mediante cada etiqueta `<include>`. El tema y las clases compartidas se definen en `src/assets/styles/main.css`. La hoja `talleres.css` toma ese tema como referencia y agrupa las utilidades que repite la página de talleres.

## Enlaces y recursos

- Sitio de la PEC3 en https://entre-lineas-tailwind.netlify.app/
- Repositorio en https://github.com/Alexoaab/entre-lineas-tailwind
- Página de las jornadas y página de participación en https://entre-lineas-literario.netlify.app/
- Diseño de la página de talleres en https://www.figma.com/design/2wixhE221Kd78BVxd6ke1V
- Plantilla de partida en https://github.com/uoc-advanced-html-css/uoc-boilerplate

Los nueve retratos de perfiles ficticios proceden de la PEC2 y se generaron con ChatGPT de OpenAI. Los iconos son de Font Awesome Free 7.3.1, de Fonticons, Inc. El icono de pestaña adapta `book-open` bajo CC BY 4.0. Las licencias de los iconos, fuentes y código se detallan en https://fontawesome.com/license/free.
