# AGENTS.md - Portafolio de Lautaro Sandoval

Reglas para cualquier agente que trabaje en este repo. `PRODUCT.md` dice qué es verdad sobre Lautaro y su trabajo; `DESIGN.md` describe el sistema visual. Si algo acá contradice a esos dos archivos, mandan ellos.

## 1. Qué es

- Portafolio personal. Lo leen dos públicos a la vez: instituciones y comercios de Resistencia que necesitan un sitio, y reclutadores que buscan a alguien para un equipo.
- Concepto: el stack es una pila de bloques. Cada piso es un área (web, IA, datos, seguridad, lenguajes) y arriba siempre hay uno punteado, "Lo próximo", porque sigue aprendiendo. La página muestra las herramientas junto a dónde las usó.
- Lo que Lautaro quiere destacar: sus herramientas y que aprende todo el tiempo. Repulsor y el assembler 8086 se sacaron porque a él no le parecían gran cosa: no volver a sumarlos sin que lo pida.

## 2. Reglas de diseño

- Colores y letras salen de la skill `diseno-arena-carbon` de Lautaro: dos tonos, arena y carbón, con sus neutros. No se agregan colores. El único color de la página lo traen las capturas de los sitios.
- Lo importante se marca invirtiendo (carbón sobre arena o al revés), y en cada composición hay un solo elemento invertido.
- Tokens en `src/index.css`. Tres suelos: `arena`, `papel` y `carbon`. Cada sección declara el suyo con la clase `ground-*` y el atributo `data-ground`. Adentro se usan los roles (`--ink`, `--ink-2`, `--rule`, `--line`, `--raised`, `--inv`, `--on-inv`), nunca un tono de la paleta directo, así todo funciona en los tres suelos y en los dos temas.
- `--clara` no se usa para texto sobre arena, ni `--suave` sobre carbón.
- El sitio es claro para todos; el oscuro se elige con el botón y no sigue al sistema. Todo color nuevo necesita su valor en ambos temas.
- Tipografías: Anton para títulos (siempre en mayúsculas, un solo peso, interlínea de 1.12 o más si hay tildes), Archivo para el texto y Source Code Pro para datos. No sumar otras.
- Monoespaciada solo para datos: fechas, medidas, etiquetas de tecnologías y los textos de la pila.
- Bordes de 2px, radio de 10px en botones y 16px en marcos. Sin sombras.
- Las fotos con gente llevan la clase `photo`, que las pasa a dos tonos. Los archivos se guardan en color. Aparecen otras personas: no sumar fotos nuevas sin que Lautaro las elija.
- El básquet aparece solo en el tiro al aro de Contacto y en una frase de "Sobre mí".
- Prohibido: texto con gradiente, etiquetas o "badges" arriba de los títulos, numerar secciones (01, 02), filas de cifras sueltas, brillos (`box-shadow` de color sin desplazamiento), emojis como íconos, tarjetas iguales con ícono + título + texto como estructura de la página.
- Contraste mínimo 4.5:1 para texto, verificado en los dos temas.
- El contenido se ve por defecto. Nada de `opacity: 0` en CSS esperando a que la sección entre en pantalla. La única excepción es `useSwarmBuild`, que oculta por JS justo antes de construir y siempre devuelve el elemento.
- Movimiento: cada animación muestra un mecanismo real del trabajo (detalle en `DESIGN.md`). No agregar efectos decorativos sueltos. La entrada de los elementos es una sola, el enjambre de cursores: para sumar o sacar algo se toca la lista `TARGETS` de `useSwarmBuild.js`, no se crea otra entrada. El código del enjambre es propio: los repos de Swarm y Swarm Rebuild no tienen licencia, así que no se copia nada de ellos.
- Animaciones de scroll: siempre dentro de `@supports (animation-timeline: view())` y `@media screen and (prefers-reduced-motion: no-preference)`, con el contenido visible si no corren. Si un contenedor recorta y tiene animaciones de scroll adentro, usar `overflow: clip`, nunca `hidden`.
- Toda animación de scroll necesita también su respaldo para navegadores sin soporte (Firefox): el tramo va en la variable `--scrub` (fuera del `@supports`) y la versión nativa usa `animation-range: var(--scrub)`; el elemento lleva `data-scrub` (vacío, o el selector del ancestro que se mide), y en `src/scroll-fallback.css` se agrega la regla con la misma animación pausada y `animation-delay: calc(var(--p) * -1s)`. El motor es `useScrubFallback`.

## 3. Contenido y textos

- Todo el texto vive en `src/content.js`.
- Voseo rioplatense ("escribime", "probalo"), como escribe Lautaro.
- No inventar datos. Cada afirmación sale del README o del código de un repo, de una publicación suya en LinkedIn, o la confirma Lautaro. La fuente se anota en `PRODUCT.md`. Si falta un dato, se escribe una frase más simple, no una cifra supuesta.
- Antes de publicar texto nuevo, pasarlo por el skill humanizer: sin rayas (—), sin "no es X, es Y", sin tríadas de relleno, sin palabras infladas.

## 4. Stack

- Vite + React 19, CSS vanilla con variables.
- Sin librerías de animación: transiciones CSS, `animation-timeline: view()` con fallback visible y WAAPI (`element.animate`) en el enjambre.
- `lucide-react` para íconos de interfaz, `react-icons` (solo `fa6`) para los logos de GitHub, LinkedIn e Instagram, `react-github-calendar` para el calendario, `@fontsource` para las fuentes.

## 5. Secciones

1. Inicio (`Intro.jsx`): el nombre a todo el ancho de la columna, presentación y, a la derecha, el panel de carbón con la pila (`Pile.jsx`).
2. Mi stack (`Stack.jsx`): las cinco áreas con sus herramientas y en qué las usó. El panel de la pila queda fijo al costado y marca el área que se está leyendo.
3. Sitios publicados: IKIGAI y CCR, con capturas reales de escritorio y celular (`public/work/`).
4. Siempre aprendo (`Learning.jsx`): cursos, competencias y eventos, lo más nuevo primero, con fotos (`public/fotos/`). Para sumar uno alcanza con agregarlo arriba de `learning.items`.
5. Sobre mí: foto, texto (con los enlaces a las plataformas de CTF que se descifran con `Decode.jsx`), estudio e idiomas.
6. GitHub: calendario y repos recientes desde la API.
7. Contacto: el tiro al aro (`HoopShot.jsx`), "Escribime" a todo el ancho, mail con botón de copiar y redes con su logo. El pie lleva solo el © y "Volver arriba".

## 6. Antes de dar algo por terminado

- `npm run lint` y `npm run build` sin errores.
- Capturas a 1440 px y 390 px de ancho, en tema claro y oscuro, sin scroll horizontal.
- Si cambian las capturas de los sitios, regenerarlas en `public/work/` en WebP. Si cambia la portada, regenerar `public/og.png`.
