# Portafolio

Mi sitio personal: [lautaro-sandoval-portafolio.vercel.app](https://lautaro-sandoval-portafolio.vercel.app).

Muestra las herramientas que uso y en qué las usé, los sitios que hice para instituciones de Resistencia y los cursos, competencias y eventos del año. En la portada, mi stack es una pila de bloques: cada piso lleva a su área y el que se está leyendo sale de la pila.

## Correrlo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción en dist/
npm run lint     # oxlint
```

## Cómo está armado

- Vite + React 19 y CSS con variables. No usa librerías de animación.
- `src/content.js` tiene todos los textos y datos de los proyectos.
- `src/components/Pile.jsx` dibuja la pila isométrica en SVG.
- `src/components/Duotone.jsx` es el filtro que pasa las fotos a los dos tonos del sitio; los archivos están en color.
- El calendario y la lista de repos se cargan desde la API de GitHub.
- `src/hooks/useSwarmBuild.js` es el enjambre de cursores que construye la página mientras se scrollea.

`DESIGN.md` describe el sistema visual y `PRODUCT.md` de dónde sale cada dato.

## Créditos

Tipografías [Anton](https://github.com/googlefonts/AntonFont), de Vernon Adams, [Archivo](https://www.omnibus-type.com), de Omnibus-Type, y [Source Code Pro](https://github.com/adobe-fonts/source-code-pro), de Adobe, las tres con licencia OFL. Íconos de [Lucide](https://lucide.dev).

La construcción con cursores es un homenaje a [Swarm](https://califa.github.io/swarm-site/), de Joel Califa, y a [Swarm Rebuild](https://github.com/DhvanilPatel/swarm-cursors), de Dhvanil Patel. La idea y la coreografía son de ellos; el código de este sitio está escrito desde cero.
