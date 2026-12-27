# DESIGN.md

## Idea

El stack de Lautaro es una pila de verdad. En la portada hay un panel de carbón con bloques isométricos apilados, uno por área: web, IA, datos, seguridad y lenguajes. Arriba flota un bloque punteado, "Lo próximo", que lleva a "Siempre aprendo". Mientras se lee cada área, la pila se abre y su piso sale invertido, como un cajón.

El sistema visual es la skill `diseno-arena-carbon` de Lautaro, adaptada a un sitio: dos tonos, títulos enormes en Anton contra texto chico, bloques oscuros que llegan al borde y una escena isométrica como firma.

## Color

Arena y carbón, con sus neutros. No hay color de acento: lo importante se marca invirtiendo, y en cada composición hay un solo elemento invertido. El color de la página lo ponen las capturas de los sitios.

| Token | Valor | Uso |
|---|---|---|
| `--arena` | `#E2D8C6` | Suelo principal; texto sobre carbón |
| `--papel` | `#E9E1D2` | Suelo de Sitios |
| `--hoja` | `#F2ECE1` | Fondo de marcos |
| `--arena-osc` | `#D3C8B2` | Días sin actividad en el calendario |
| `--linea` | `#CBBFA9` | Filetes sobre arena |
| `--clara` | `#A89F8E` | Texto secundario sobre carbón; separadores |
| `--suave` | `#5E574B` | Texto secundario sobre arena |
| `--tinta` | `#2C2922` | Texto y bordes sobre arena |
| `--carbon` | `#272727` | Panel de la pila, Siempre aprendo y Contacto; elementos invertidos |
| `--carbon-prof` | `#1D1D1C` | Franjas oscuras del tema oscuro |
| `--carbon-borde`, `--carbon-div`, `--carbon-fila` | `#3A3936`, `#6B6457`, `#34332F` | Filetes, divisores y rellenos sobre carbón |

Los componentes no usan esos tonos directo, usan roles: `--ink`, `--ink-2`, `--rule`, `--line` (trazo de 2px), `--raised`, `--inv` y `--on-inv` (el bloque invertido) y `--guide`. `.ground-carbon` los redefine, así lo mismo funciona sobre los tres suelos.

Tema: el sitio es claro para todos, como pide la skill. El oscuro existe porque ya estaba el botón, y es la misma lógica dada vuelta (base carbón, franjas `carbon-prof`, invertidos en arena). No sigue al sistema.

Contraste de los pares de texto: el más bajo es `--suave` sobre arena, 5.06:1.

La pila usa los tonos isométricos de la skill sobre carbón: caras `#3A3631`, `#2F2C28` y `#24211E` con contorno arena, y el protagonista en `#E2D8C6`, `#C9BEA9` y `#B3A78F`.

## Tipografía

- Anton 400: títulos, siempre en mayúsculas. Títulos de sección `clamp(3.25rem, 8.4vw, 7.5rem)`, interlínea 1.12 (con menos, las tildes tocan el renglón de arriba). Trae aire a la izquierda: los títulos llevan un margen negativo chico para quedar al ras.
- El nombre y "Escribime" se miden contra su contenedor (`cqi`) y lo llenan justo. Anchos de lo dibujado, en em: LAUTARO 3.139, SANDOVAL 3.733, ESCRIBIME 3.877. Si cambia una palabra hay que volver a medir.
- Archivo variable, 400 a 700: texto a 17px, interlínea 1.55, medida de 58 a 65 caracteres. Las herramientas del stack van en 700 y grandes, separadas por líneas verticales, porque es lo que se busca primero.
- Source Code Pro variable: fechas, tecnologías de los sitios, los textos de la cara derecha de la pila y las medidas del enjambre.

## Componentes

- Barra superior fija que toma el suelo de la sección que tiene debajo. La sección activa se marca invertida. En celular, menú desplegable con los nombres en Anton.
- Botones con borde de 2px y radio de 10px; el principal, invertido. Enlaces subrayados con flecha (`ExternalLink` / `.link-out`). Los que van a GitHub, LinkedIn o Instagram llevan el logo a la izquierda, al 60% de opacidad, que se enciende al pasar el mouse.
- Listas con filetes finos horizontales, sin tarjetas: usos del stack, eventos, repos.
- Capturas y fotos con borde de 2px y radio de 16px, sin sombra. Nunca marcos de navegador falsos.
- Fotos con gente en dos tonos (`.photo`, filtro SVG en `Duotone.jsx`). Los archivos están en color: sacando la clase se ven como son.
- La pila (`Pile.jsx`): cada piso es un enlace con su SVG. `--u` es el tamaño de una unidad del dibujo y sale del panel (`cqw`, `cqh`), así escala sola. El clic lo reciben las caras dibujadas, no la caja del enlace, porque las cajas se enciman.

## Movimiento

La regla: cada animación muestra un mecanismo real del trabajo. Por encima de eso, toda la página se construye en enjambre.

Construcción en enjambre (`useSwarmBuild.js`, `swarm.css`, pedida por Lautaro)
- Homenaje a Swarm de Joel Califa y a Swarm Rebuild de Dhvanil Patel: un enjambre de cursores arma la página a la vista mientras se scrollea. La idea y la coreografía son de ellos. El código es propio, porque ninguno de los dos repos tiene licencia.
- Al entrar, los cursores orbitan la marca, que es un piso de la pila, y se reparten. De ahí sacan los pisos, que crecen en el camino y se apilan de abajo hacia arriba.
- Cada sección arranca con guías que salen de las reglas. Cajas e imágenes: cruz, arrastre con la medida en vivo y aparece el elemento real. Texto: caja del tamaño del texto y tipeo con cursor de texto. Líneas: pluma con puntos de anclaje. Lo repetido (herramientas, enlaces, repos): el primero se dibuja y los demás se duplican arrastrando, con la distancia medida.
- Solo se ve el cursor que tiene una tarea en marcha: cuando termina y no hay otra, desaparece. La única excepción es la órbita inicial, cuando todavía no hay contenido que tapar.
- Se construye una vez por carga. Todo está en la lista `TARGETS`; los ajustes y el interruptor (`ENABLED`) están al principio del archivo. Cada tipo de tarea es un generador que avanza un paso por cuadro.
- Sobre la página real solo cambian `visibility` y `clip-path`, así que nada se corre de lugar. Los dibujos van en una capa fija que no recibe clics.
- "Saltar" es el único control: un botón chico abajo a la derecha, visible solo mientras se construye algo. Desaparece al apretarlo o cuando ya se armó todo.
- Colores: los cursores van en cuatro tonos de la paleta, siempre con el opuesto de contorno para que se vean sobre cualquier suelo. Cajas y guías usan `--inv` y `--guide` del suelo donde está cada elemento.
- Nada espera oculto sin JS: el motor oculta un elemento recién cuando está por entrar en pantalla. "Saltar" o Esc muestran todo al instante, y lo que lleva 3 s en pantalla sin cursor libre se muestra solo. Con movimiento reducido no corre; a más de 4 px/ms de scroll, lo que pasa se muestra sin construir. Si algo falla, muestra todo. El bucle duerme si no hay nada que hacer.
- En pantallas de menos de 760 px o equipos con 4 hilos o menos, modo liviano: 7 cursores en vez de 14, sin reglas y solo con la guía vertical.

Con el scroll
- Pila: el área que cruza el 45% de la pantalla es la activa. En la portada la pila está cerrada; al entrar al stack se abre, el piso activo sale hacia adelante y los de abajo le hacen lugar. Son transiciones de `translate` y `fill`.
- Sitios: cada captura es una ventana con la captura larga del sitio adentro. Mientras la pieza cruza la pantalla, los sitios se recorren por dentro; el celular sube sobre la computadora y va a otro ritmo (`--shot`).
- Siempre aprendo y Contacto entran como una placa con las esquinas de arriba redondeadas que se abre a todo el ancho. La sección pinta el suelo anterior (`--layer-prev`) y `.layer-fill` el suyo, recortado.
- GitHub: el calendario se dibuja de izquierda a derecha (máscara con `--reveal`). En pantallas de hasta 860 px muestra los últimos seis meses, para no tener scroll adentro.
- Contacto: "Escribime" se estira hacia abajo desde la línea de la cancha (`scaleY`) y llega a su alto justo cuando la sección queda arriba.
- Contacto, tiro al aro (`HoopShot.jsx`): una pelota hace una parábola y encesta en un aro dibujado de perfil. Gira con efecto hacia atrás, se estira y se aplasta apenas al salir y al frenarse en la red; al encestar la red se sacude y aparece "SWISH" con un destello de líneas. Vive en su propio espacio, arriba a la derecha del título. Sin animación se ve la pelota adentro de la red. Los ajustes están al principio de `HoopShot.css`.
- Barra de profundidad (`useScrollSections`, `.topbar-depth`): bajo la barra superior, un corte de la página con un tramo por sección en el tono de su suelo (`--seg-arena`, `--seg-papel`, `--seg-carbon`), medido en espacio de scroll con la misma línea del 40% que decide la sección activa. Lo recorrido se ve lleno, lo que falta tenue y una marca indica dónde estás. En celular, al lado del nombre, aparece además la sección actual.
- Ciberseguridad (`Decode.jsx`): en el párrafo de "Sobre mí", Hack The Box, picoCTF y HackLab aparecen en ROT13 y cada letra gira hacia atrás hasta quedar en su lugar, en onda, mientras el párrafo entra. La palabra real queda debajo, transparente (el párrafo no se mueve y el subrayado sigue), y la cifrada se escala entera a su ancho. Va con JS en todos los navegadores; con movimiento reducido se ve el texto real y el enlace lleva el texto real en `aria-label`.

Garantías
- Todo lo de scroll en CSS está dentro de `@supports (animation-timeline: view())` y `@media screen and (prefers-reduced-motion: no-preference)`. Con movimiento reducido todo se ve en su estado final, quieto.
- Navegadores sin `animation-timeline`: `useScrubFallback` mide los mismos tramos (`--scrub`) con JS y `scroll-fallback.css` mueve las mismas `@keyframes` pausadas y adelantadas según el progreso. Firefox 156 lo necesitaba; el 162 ya las trae.
- Contacto ocupa al menos una pantalla: al ser la última sección, así siempre queda scroll para que el tiro al aro termine.
- Los contenedores que recortan y tienen animaciones de scroll adentro usan `overflow: clip`, no `hidden`: `hidden` los vuelve contenedores de scroll y congela las animaciones de sus hijos.
- Verificado el 26/12/2026 en Chrome (de 320 a 2560 px, claro y oscuro) y en Firefox 162 a 1440 px, sin desborde horizontal ni elementos ocultos al terminar.
- Presupuesto: el sitio ya tiene todo el movimiento que necesita. Antes de sumar otro efecto, medir un recorrido completo. Referencia a 1440 px con el enjambre andando: cuadro p50 y p95 de 17 ms, el peor de 67 ms.

## Superficies del navegador

Selección con el bloque invertido, `caret-color`, barras de scroll en los tonos del sitio, anillo de foco de 2px con separación de 3px (en la pila, el contorno del piso se engrosa), subrayados con `text-underline-offset`, `theme-color` según el tema.

## Recursos

- `public/work/*-long.webp`: capturas de ccr-landing.vercel.app e ikigai-alpha-eight.vercel.app, tomadas con Chrome headless (IKIGAI el 29/09/2026; CCR el 26/12/2026, con `prefers-reduced-motion` para que no falten títulos) después de recorrer cada página para que cargue todo. Se desplazan con el scroll: escritorio 1440×3600 y celular 390×2600.
- `public/fotos/*.webp`: tres fotos elegidas por Lautaro, en color y sin metadatos. La del CTF es de 1280×960; la del Rally, de 668×501 (recortada de una captura que pasó él el 26/12/2026); la del torneo, de 720×1280 (se recorta con `photo.focus`).
- `public/profile.webp`: `profile.jpeg` reducida a 640 px de ancho.
- `public/og.png`: la portada a 1200×630, sin barra ni botones, para vistas previas en WhatsApp y redes.
- `public/favicon.svg`: un bloque de la pila sobre carbón.
