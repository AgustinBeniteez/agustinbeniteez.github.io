import type { EducationItem, ExperienceItem, Project } from '../models/project.model';

type ProjectCopy = Pick<Project, 'subtitle' | 'tagline' | 'description' | 'loreOrDetails' | 'features' | 'role' | 'status'>
  & Partial<Pick<Project, 'year' | 'technologies'>>;

export const PROJECTS_EN: Record<string, ProjectCopy> = {
  'arch-origins-of-a-king': {
    subtitle: '3D action roguelite',
    year: '2024 – Present',
    tagline: 'An isometric survival roguelite set in the world of Arturo and Morgana.',
    description: 'I’m building a 3D action roguelite with Java and libGDX. Pick a character, combine weapons and amulets, and fight waves of enemies on your own or with friends.',
    loreOrDetails: 'Arturo fights up close with swords and anti-magic. Morgana traps enemies from a distance and casts orbs with her grimoire. Each character has a talent tree that lets you try different play styles.',
    features: [
      'Isometric combat against hordes, elite enemies and bosses.',
      'Two distinct fighting styles, from Arturo’s greatsword strikes to Morgana’s arcane beams.',
      'Peer-to-peer co-op with Steamworks lobbies, real-time synchronization and voice chat.',
      'A talent tree with unlockable perks, magic weapons and collectible amulets.',
      'ARCH Studio, my tool for building and validating ARCHMAP levels, particles and weapons.',
      'Windows, Linux and Steam Deck support, Steam Input controls and localization in Spanish, English and Japanese.'
    ],
    technologies: ['Java 17 (Gradle Toolchain)', 'libGDX (3D) & LWJGL3', 'OpenGL & VFX shaders', 'Steamworks API (P2P & Lobbies)', 'ARCHMAP binary format', 'ARCH Studio (Map & VFX Editor)', 'JSON Game Data Architecture', 'Launch4j & JPackage'],
    role: 'Creator and solo developer',
    status: 'In development'
  },
  'anime-lover': {
    subtitle: 'Personal anime and manga library',
    tagline: 'Track your anime and manga lists and discover what to watch next.',
    description: 'I built AnimeLover to keep the anime and manga I follow in one place. Each entry shows the cover, a synopsis and my progress.',
    loreOrDetails: 'The app fetches the catalog from an API. I organized lists by status so it’s easy to see what’s next and what you’ve finished.',
    features: [
      'Separate lists for favorites, completed titles and titles to explore.',
      'High-resolution cover art and detailed information for each title.',
      'Instant search and filters by category and season.',
      'Layouts for mobile and desktop.'
    ],
    role: 'Full-stack development',
    status: 'Live on Vercel'
  },
  'custom-browser-main-page': {
    subtitle: 'Chrome and Firefox extension',
    tagline: 'Personalize new tabs with your notes, local weather and shortcuts.',
    description: 'This extension turns each new tab into a personal dashboard. Move notes around, pick a background and keep search, weather and favorite links within reach.',
    loreOrDetails: 'I used Manifest V3 and WebExtensions to integrate the dashboard into the browser. The Storage API saves your preferences and restores them in new tabs.',
    features: [
      'Draggable widgets for notes, search, shortcuts and weather.',
      'Custom backgrounds and automatic light and dark themes.',
      'Persistent settings synced through browser storage.',
      'Support for Chromium, Firefox, Brave and Edge.'
    ],
    role: 'Extension design and development',
    status: 'Released as open source'
  },
  'arch-origins-web': {
    subtitle: 'Official website, wiki and API documentation',
    tagline: 'Explore the characters, weapons and API of my indie game.',
    description: 'I designed the official Arch website so players can look up abilities, compare weapons and amulets, and learn the mechanics before playing.',
    loreOrDetails: 'The site brings together a wiki in three languages and the API documentation. I matched the interface to the game’s pixel art and used Web Audio for ambient music.',
    features: [
      'Interactive wiki with lore, characters, weapons and amulets.',
      'API documentation and game resources.',
      'Spanish, English and Japanese translations.',
      'Ambient audio and layouts for mobile and desktop.'
    ],
    role: 'Interface design and frontend development',
    status: 'Live on Vercel'
  },
  'enma-manualidades': {
    subtitle: 'Online shop for handmade crafts',
    tagline: 'A craft shop with a cart and a dashboard for orders and inventory.',
    description: 'I built an online shop for handmade items. Customers can filter the catalog and put together an order. The shop manages products and stock from an admin dashboard.',
    loreOrDetails: 'I separated the shopping experience from store management. Staff can upload photos, update stock and pause listings without deleting them.',
    features: [
      'Filters for material, price and category.',
      'Protected dashboard for adding, editing and pausing listings.',
      'Shopping cart with automatic shipping estimates.',
      'Responsive layout for touchscreens.'
    ],
    role: 'Full-stack development',
    status: 'Live'
  },
  valorantdle: {
    subtitle: 'Daily guessing game',
    tagline: 'Guess Valorant agents and weapons from visual clues and sounds.',
    description: 'I created five daily challenges about Valorant agents, abilities and weapons. Some use images, while others ask you to identify a gunshot by ear.',
    loreOrDetails: 'Each guess updates the clues on screen. The browser saves your streak so you can pick up where you left off without an account.',
    features: [
      'Five modes including classic, abilities, silhouettes, skin sounds and hangman.',
      'Color-coded feedback after each guess.',
      'Daily stats and streaks without registration.',
      'Optimized images and audio for daily challenges.'
    ],
    role: 'Full-stack development and interface design',
    status: 'Live'
  },
  'melody-player': {
    subtitle: 'Music player with visual themes',
    tagline: 'Play music in your browser and choose a theme to match each album.',
    description: 'I designed a browser music player with cover art, a queue and color themes. You can use the mouse or control playback with keyboard shortcuts.',
    loreOrDetails: 'I took inspiration from the controls on a stereo. I used Web Audio for smooth volume changes and kept the progress bar in sync with the track.',
    features: [
      'Continuous playback, repeat, shuffle and a track queue.',
      'Visual themes inspired by album art.',
      'A draggable progress bar for seeking through tracks.',
      'Keyboard shortcuts to pause, skip and adjust the volume.'
    ],
    role: 'Interface design and frontend development',
    status: 'Demo available'
  },
  'wiki-mods-atk': {
    subtitle: 'Mod guides for Minecraft and The Sims 4',
    tagline: 'Find recipes, supported versions and downloads for my mods.',
    description: 'I collected the mods I made for Minecraft and The Sims 4 in a wiki. Each guide covers installation, version compatibility and downloads.',
    loreOrDetails: 'I organized the guides by game and version so players can look up a recipe or check what changed before installing an update.',
    features: [
      'Instant recipe and block search with version filters.',
      'Interactive gallery with 2D and 3D texture previews.',
      'Direct links to repositories and platforms such as CurseForge.',
      'Installation guides and changelogs.'
    ],
    role: 'Mod creation and web development',
    status: 'Live'
  }
};

export const EDUCATION_EN: Record<string, Pick<EducationItem, 'title' | 'degreeType' | 'periodOrStatus'>> = {
  eso: { title: 'ESO', degreeType: 'Compulsory Secondary Education', periodOrStatus: 'Graduated' },
  smir: { title: 'Intermediate vocational training · SMR', degreeType: 'Computer Systems and Networks', periodOrStatus: 'Sep 2022 – Jul 2024' },
  daw: { title: 'Higher vocational training · DAW', degreeType: 'Web Application Development', periodOrStatus: 'In progress' }
};

type ExperienceCopy = Pick<ExperienceItem, 'role' | 'period' | 'description' | 'skills'> & { workplaceType: string };

export const EXPERIENCE_EN: Record<string, ExperienceCopy> = {
  soydani: {
    role: 'Frontend web development',
    period: 'February 2025',
    workplaceType: 'Remote',
    description: 'I built responsive interfaces with HTML, Flexbox and Grid. I added interactions with JavaScript and Bootstrap, fixed browser compatibility issues and managed changes with Git.',
    skills: ['HTML5', 'CSS Flexbox', 'Bootstrap', 'JavaScript', 'Git', 'Responsive Design']
  },
  danielec: {
    role: 'Administration and technical support',
    period: 'March – June 2024',
    workplaceType: 'On site',
    description: 'I updated product listings and checked stock in the online catalog. I also answered support requests, diagnosed computer faults and replaced hardware.',
    skills: ['Web catalog', 'Inventory', 'Hardware', 'Technical support']
  }
};
