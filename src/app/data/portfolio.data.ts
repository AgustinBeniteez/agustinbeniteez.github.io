import { DeveloperProfile, EducationItem, ExperienceItem, LanguageItem, Project, SkillCategory } from '../models/project.model';

export const DEVELOPER_PROFILE: DeveloperProfile = {
  name: 'Agustín Benítez',
  alias: 'AgusTheKing',
  title: 'Web Developer & Indie Game Creator',
  subtitle: 'Desarrollador Frontend & Backend',
  bio: 'Desarrollador web y de software con pasión por la creación de videojuegos. Me gusta transformar ideas en código limpio, arquitecturas escalables y mundos visuales con identidad propia, desde aplicaciones web completas hasta mi propio videojuego "Arch: Origins of a King".',
  location: 'Chiclana de la Frontera, España',
  experienceYears: '3+ años creando proyectos web',
  quote: '"El código es la estructura, el diseño es el alma y el videojuego es el viaje."',
  socials: [
    {
      name: 'github',
      label: 'GitHub',
      url: 'https://github.com/AgustinBeniteez',
      icon: 'fa-brands fa-github'
    },
    {
      name: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/agustin-benitez-lopez/',
      icon: 'fa-brands fa-linkedin'
    },
    {
      name: 'email',
      label: 'Contacto Directo',
      url: 'mailto:adivinanzas1991@gmail.com',
      icon: 'fa-solid fa-envelope'
    }
  ],
  education: [
    {
      title: 'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)',
      center: 'IES Fernando Aguilar Quignón',
      period: '2024 - Actualidad'
    },
    {
      title: 'Técnico en Sistemas Microinformáticos y Redes (SMR)',
      center: 'IES Pablo Ruiz Picasso',
      period: 'Sept. 2022 - Jul. 2024'
    }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'Frontend & Web',
    icon: 'fa-solid fa-code',
    skills: [
      { name: 'Angular', level: 'Framework principal' },
      { name: 'Tailwind CSS', level: 'Estilos modernos' },
      { name: 'JavaScript & TypeScript', level: 'Lógica avanzada' },
      { name: 'HTML5 & Semántica', level: 'Estructura web' },
      { name: 'CSS3 / Animaciones', level: 'UI / UX fluida' }
    ]
  },
  {
    name: 'Game Dev & Lógica',
    icon: 'fa-solid fa-gamepad',
    skills: [
      { name: 'Game Design & 3D', level: 'Mecánicas y bucle' },
      { name: 'Modelado 3D & Concept', level: 'Assets y diseño' },
      { name: 'Motores 3D / WebGL', level: 'Renderizado interactivo' },
      { name: 'State Management', level: 'Física y entidades' }
    ]
  },
  {
    name: 'Backend & Herramientas',
    icon: 'fa-solid fa-toolbox',
    skills: [
      { name: 'Node.js', level: 'Servicios backend' },
      { name: 'SQL & Bases de datos', level: 'Consultas y esquemas' },
      { name: 'Java & Spring Boot', level: 'Desarrollo backend & APIs' },
      { name: 'Python & Scripts', level: 'POO y utilidades' },
      { name: 'Git & GitHub', level: 'Control de versiones' },
      { name: 'Figma', level: 'Prototipado visual' }
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'arch-origins-of-a-king',
    title: 'Arch: Origins of a King',
    subtitle: 'Roguelite de acción en 3D',
    year: '2024 - Actualidad',
    category: 'game',
    tagline: 'Supervivencia roguelite 3D isométrica ambientada en magia artúrica con Arturo y Morgana.',
    description: 'Estoy creando un roguelite de acción en 3D con Java y libGDX. En cada partida eliges personaje, combinas armas y amuletos y te enfrentas a oleadas de enemigos, en solitario o con amigos.',
    loreOrDetails: 'Arturo usa espadas y antimagia para atacar de cerca. Morgana atrapa enemigos a distancia y lanza orbes con su grimorio. El árbol de talentos permite probar distintas formas de jugar con cada personaje.',
    features: [
      'Roguelite Survivor 3D Isométrico: acción y supervivencia roguelite contra hordas masivas de enemigos, criaturas de élite y jefes de fase con cámara isométrica.',
      'Personajes con Magia Artúrica Única: Arturo (antimagia, mandoble y cortes de choque) y Morgana (magia oscura, rayos arcanos, orbes y grimorio).',
      'Multijugador Cooperativo Steamworks: P2P funcional con creación/búsqueda de lobbies, sincronización en tiempo real y chat de voz.',
      'Progresión y Árbol de Talentos (Bloodweb): desbloqueo de perks, arsenal mágico, amuletos coleccionables y sinergias de combate.',
      'Herramientas Propias de Autoría (ARCH Studio): suite interna independiente para crear y validar mapas en formato binario ARCHMAP, partículas VFX y arsenal.',
      'Multiplataforma y Steam Deck: optimizado para Windows y Linux con JRE portable, soporte de mando completo (Steam Input) y localización en Español, Inglés y Japonés.'
    ],
    technologies: [
      'Java 17 (Gradle Toolchain)',
      'libGDX (3D) & LWJGL3',
      'OpenGL & Shaders VFX',
      'Steamworks API (P2P & Lobbies)',
      'Formato Binario ARCHMAP',
      'ARCH Studio (Map & VFX Editor)',
      'JSON Game Data Architecture',
      'Launch4j & JPackage'
    ],
    role: 'Creador y único desarrollador del juego',
    status: 'En desarrollo',
    projectUrl: 'https://arch-game.vercel.app',
    demoUrl: 'https://arch-game.vercel.app',
    image: 'assets/images/portadavideo.webp',
    gallery: [
      'assets/images/portadavideo.webp',
      'assets/images/morganaSplashArt.webp',
      'assets/images/projects/laux_gameplay.webp',
      'assets/images/projects/laux_selector.webp',
      'assets/images/projects/laux_game_presentacion.webp'
    ]
  },
  {
    id: 'anime-lover',
    title: 'AnimeLover',
    subtitle: 'Catálogo personal de anime y manga',
    year: '2024 - 2026',
    category: 'web',
    tagline: 'Organiza tus series y mangas por estado y descubre qué ver después.',
    description: 'Creé AnimeLover para reunir en un solo sitio las series y los mangas que sigo. Cada ficha incluye la portada, la sinopsis y el estado de seguimiento.',
    loreOrDetails: 'La aplicación consulta una API para mostrar el catálogo. Organicé las listas por estado para que sea fácil distinguir lo pendiente de lo que ya has terminado.',
    features: [
      'Listas de pendientes, favoritos y títulos completados.',
      'Catálogo visual con portadas en alta definición y fichas técnicas completas.',
      'Buscador dinámico y filtrado instantáneo por categorías y temporadas.',
      'Vista adaptable a móviles y escritorio.'
    ],
    technologies: ['Next.js', 'Tailwind CSS', 'TypeScript', 'React', 'REST API', 'Vercel'],
    role: 'Desarrollo full stack',
    status: 'Publicado en Vercel',
    projectUrl: 'https://anime-lover-list.vercel.app',
    image: 'assets/images/projects/animeLover.webp',
    thumbnail: 'assets/images/projects/thumbs/animeLover.webp'
  },
  {
    id: 'custom-browser-main-page',
    title: 'Custom Browser Main Page',
    subtitle: 'Extensión para Chrome y Firefox',
    year: '2024 - 2025',
    category: 'extension',
    tagline: 'Personaliza cada pestaña nueva con notas, el tiempo y tus accesos rápidos.',
    description: 'Esta extensión convierte la pestaña nueva en un panel personal. Puedes mover las notas, elegir el fondo y dejar a mano el buscador, la previsión del tiempo y tus enlaces habituales.',
    loreOrDetails: 'Usé Manifest V3 y WebExtensions para integrar el panel en el navegador. Los ajustes se guardan con la API de almacenamiento y se recuperan al abrir otra pestaña.',
    features: [
      'Widgets modulares arrastrables: notas, buscador, accesos rápidos y clima.',
      'Personalización de fondos y temas oscuros/claros automáticos.',
      'Almacenamiento persistente mediante Storage API sincronizado con el navegador.',
      'Soporte multi-navegador (Chromium, Firefox, Brave, Edge).'
    ],
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'WebExtensions', 'Open Source'],
    role: 'Diseño y desarrollo de la extensión',
    status: 'Publicado con código abierto',
    projectUrl: 'https://custom-browser-main-page.vercel.app',
    githubUrl: 'https://github.com/AgustinBeniteez/Custom-Browser-Main-Page',
    image: 'assets/images/projects/customMainPage.webp',
    thumbnail: 'assets/images/projects/thumbs/customMainPage.webp'
  },
  {
    id: 'arch-origins-web',
    title: 'Arch: Origins of a King',
    subtitle: 'Web oficial, wiki y documentación de la API',
    year: '2024 - 2026',
    category: 'web',
    tagline: 'Explora los personajes, las armas y la API de mi videojuego indie.',
    description: 'Diseñé la web oficial de Arch para que los jugadores puedan consultar las habilidades de cada personaje, comparar armas y amuletos y entender las mecánicas antes de jugar.',
    loreOrDetails: 'La web reúne una wiki en tres idiomas y la documentación de la API. Adapté la interfaz al estilo pixel art del juego e incorporé música ambiental con Web Audio.',
    features: [
      'Explorador interactivo de la Wiki con detalles de lore, personajes, armas y amuletos.',
      'Documentación de API y recursos del ecosistema del juego.',
      'Soporte multi-idioma (Español, Inglés, Japonés).',
      'Efectos de audio ambiental inmersivos y diseño adaptativo a móviles y escritorio.'
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Web Audio API', 'Vercel'],
    role: 'Diseño de interfaz y desarrollo frontend',
    status: 'Publicado en Vercel',
    projectUrl: 'https://arch-game.vercel.app',
    demoUrl: 'https://arch-game.vercel.app',
    image: 'assets/images/projects/arch-game-web.webp',
    thumbnail: 'assets/images/projects/thumbs/arch-game-web.webp',
    gallery: [
      'assets/images/projects/arch-game-web.webp',
      'assets/images/arch/titleMenu.webp',
      'assets/images/arch/creditsBackground8.webp'
    ]
  },
  {
    id: 'enma-manualidades',
    title: 'Enma Manualidades',
    subtitle: 'Tienda online de artesanía',
    year: '2024',
    category: 'web',
    tagline: 'Tienda de artesanía con carrito y panel para gestionar pedidos e inventario.',
    description: 'Desarrollé una tienda para vender piezas artesanales. Los clientes pueden filtrar el catálogo y preparar su pedido. Desde el panel de administración, la tienda gestiona productos y existencias.',
    loreOrDetails: 'Separé la compra de las tareas de gestión. El panel permite subir fotos, modificar el inventario y pausar un artículo sin tener que eliminar su ficha.',
    features: [
      'Catálogo interactivo con filtros por material, precio y categoría.',
      'Panel de administración protegido para añadir, editar o pausar artículos.',
      'Carrito de compras dinámico con cálculo automático de envíos.',
      'Diseño responsive adaptado a cualquier dispositivo táctil.'
    ],
    technologies: ['Node.js', 'SQL', 'HTML5', 'CSS3', 'JavaScript'],
    role: 'Desarrollo full stack',
    status: 'Publicado',
    projectUrl: 'https://enmamanualidades.vercel.app',
    githubUrl: 'https://github.com/AgustinBeniteez/enma-manualidades-public-repository',
    image: 'assets/images/projects/webEnmaManualidades.webp',
    thumbnail: 'assets/images/projects/thumbs/webEnmaManualidades.webp',
    gallery: [
      'assets/images/projects/webEnmaManualidades.webp',
      'assets/images/EnmaManualidades-web.webp',
      'assets/images/EnmaManualidades-admin.webp'
    ]
  },
  {
    id: 'valorantdle',
    title: 'Valorantdle',
    subtitle: 'Juego diario de adivinanzas',
    year: '2024 - 2025',
    category: 'web',
    tagline: 'Adivina agentes y armas de Valorant a partir de pistas visuales y sonidos.',
    description: 'Creé cinco retos diarios para reconocer agentes, habilidades y armas de Valorant. En unos se juega con imágenes y en otros hay que identificar el sonido de un disparo.',
    loreOrDetails: 'Cada intento actualiza las pistas en pantalla. El navegador conserva la racha de partidas para poder volver al día siguiente sin crear una cuenta.',
    features: [
      '5 modos de juego: Clásico, Habilidades, Siluetas, Audio de Skins y Modo Ahorcado.',
      'Sistema de pistas inteligente con retroalimentación cromática en tiempo real.',
      'Sincronización de estadísticas diarias y rachas sin necesidad de registro obligatorio.',
      'Imágenes y sonidos optimizados para los retos diarios.'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Vercel CDN'],
    role: 'Desarrollo full stack y diseño de interfaz',
    status: 'Publicado',
    projectUrl: 'https://valorantdle-game.vercel.app',
    githubUrl: 'https://github.com/AgustinBeniteez/valorantdle',
    image: 'assets/images/projects/valorantdle-banner.webp',
    thumbnail: 'assets/images/projects/thumbs/valorantdle-banner.webp',
    gallery: [
      'assets/images/projects/valorantdle-banner.webp',
      'assets/images/Valorantdle-gallery1.webp',
      'assets/images/Valorantdle-gallery2.webp'
    ]
  },
  {
    id: 'melody-player',
    title: 'Melody',
    subtitle: 'Reproductor web con temas visuales',
    year: '2024',
    category: 'web',
    tagline: 'Escucha música en el navegador y cambia el tema al ritmo de cada álbum.',
    description: 'Diseñé un reproductor de música para el navegador con carátulas, cola de reproducción y temas de color. Permite controlar la música con el ratón o con atajos de teclado.',
    loreOrDetails: 'Tomé como referencia los mandos de un equipo de música. Con Web Audio ajusté las transiciones de volumen y sincronicé la barra de progreso con la pista.',
    features: [
      'Control de reproducción continuo, repetición, aleatorio y cola de canciones.',
      'Selector de temas visuales que adapta la interfaz al estilo del álbum.',
      'Barra de progreso arrastrable e interactiva en tiempo real.',
      'Atajos de teclado para pausar, saltar y ajustar el volumen.'
    ],
    technologies: ['HTML5 Audio API', 'CSS3 Animations', 'JavaScript', 'UI Design'],
    role: 'Diseño de interfaz y desarrollo frontend',
    status: 'Demo disponible',
    projectUrl: 'https://melody-topaz.vercel.app',
    githubUrl: 'https://github.com/AgustinBeniteez/melody',
    image: 'assets/images/projects/previewMelody.webp',
    thumbnail: 'assets/images/projects/thumbs/previewMelody.webp',
    gallery: [
      'assets/images/projects/previewMelodyAlbum.webp',
      'assets/images/projects/previewMelodyThemes.webp'
    ]
  },
  {
    id: 'wiki-mods-atk',
    title: 'Wiki Mods ATK',
    subtitle: 'Guías de mods para Minecraft y Los Sims 4',
    year: '2023 - 2025',
    category: 'tool',
    tagline: 'Consulta recetas, versiones compatibles y descargas de mis mods.',
    description: 'Reuní los mods que creé para Minecraft y Los Sims 4 en una wiki. Cada guía explica cómo instalar el contenido, qué versiones admite y dónde descargarlo.',
    loreOrDetails: 'Organicé la información por juego y versión para que los jugadores puedan buscar una receta o consultar los cambios de una actualización antes de instalarla.',
    features: [
      'Buscador instantáneo de recetas y bloques con filtrado por versión.',
      'Galería interactiva con previsualización de texturas en 3D/2D.',
      'Enlaces directos a repositorios y plataformas oficiales (CurseForge).',
      'Guías de instalación y registro de cambios.'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'CurseForge API', 'GitHub Pages'],
    role: 'Creación de mods y desarrollo web',
    status: 'Publicado',
    projectUrl: 'https://agustinbeniteez.github.io/Wikimods/',
    image: 'assets/images/projects/wikimodATK.webp',
    thumbnail: 'assets/images/projects/thumbs/wikimodATK.webp'
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'eso',
    title: 'ESO',
    degreeType: 'Educación Secundaria Obligatoria',
    center: 'IES Huerta del Rosario',
    periodOrStatus: 'Graduado',
    image: 'assets/images/IESHuertaRosario.webp',
    centerUrl: 'https://www.ieshuertadelrosario.com',
    badge: 'EDUCACIÓN SECUNDARIA'
  },
  {
    id: 'smir',
    title: 'Grado medio · SMR',
    degreeType: 'Sistemas Microinformáticos y Redes',
    center: 'IES Pablo Ruiz Picasso',
    periodOrStatus: 'Sept. 2022 - Jul. 2024',
    image: 'assets/images/IESPRpicasso.webp',
    centerUrl: 'https://www.iespicasso.com',
    badge: 'CICLO FORMATIVO MEDIO'
  },
  {
    id: 'daw',
    title: 'Grado superior · DAW',
    degreeType: 'Desarrollo de Aplicaciones Web',
    center: 'IES Fernando Aguilar Quignón',
    periodOrStatus: 'Actualidad',
    image: 'assets/images/IESFernandoAguilarQuignon.webp',
    centerUrl: 'https://iesfernandoaguilar.es/',
    badge: 'CICLO FORMATIVO SUPERIOR'
  }
];


export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'soydani',
    role: 'Desarrollo web frontend',
    company: 'SoyDani.com',
    companyUrl: 'https://soydani.com',
    employmentType: 'Autónomo · Formación Profesional Dual',
    period: 'Febrero de 2025',
    duration: '1 mes',
    location: 'Toledo y alrededores, España',
    workplaceType: 'Remoto',
    description: 'Maqueté interfaces que se adaptan al móvil y al escritorio con HTML, Flexbox y Grid. Añadí interacciones con JavaScript y Bootstrap, corregí problemas de compatibilidad y gestioné los cambios con Git.',
    achievements: [
      'Maquetación de interfaces web responsive aplicando HTML5 semántico y CSS Flexbox/Grid.',
      'Implementación de componentes interactivos y dinámicos con JavaScript moderno y Bootstrap.',
      'Optimización de estilos, resolución de incidencias de compatibilidad y control de versiones con Git.'
    ],
    skills: ['HTML5', 'CSS Flexbox', 'Bootstrap', 'JavaScript', 'Git', 'Responsive Design']
  },
  {
    id: 'danielec',
    role: 'Administración y soporte técnico',
    company: 'DANIELEC Componentes',
    companyUrl: 'https://danielec.es',
    employmentType: 'Contrato de prácticas',
    period: 'Marzo a junio de 2024',
    duration: '4 meses',
    location: 'Chiclana de la Frontera, España',
    workplaceType: 'Presencial',
    description: 'Actualicé fichas de producto y revisé las existencias del catálogo web. También atendí consultas de usuarios, diagnostiqué averías y sustituí componentes de equipos informáticos.',
    achievements: [
      'Gestión integral, catalogación y actualización de productos en la plataforma web de la empresa.',
      'Diagnóstico, mantenimiento preventivo y reparación técnica de equipos informáticos y periféricos.',
      'Control y conciliación de inventario, soporte a usuarios y tramitación administrativa informatizada.'
    ],
    skills: ['Catálogo web', 'Inventario', 'Hardware', 'Soporte técnico']
  }
];

export const LANGUAGES_DATA: LanguageItem[] = [
  {
    name: 'Español',
    level: 'Nativo',
    details: 'Competencia bilingüe o nativa'
  },
  {
    name: 'Inglés',
    level: 'Competencia básica',
    details: 'Competencia básica'
  }
];
