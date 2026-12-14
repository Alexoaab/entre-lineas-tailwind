# Entre líneas · PEC3

Proyecto de Alejandro Ramón Albaladejo Beltrán para Herramientas HTML y CSS II de la UOC. Parte de UOC Boilerplate 3.14.0, de Jordi Tarrida, con licencia MIT.

## Ejecución local

El proyecto utiliza Node.js 24.13.1. Desde la raíz, `npm ci` instala las versiones registradas en `package-lock.json`. Para editar y previsualizar el sitio, ejecuta `npm run dev` y abre http://localhost:8123/.

Detén el servidor de desarrollo antes de generar la versión de producción. Ambos procesos utilizan la carpeta `dist`.

```sh
npm run build
```

Parcel compila las tres páginas indicadas en `package.json` y guarda los archivos de producción en `dist`. Netlify ejecuta el mismo comando y publica el contenido de esa carpeta.

## Organización del sitio

La página de inicio y la página de ponentes reproducen las dos páginas de la PEC2 con Tailwind CSS 4. La página de talleres parte de un diseño editable en Figma y se ha integrado con ayuda de Codex.

Las tres páginas utilizan las mismas plantillas de PostHTML en `src/views`, los componentes de `src/views/components` y el menú de `src/assets/scripts/main.js`. Los datos se pasan mediante cada etiqueta `<include>`. El tema y las clases compartidas se definen en `src/assets/styles/main.css`. La hoja `talleres.css` toma ese tema como referencia y agrupa las utilidades que repite la página de talleres.
