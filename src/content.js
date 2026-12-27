// Todo el texto del sitio vive acá. Los datos salen de los README de cada repo
// y de las publicaciones de Lautaro en LinkedIn; la fuente de cada uno está en
// PRODUCT.md. Si algo cambia, se actualiza en este archivo.

export const person = {
  name: 'Lautaro Sandoval',
  fullName: 'Lautaro Emanuel Sandoval',
  email: 'lautaroemanuelsandoval@gmail.com',
  location: 'Resistencia, Chaco',
  github: 'https://github.com/sandobaitt',
  githubUser: 'sandobaitt',
  linkedin: 'https://www.linkedin.com/in/lautarosandoval',
  instagram: 'https://instagram.com/lautisando_',
};

export const hero = {
  lead:
    'Hago sitios web para instituciones de Resistencia y estudio Ingeniería en Sistemas de Información en la UTN. También armo proyectos con bases de datos y agentes de IA, y compito en CTFs de ciberseguridad.',
  sites: 'Ver los sitios',
};

// Secciones del menú, en el orden de la página.
export const sections = [
  { id: 'stack', label: 'Stack' },
  { id: 'sitios', label: 'Sitios' },
  { id: 'aprendo', label: 'Aprendizaje' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'github', label: 'GitHub' },
  { id: 'contacto', label: 'Contacto' },
];

// El stack. Cada área es un piso de la pila de la portada, de arriba (web) hacia
// abajo (lenguajes):
// - label y note: lo que se lee en las dos caras del bloque. Cortos, que entren.
// - uses: dónde se usó. Con url se muestra como enlace.
export const stack = {
  title: 'Mi stack',
  intro: 'De la web para abajo: las herramientas que uso en cada área y en qué las usé.',
  // El bloque punteado de arriba de todo, que lleva a "Siempre aprendo".
  next: { label: 'Lo próximo', name: 'Lo próximo: siempre aprendo' },
  areas: [
    {
      id: 'web',
      label: 'Web',
      note: 'React, Next.js',
      name: 'Web',
      text: 'Es lo que más hago. Sitios para instituciones de la ciudad y prototipos para la facultad.',
      tools: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Sanity', 'Vite', 'Vercel'],
      uses: [
        {
          name: 'IKIGAI',
          text: 'Directorio de 14 profesionales con filtro y búsqueda, sin framework.',
          url: 'https://ikigai-alpha-eight.vercel.app',
        },
        {
          name: 'CCR',
          text: 'Los voluntarios cargan retiros y novedades desde Sanity, sin tocar código.',
          url: 'https://ccr-landing.vercel.app',
        },
        {
          name: 'SquatGym',
          text: 'Prototipo de gestión para una cadena de gimnasios. Cubre 24 casos de uso y lo hicimos en equipo para Diseño de Sistemas.',
          url: 'https://tp-diseno.vercel.app',
        },
      ],
    },
    {
      id: 'ia',
      label: 'IA',
      note: 'MCP, OAuth',
      name: 'IA y automatización',
      text: 'Conecto agentes con sistemas que ya existen y les doy solo los permisos que necesitan.',
      tools: ['MCP', 'OAuth', 'TypeScript', 'Node.js', 'Power Automate'],
      uses: [
        {
          name: 'moodle-mcp',
          text: 'Conecta el campus de la facultad con Claude, ChatGPT u otro agente. Le preguntás qué tenés que entregar esta semana y te contesta. Solo puede leer.',
          url: 'https://github.com/sandobaitt/moodle-mcp',
        },
        {
          name: 'Accesos a OneDrive',
          text: 'Un flujo de Power Automate que responde por mí los pedidos de acceso a mis apuntes y anota cada uno en un Excel.',
        },
      ],
    },
    {
      id: 'datos',
      label: 'Datos',
      note: 'SQL, Redis, k6',
      name: 'Datos y backend',
      text: 'Bases relacionales y NoSQL, y pruebas de carga para saber qué conviene optimizar.',
      tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Cassandra', 'Neo4j', 'Fastify', 'Docker', 'k6'],
      uses: [
        {
          name: 'Redis + k6',
          text: 'Una API de viajes bajo carga, hecha en grupo. Con la caché en Redis, las consultas a PostgreSQL bajaron de 155 a 1,7 por segundo.',
          url: 'https://github.com/sandobaitt/expo-desarrollo',
        },
        {
          name: 'Guía SGBD',
          text: 'Mis prácticas resueltas de la materia de bases de datos, con los scripts para repetirlas.',
          url: 'https://github.com/sandobaitt/Guia-SGBD-2026',
        },
      ],
    },
    {
      id: 'seguridad',
      label: 'Seguridad',
      note: 'Kali, Ghidra',
      name: 'Ciberseguridad',
      text: 'Resuelvo CTFs en equipo: web, criptografía, forense, ingeniería inversa y binarios.',
      tools: ['Kali Linux', 'Ghidra', 'Wireshark', 'ExifTool', 'Netcat', 'Python'],
      uses: [
        { name: 'AWS Learning Day', text: 'Tercer puesto nacional en el CTF, con el equipo Chaco.' },
        { name: 'picoCTF 2026', text: 'Resolvimos 67 de los 70 desafíos con el equipo Big Brain.' },
      ],
    },
    {
      id: 'lenguajes',
      label: 'Lenguajes',
      note: 'Python, C++, Go',
      name: 'Lenguajes y sistemas',
      text: 'Lo que uso en las prácticas de la facultad, los scripts y las competencias.',
      tools: ['Python', 'C', 'C++', 'Go', 'Haskell', 'Linux', 'Bash', 'Git'],
      uses: [
        {
          name: 'verificar.py',
          text: 'Un script en Python que revisa que mis diagramas UML coincidan entre sí.',
          url: 'https://github.com/sandobaitt/dsi-2026',
        },
        {
          name: 'Ejercicios en Go',
          text: 'Guía y parciales resueltos de complejidad: recursividad y divide y vencerás.',
          url: 'https://github.com/sandobaitt/Ejercicios-Complejidad',
        },
      ],
    },
  ],
};

export const sites = {
  title: 'Sitios publicados',
  intro: 'Dos sitios que están en línea, hechos para instituciones de la ciudad.',
  items: [
    {
      id: 'ikigai',
      name: 'Instituto de Clínicas IKIGAI',
      place: 'Av. Paraguay 636, Resistencia',
      summary:
        'El instituto reúne medicina clínica, salud mental, nutrición y terapias del neurodesarrollo. El sitio tiene un directorio de 14 profesionales en cinco áreas, con filtro por área y búsqueda por nombre. Cada especialista tiene un botón de WhatsApp que abre el chat con el mensaje ya escrito.',
      detail:
        'Está hecho con HTML, CSS y JavaScript, sin framework en el cliente, y usa datos estructurados de Schema.org para búsquedas locales.',
      stack: ['HTML', 'CSS', 'JavaScript', 'Schema.org'],
      url: 'https://ikigai-alpha-eight.vercel.app',
      repo: 'https://github.com/sandobaitt/IKIGAI',
      desktop: '/work/ikigai-desktop-long.webp',
      mobile: '/work/ikigai-mobile-long.webp',
    },
    {
      id: 'ccr',
      name: 'Crecer con Cristo Redentor',
      place: 'Comunidad juvenil de la Parroquia Asunción, Resistencia',
      summary:
        'Los voluntarios de la comunidad cargan las fechas de retiros y las novedades desde Sanity, un CMS, sin tocar código. El evangelio del día se actualiza solo. Al entrar, la cruz redentorista se convierte en la palabra Cristo, y en computadora la galería de fotos gira en 3D con WebGL.',
      detail: null,
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Sanity', 'WebGL'],
      url: 'https://ccr-landing.vercel.app',
      repo: 'https://github.com/sandobaitt/ccr-landing',
      desktop: '/work/ccr-desktop-long.webp',
      mobile: '/work/ccr-mobile-long.webp',
    },
  ],
};

// Cursos, competencias y eventos, lo más nuevo primero. El que lleva
// `featured` abre la sección con la foto grande. Para sumar uno, se agrega
// arriba de la lista; `photo.focus` es el punto de la foto que no se recorta.
export const learning = {
  title: 'Siempre aprendo',
  intro: 'Además de la cursada me anoto en cursos, competencias y eventos. Esto es lo que hice en 2026.',
  items: [
    {
      id: 'conaiisi',
      featured: true,
      date: '2026-11',
      month: 'Noviembre',
      name: 'CTF del CoNaIISI',
      role: 'Organizador',
      text: 'Con mi equipo armamos la competencia de ciberseguridad del congreso nacional de ingeniería informática. Fueron 12 desafíos web en tres horas, con más de 30 equipos y 100 participantes. Era la primera vez que organizábamos algo así.',
      photo: {
        src: '/fotos/ctf-conaiisi.webp',
        alt: 'Selfie con el aula llena de participantes del CTF del CoNaIISI',
        width: 1280,
        height: 960,
        focus: '50% 62%',
      },
    },
    {
      id: 'aws',
      date: '2026-11',
      month: 'Noviembre',
      name: 'CTF del AWS Learning Day',
      role: 'Tercer puesto nacional',
      text: 'Con el equipo Chaco, junto a Ivo Sodja y Alejo Rojas. Resolvimos los ocho retos.',
    },
    {
      id: 'rally',
      date: '2026-10',
      month: 'Octubre',
      name: 'Rally Latinoamericano de Innovación',
      role: 'Segundo puesto en Impacto Social, sede UTN FRRe',
      text: 'En 28 horas diseñamos Caminito. Celulares en desuso detectan baldosas levantadas, pozos y grietas, y con esos datos una app arma recorridos accesibles.',
      link: { text: 'Ver el prototipo', url: 'https://caminito.vercel.app' },
      photo: {
        src: '/fotos/rally-premio.webp',
        alt: 'Entrega de premios del Rally de Innovación en la UTN FRRe, con el grupo en fila y el cartel del premio',
        width: 668,
        height: 501,
        focus: '50% 50%',
      },
    },
    {
      id: 'desarrollo-ia',
      date: '2026-09',
      month: 'Septiembre',
      name: 'Desarrollo con IA: el nuevo programador',
      role: 'Curso de BIG school',
    },
    {
      id: 'tap',
      date: '2026-08',
      month: 'Agosto',
      name: 'Torneo Argentino de Programación',
      role: 'Instancia nacional del ICPC',
      text: 'Cinco horas resolviendo ejercicios en C++, con Emiliano Aguirre Egea y Ernesto Pablo Sanabria Cayre.',
      photo: {
        src: '/fotos/torneo-programacion.webp',
        alt: 'Los tres integrantes del equipo frente a la computadora en el Torneo Argentino de Programación',
        width: 720,
        height: 1280,
        focus: '50% 34%',
      },
    },
    {
      id: 'hacking-etico',
      date: '2026-04',
      month: 'Abril',
      name: 'Ciberseguridad y hacking ético',
      role: 'Curso de BIG school',
      text: 'Laboratorios con Kali Linux: auditoría web, XSS y análisis de ransomware.',
    },
    {
      id: 'picoctf',
      date: '2026-03',
      month: 'Marzo',
      name: 'picoCTF',
      role: 'Puesto 356 entre unos 4.000 equipos',
      text: 'Con el equipo Big Brain resolvimos 67 de los 70 desafíos y sumamos 13.100 de los 14.500 puntos.',
    },
  ],
};

export const about = {
  title: 'Sobre mí',
  lead: 'Me gusta probar herramientas nuevas y entender qué pasa debajo de lo que uso.',
  paragraphs: [
    'Estudio en la UTN desde 2023. Fuera de la cursada hago sitios web, practico programación competitiva y sigo de cerca lo que sale en inteligencia artificial.',
  ],
  // Párrafo de ciberseguridad, en partes: los textos van tal cual y los
  // objetos { text, url } se muestran como enlaces que se descifran.
  security: [
    'También me gusta la ciberseguridad. Resuelvo CTFs en ',
    { text: 'Hack The Box', url: 'https://www.hackthebox.com' },
    ', ',
    { text: 'picoCTF', url: 'https://picoctf.org' },
    ' y el ',
    { text: 'HackLab de Software Seguro', url: 'https://www.softwareseguro.com.ar' },
    '. Y juego al básquet.',
  ],
  facts: [
    { term: 'Estudio', value: 'Ingeniería en Sistemas de Información, UTN Facultad Regional Resistencia' },
    {
      term: 'Idiomas',
      value: 'Español nativo. Inglés técnico, entre B1 y B2: leo documentación y escribo commits e issues en inglés.',
    },
  ],
};

export const github = {
  title: 'En GitHub',
  intro: 'Mis contribuciones y los últimos repositorios en los que trabajé.',
};

export const contact = {
  heading: 'Escribime',
  text:
    'Si necesitás un sitio para tu institución o comercio, o estás armando un equipo y buscás a alguien, contame qué tenés en mente.',
};

// El botón del enjambre de cursores que construye la página.
export const swarm = {
  skip: 'Saltar',
};
