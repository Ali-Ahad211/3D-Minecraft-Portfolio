import { Project, SkillItem, ProcessStep, JournalArticle } from '../types';

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'porate-chai',
    title: 'Porate Chai',
    category: 'SaaS',
    description: 'An AI-driven study ecosystem with collaborative whiteboards, smart revision scheduling, and real-time student mastery dashboards.',
    longDescription: 'Porate Chai transforms remote study groups into active virtual classrooms. Built with modern React, WebSockets, and rich voxel analytics, students can track progress, share notes in markdown, and tackle exam preparation with structured milestones.',
    image: '/src/assets/images/project_porate_chai_1798190933726.jpg',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    liveUrl: 'https://poratechai.example.com',
    githubUrl: 'https://github.com/rashed/porate-chai',
    stats: [
      { label: 'Active Learners', value: '14,500+' },
      { label: 'Latency', value: '42ms' },
      { label: 'Uptime', value: '99.98%' }
    ],
    featured: true
  },
  {
    id: 'owatonna-bakery',
    title: 'Owatonna Bakery',
    category: 'Web Design',
    description: 'Sensory artisan bakery storefront featuring real-time daily bake schedules, custom sourdough subscriptions, and tactile ordering.',
    longDescription: 'A custom digital brand presence crafted for a century-old heritage bakery. Features sensory typography, smooth micro-interactions, batch availability countdowns, and curbside fulfillment orchestration.',
    image: '/src/assets/images/project_owatonna_bakery_1798190934447.jpg',
    tags: ['Vite', 'React', 'Three.js', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://owatonnabakery.example.com',
    githubUrl: 'https://github.com/rashed/owatonna-bakery',
    stats: [
      { label: 'Conversion Lift', value: '+38%' },
      { label: 'Page Load', value: '0.4s' },
      { label: 'Customer Rating', value: '4.9/5' }
    ],
    featured: true
  },
  {
    id: 'daily-diary',
    title: 'Daily Diary',
    category: 'Dashboard',
    description: 'Minimalist journaling sanctuary with local encryption, cognitive habit tracking, mood heatmaps, and zero cognitive friction.',
    longDescription: 'Designed for deep introspective writing. Daily Diary pairs distraction-free typography with local-first encrypted storage, custom markdown blocks, and ambient soundtrack player.',
    image: '/src/assets/images/project_daily_diary_1798190933645.jpg',
    tags: ['TypeScript', 'React', 'IndexedDB', 'Tailwind', 'Canvas'],
    liveUrl: 'https://dailydiary.example.com',
    githubUrl: 'https://github.com/rashed/daily-diary',
    stats: [
      { label: 'Daily Entries', value: '180K+' },
      { label: 'Offline First', value: '100%' },
      { label: 'Lighthouse Score', value: '100' }
    ],
    featured: true
  }
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'react',
    name: 'React / Next.js',
    category: 'core',
    icon: 'Atom',
    experience: '5+ years',
    proficiency: 95,
    description: 'Modern component architecture, server components, hooks, suspense, and rendering optimization.',
    voxelColor: '#61DAFB'
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'core',
    icon: 'Code2',
    experience: '4+ years',
    proficiency: 92,
    description: 'Strict type safety, generic utility patterns, domain-driven interfaces, and clean abstractions.',
    voxelColor: '#3178C6'
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'design',
    icon: 'Palette',
    experience: '4+ years',
    proficiency: 96,
    description: 'Fluid responsive design systems, custom design tokens, dark mode choreography, and CSS architecture.',
    voxelColor: '#38BDF8'
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'design',
    icon: 'Figma',
    experience: '3+ years',
    proficiency: 88,
    description: 'Interactive wireframing, high-fidelity prototypes, voxel & vector asset craft, and component libraries.',
    voxelColor: '#F24E1E'
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    icon: 'Server',
    experience: '4+ years',
    proficiency: 89,
    description: 'Express microservices, REST & GraphQL APIs, WebSockets, rate limiting, and database orchestration.',
    voxelColor: '#68A063'
  },
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    icon: 'Terminal',
    experience: '3+ years',
    proficiency: 84,
    description: 'FastAPI microservices, automated scraping, data manipulation, and lightweight ML integrations.',
    voxelColor: '#4584B6'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    subtitle: 'Exploring & Gathering Resources',
    description: 'Deep diving into problem spaces, understanding user expectations, and excavating essential project requirements before placing the first block.',
    minecraftAnalogy: 'Scouting the terrain and mining rare ores before building a fortress.',
    tags: ['Research', 'User Interviews', 'Scope Architecture', 'Tech Stack Selection']
  },
  {
    number: '02',
    title: 'Design',
    subtitle: 'Voxel Blueprinting & Crafting',
    description: 'Translating concepts into tactile, high-fidelity design systems with balanced proportions, intentional typography, and micro-interactions.',
    minecraftAnalogy: 'Laying down oak scaffolding, planning sightlines, and picking block palettes.',
    tags: ['Figma Prototyping', 'Design Systems', '3D Spatial Planning', 'Motion Physics']
  },
  {
    number: '03',
    title: 'Develop',
    subtitle: 'Engineering & World Construction',
    description: 'Writing maintainable, type-safe TypeScript, optimizing 60fps WebGL rendering loops, and shipping production-ready web experiences.',
    minecraftAnalogy: 'Forging netherite tools, laying redstone wiring, and lighting the lanterns.',
    tags: ['React & Next.js', 'Three.js / WebGL', 'Performance Tuning', 'Zero-Bug Deployment']
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'designing-delight-3d',
    title: 'Designing Delight: Why 3D Interactive Web Experiences Matter',
    date: 'Dec 18, 2026',
    readTime: '5 min read',
    category: 'Creative Tech',
    summary: 'How subtle spatial depth, procedural voxel physics, and tactile feedback transform ordinary browsing into memorable, memorable journeys.',
    image: '/src/assets/images/video_minecraft_journey_1798190933468.jpg',
    slug: 'designing-delight-3d'
  },
  {
    id: 'optimizing-threejs-web-vitals',
    title: 'Optimizing Three.js & Voxel Geometry for Flawless Web Vitals',
    date: 'Nov 29, 2026',
    readTime: '7 min read',
    category: 'Performance',
    summary: 'A deep dive into InstancedMesh, procedural canvas textures, and GPU fence synchronization to achieve 60fps on mobile devices.',
    image: '/src/assets/images/project_porate_chai_1798190933726.jpg',
    slug: 'optimizing-threejs-web-vitals'
  },
  {
    id: 'tactile-micro-interactions',
    title: 'The Art of Tactile Feedback: From Minecraft Blocks to Modern UI',
    date: 'Oct 14, 2026',
    readTime: '4 min read',
    category: 'UI/UX Design',
    summary: 'Translating the satisfying chunk and bounce of sandbox gaming into digital buttons, navigation tabs, and feedback systems.',
    image: '/src/assets/images/project_daily_diary_1798190933645.jpg',
    slug: 'tactile-micro-interactions'
  }
];

export const ABOUT_DETAILS = {
  label: 'ABOUT ME',
  heading: 'Building with Purpose.',
  lead: "I'm Rashed — a passionate web developer focused on design, performance, and meaningful digital experiences.",
  extendedBio: "I approach software engineering like crafting an enduring Minecraft sanctuary. Every component is placed with intent, from the foundational database architecture to the pixel-level responsive polish. Over the past 6+ years, I've designed and engineered SaaS platforms, interactive e-commerce flagships, and spatial 3D web apps that have delighted millions of users worldwide.",
  location: 'Living & Crafting Worldwide',
  availability: 'Available for Select Projects & Collaborations',
  quote: '"Good software, like a well-built voxel world, invites exploration and rewards curiosity."',
  stats: [
    { label: 'Years Experience', value: '6+' },
    { label: 'Completed Projects', value: '45+' },
    { label: 'Client Satisfaction', value: '99%' },
    { label: 'Lines of Clean Code', value: '250K+' }
  ]
};

export const SOCIAL_LINKS = [
  { name: 'GitHub', url: 'https://github.com', icon: 'Github' },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin' },
  { name: 'Email', url: 'mailto:contact@rashed.dev', icon: 'Mail' },
  { name: 'Twitter / X', url: 'https://twitter.com', icon: 'Twitter' }
];
