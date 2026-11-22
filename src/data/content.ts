/**
 * Every word on the site lives here. The HTML for each section is rendered
 * from this file at build time (see src/render), so the page is fully
 * readable without JavaScript and search engines see real text.
 */

export interface Stage {
  id: string;
  index: number;
  label: string;
  dragon: string;
  epithet: string;
  element: string;
  classification: string;
  color: string;
  color2: string;
  /** One-line flavour shown in the HUD specimen card. */
  lore: string;
}

export const STAGES: Stage[] = [
  {
    id: 'origin',
    index: 0,
    label: 'Origin',
    dragon: 'IGNIS',
    epithet: 'The Obsidian Sovereign',
    element: 'Magma',
    classification: 'Celestial serpent',
    color: '#ff6a1a',
    color2: '#ffc56a',
    lore: 'Sleeps in molten stone. Wakes when a name is spoken.',
  },
  {
    id: 'hobbies',
    index: 1,
    label: 'Hobbies',
    dragon: 'PIXEL',
    epithet: 'The Prism Wyrm',
    element: 'Data',
    classification: 'Voxel wyrm',
    color: '#ff2bd6',
    color2: '#2bf0ff',
    lore: 'Built from thousands of cubes. Changes colour with every obsession.',
  },
  {
    id: 'skills',
    index: 2,
    label: 'Skills',
    dragon: 'VOLT',
    epithet: 'The Circuit Serpent',
    element: 'Lightning',
    classification: 'Segmented storm-drake',
    color: '#22e4ff',
    color2: '#8a6bff',
    lore: 'Every plate a processor. Every arc a lesson self-taught.',
  },
  {
    id: 'projects',
    index: 3,
    label: 'Projects',
    dragon: 'JADE',
    epithet: 'The Crystal Forgewyrm',
    element: 'Crystal',
    classification: 'Faceted drake',
    color: '#1bf28e',
    color2: '#c8ff6a',
    lore: 'Grows a new crystal for every thing that ships.',
  },
  {
    id: 'achievements',
    index: 4,
    label: 'Achievements',
    dragon: 'AURUM',
    epithet: 'The Hoard King',
    element: 'Gold',
    classification: 'Winged sovereign',
    color: '#ffc53d',
    color2: '#fff0b8',
    lore: 'Guards a hoard earned, not inherited.',
  },
  {
    id: 'dreams',
    index: 5,
    label: 'Dreams',
    dragon: 'ASTRA',
    epithet: 'The Star-Born',
    element: 'Starlight',
    classification: 'Constellation dragon',
    color: '#a76bff',
    color2: '#ff7ad9',
    lore: 'Made of stars that have not been reached yet.',
  },
  {
    id: 'contact',
    index: 6,
    label: 'Contact',
    dragon: 'CRIMSON',
    epithet: 'The Ember Herald',
    element: 'Fire',
    classification: 'Messenger wyvern',
    color: '#ff2a4d',
    color2: '#ff8a3d',
    lore: 'Carries one message at a time, straight to Kavya.',
  },
];

/** One spoken line of a film: it plays between two points of scene progress. */
export interface Line {
  at: number;
  to: number;
  text: string;
}

/** The film each dragon plays when the reader reaches it. */
export interface Chapter {
  title: string;
  /** When the title card is on screen. */
  card: [number, number];
  lines: Line[];
  /**
   * Where the film has nothing left to say: the page starts rising here, while
   * the dragon makes its last move, so there is never an empty stretch to scroll.
   */
  outro: number;
}

/**
 * The seven dragons tell the story one at a time. Every line here comes from
 * the facts on the rest of the site: edit them alongside the sections below.
 */
export const FILM: Chapter[] = [
  {
    title: 'The First Flame',
    card: [0, 0.1],
    lines: [
      { at: 0.1, to: 0.27, text: 'I am Ignis. I was burning long before the first line of code.' },
      { at: 0.27, to: 0.46, text: 'The one I guard is Kavya Gupta. An AI-powered developer and automation builder.' },
      { at: 0.46, to: 0.66, text: 'No fixed routine. No two days alike. A static life, Kavya says, is a boring life.' },
    ],
    outro: 0.8,
  },
  {
    title: 'Player One',
    card: [0.02, 0.15],
    lines: [
      { at: 0.15, to: 0.31, text: 'Player one: me. Pixel. Built from the thousands of games Kavya has played since childhood.' },
      { at: 0.31, to: 0.5, text: 'Gaming comes first. Then songs, always songs.' },
      { at: 0.58, to: 0.84, text: 'And when it gets quiet? A head full of ideas, always open.' },
    ],
    outro: 0.85,
  },
  {
    title: 'The Self-Taught Storm',
    card: [0.02, 0.13],
    lines: [
      { at: 0.13, to: 0.32, text: 'I am Volt. Every plate on me is a skill Kavya learned, with AI as the teacher.' },
      { at: 0.32, to: 0.54, text: 'No tuition. No classes. One root skill: Kavya learns fast.' },
      { at: 0.7, to: 0.92, text: 'AI first. Then code and n8n automation, the full stack, in a single year. Watch it spark.' },
    ],
    outro: 0.93,
  },
  {
    title: 'The Forge',
    card: [0.02, 0.17],
    lines: [
      { at: 0.17, to: 0.36, text: 'I am Jade. I grow a new crystal for every thing that ships.' },
      { at: 0.36, to: 0.52, text: 'A hundred-game arcade in the making. A birthday reminder that writes its own messages.' },
      { at: 0.52, to: 0.67, text: 'Live sites for real clients. Every single one built with AI.' },
      { at: 0.76, to: 0.92, text: 'Walk the forge. See what the fire made.' },
    ],
    outro: 0.93,
  },
  {
    title: 'The Hoard',
    card: [0.02, 0.2],
    lines: [
      { at: 0.2, to: 0.37, text: 'Behold the hoard. Every piece of it earned, never inherited.' },
      { at: 0.37, to: 0.54, text: 'Five live websites for real clients. Every project, built with AI.' },
      { at: 0.72, to: 0.92, text: 'The BGMI WOW contest, won twice. And every skill, self-taught.' },
    ],
    outro: 0.93,
  },
  {
    title: 'The Unreached Sky',
    card: [0.02, 0.15],
    lines: [
      { at: 0.16, to: 0.32, text: 'I am Astra, made of stars nobody has reached yet.' },
      { at: 0.34, to: 0.5, text: 'A happy life, always. Not only for Kavya. For family.' },
      { at: 0.52, to: 0.72, text: 'A business the whole world knows. Kavya is aiming for the very top.' },
      { at: 0.74, to: 0.92, text: 'And every small dream after that, one by one.' },
    ],
    outro: 0.93,
  },
  {
    title: 'The Message',
    card: [0.03, 0.17],
    lines: [
      { at: 0.57, to: 0.71, text: 'I am Crimson, last of the seven. I carry one message at a time, straight to Kavya.' },
      { at: 0.71, to: 0.86, text: 'Projects, ideas, collaborations: Kavya reads every message that I bring.' },
      { at: 0.86, to: 0.97, text: 'So say something. I will fly it there myself.' },
    ],
    outro: 0.975,
  },
];

export const HERO = {
  eyebrow: 'Specimen 01 · Ignis · The Obsidian Sovereign',
  kicker: 'Websites, apps, games & automations, built with AI',
};

export const MANIFESTO = {
  tag: 'Lifestyle // how I work',
  title: ['No fixed routine.', 'No two days alike.'],
  lead:
    'No two of my days look the same, and that is by design. Instead of following a fixed timetable, I plan each day around the work that matters most. That flexibility keeps me curious, creative and quick to adapt to whatever a project needs.',
  rules: [
    {
      code: 'R-01',
      title: 'Flexibility over routine',
      body:
        'Repeating the same schedule every day is not how I do my best work. Changing the rhythm keeps my thinking fresh and helps new ideas come through.',
    },
    {
      code: 'R-02',
      title: 'Freedom, with focus',
      body:
        'I decide how and when to work on each task, so it always gets my full attention and energy. Enjoying the process is how I keep the quality high.',
    },
    {
      code: 'R-03',
      title: 'Commitments come first',
      body:
        'Flexible never means unreliable. Classes, deadlines and client calls are fixed points, and everything else moves around them.',
    },
  ],
  verdict: 'A static life is a boring life.',
  verdictSub: 'Flexible days, fixed deadlines. That is how I work.',
};

export interface Hobby {
  id: string;
  /** Which of Pixel's hobby colours goes with it (see HOBBY_PALETTES). */
  palette: number;
  title: string;
  hook: string;
  body: string[];
  chips: string[];
  stat: { value: string; label: string };
}

export const HOBBIES_INTRO = {
  title: 'Hobbies',
  sub: 'Four things I love, ranked by how much.',
  note: 'Scroll to play through all four levels.',
};

export const HOBBIES: Hobby[] = [
  {
    id: 'gaming',
    palette: 0,
    title: 'Gaming',
    hook: 'My favourite, ever since I was a child.',
    body: [
      'Gaming is the hobby I enjoy most. I play BGMI regularly, along with a wide mix of PC and Xbox titles across almost every genre: thousands of different games so far.',
      'Playing that many games taught me what makes one feel good, from tight controls to clear goals and rewarding progress. I bring those lessons into the games I build myself.',
    ],
    chips: ['BGMI', 'PC', 'Xbox'],
    stat: { value: '1000s', label: 'different games played since childhood' },
  },
  {
    id: 'music',
    palette: 2,
    title: 'Music',
    hook: 'Headphones on. World off.',
    body: [
      'Music is playing almost every time I work. The right song helps me focus, stay in flow and keep going through long builds.',
      'The songs I love end up on repeat, and they become the soundtrack to nearly everything I make.',
    ],
    chips: ['Songs', 'Focus mode', 'On repeat'],
    stat: { value: '♪', label: 'the soundtrack to every build' },
  },
  {
    id: 'imagination',
    palette: 3,
    title: 'Thinking & imagining',
    hook: 'Where most of my ideas begin.',
    body: [
      'I spend a lot of time thinking and imagining, picturing new worlds, products and designs long before they exist.',
      'This is where my best ideas come from. The seven dragons and the whole story of this website started as a picture in my head, and AI helped me build them exactly as I imagined.',
    ],
    chips: ['Thinking', 'Imagining', 'Big ideas'],
    stat: { value: '1', label: 'head full of ideas, always open' },
  },
  {
    id: 'talking',
    palette: 4,
    title: 'Talking with people',
    hook: 'Quiet at first. Great once we get talking.',
    body: [
      'I am naturally quiet, so I tend to listen more than I talk. That habit helps me understand what people really need.',
      'I really enjoy a good conversation about ideas, technology, games or a project you have in mind. Start the conversation, and you will find me easy to talk to.',
    ],
    chips: ['Good listener', 'Ideas', 'Always up for a chat'],
    stat: { value: 'Say hi', label: 'it genuinely makes my day' },
  },
];

export interface SkillBranch {
  id: string;
  title: string;
  code: string;
  items: string[];
}

export const SKILLS = {
  title: 'Skills',
  sub: 'The arsenal: self-taught, and powered by AI.',
  core: {
    label: 'Root skill',
    title: 'I learn fast, on my own.',
    body: 'Learning independently is my strongest skill, and AI makes it faster. I use AI as a personal tutor to understand new topics, tools and languages, then put them to work straight away. Every branch below grew out of it.',
  },
  branches: [
    {
      id: 'ai',
      title: 'AI',
      code: 'BR-01',
      items: [
        'Claude Code',
        'AI coding agents',
        'Prompt engineering',
        'AI-assisted learning',
        'AI automation',
        'AI-powered apps',
        'AI video creation',
        'Image generation',
      ],
    },
    {
      id: 'mind',
      title: 'Problem solving',
      code: 'BR-02',
      items: ['Puzzle solving', 'Game mechanics'],
    },
    {
      id: 'n8n',
      title: 'n8n automation',
      code: 'BR-03',
      items: [
        'Custom multi-step workflows',
        'API integrations',
        'Data transformation',
        'Conditional logic',
        'Scheduled & webhook automations',
        'AI-powered workflows',
      ],
    },
    {
      id: 'dev',
      title: 'Development',
      code: 'BR-04',
      items: ['Website development', 'Web applications', 'App development', 'Game development'],
    },
  ] satisfies SkillBranch[],
  /** The tools I use most, grouped. */
  arsenal: [
    { group: 'AI & automation', items: ['Claude Code', 'n8n'] },
    { group: 'Front end', items: ['TypeScript', 'React', 'Vite'] },
    { group: '3D & motion', items: ['Three.js', 'GSAP'] },
    { group: 'Back end & hosting', items: ['Node.js', 'Firebase', 'Vercel'] },
  ],
};

/** How Kavya works: with AI, in everything. This site is the proof. */
export const AI_WAY = {
  tag: 'How I work',
  note: 'AI first',
  title: 'AI is part of everything I do.',
  body: [
    'I am an AI-powered developer and automation builder. Every project I have made, for clients and for myself, was built 100% with AI. I decide what to build and plan how it should look, feel and work. Then I direct AI coding agents such as Claude Code through every step, reviewing, testing and refining their work until the result is exactly right.',
    'AI is also how I learn. I use it as a personal tutor for my studies and for every new skill: it explains difficult concepts, breaks down unfamiliar code, answers my questions and helps me practise. That is how I went from my first line of code to full-stack projects in a single year.',
    'Beyond work and study, AI is part of my daily life, for research, planning, writing and turning ideas into something real. Using it well, and knowing when to question its answers, is a skill I practise every day.',
  ],
  proofTitle: 'The proof: this website.',
  proof: 'I created the concept: the seven dragons, the story and the visual direction. Then I directed Claude Code to build it. Claude Code wrote every line, including the 3D dragons, the shaders, the films and the music, while I reviewed each result and steered it until it matched my vision.',
  stats: [
    { value: '100%', label: 'of my projects built with AI' },
    { value: '~20,000', label: 'lines of code on this site, written by AI' },
    { value: 'Daily', label: 'AI for learning, study and research' },
  ],
};

export interface Project {
  id: string;
  name: string;
  kind: string;
  year?: string;
  summary: string;
  tags: string[];
  url?: string;
  glyph: string;
  hue: number;
  note?: string;
  /** Screenshot of the live site, served from public/projects. */
  shot?: string;
  /** Takes the whole row. */
  wide?: boolean;
}

export const PROJECTS_INTRO = {
  title: 'Projects',
  sub: 'Things I’ve built for myself and for clients, every one of them with AI.',
};

export const PERSONAL_PROJECTS: Project[] = [
  {
    id: 'this-site',
    name: 'This website',
    kind: 'Built with Claude Code · 3D portfolio',
    summary:
      'The site you are on: seven real-time 3D dragons, custom shaders, cinematic scroll scenes and generated music, all rendered live in your browser. I created the concept, wrote the story and directed every scene; Claude Code wrote all of the code.',
    tags: ['Claude Code', 'Three.js', 'GLSL', 'TypeScript', 'GSAP', 'Web Audio'],
    glyph: 'AI',
    hue: 268,
    wide: true,
  },
  {
    id: 'neon-arcade',
    name: 'Neon Arcade',
    kind: 'Game platform · PWA',
    summary:
      'A free browser arcade that installs like an app and keeps working offline. It already has 26 games, from Neon Flap and Penta to Chess, Carrom and Ludo, with search and sorting by recently played, most played and liked. New games are added one at a time, on the way to 100.',
    tags: ['React', 'TypeScript', 'Vite', 'PWA', 'Firebase', 'Built with AI'],
    url: 'https://neon-arcade-coral.vercel.app/',
    shot: '/projects/neon-arcade.webp',
    glyph: 'NA',
    hue: 300,
  },
  {
    id: 'myreminder',
    name: 'MyReminder',
    kind: 'AI web app · PWA',
    summary:
      'An AI-powered birthday reminder app. It writes personalised messages that match the relationship, whether family, friends, colleagues or a partner, lets you add reminders simply by chatting, and sends push notifications at the right time. Messages can be shared in one tap by WhatsApp, email or SMS, and the app installs on any device.',
    tags: ['React', 'Firebase', 'Push notifications', 'Node.js', 'AI', 'Built with AI'],
    url: 'https://myreminder.xyz/',
    shot: '/projects/myreminder.webp',
    glyph: 'MR',
    hue: 18,
  },
];

export const PROFESSIONAL_PROJECTS: Project[] = [
  {
    id: 'guptaumesh',
    name: 'guptaumesh.in',
    kind: 'Client · Developer portfolio',
    summary:
      'A portfolio for Umesh Gupta, a senior front-end developer, with an interactive particle portrait, a skills overview, career history and a project showcase.',
    tags: ['Vite', 'Built with AI', 'Client work'],
    url: 'https://www.guptaumesh.in/',
    shot: '/projects/guptaumesh.webp',
    glyph: 'UG',
    hue: 30,
  },
  {
    id: 'growthstrats',
    name: 'GrowthStrats Build',
    kind: 'Client · AI web studio',
    summary:
      'Marketing site for GrowthStrats Build, an AI-powered web studio that creates landing pages, online stores and SaaS apps for small and mid-sized businesses in the US, UK and Australia.',
    tags: ['React', 'Vite', 'Built with AI', 'Client work'],
    url: 'https://ai.growthstrats.com/',
    shot: '/projects/growthstrats.webp',
    glyph: 'GS',
    hue: 160,
  },
  {
    id: 'lanecraft',
    name: 'Lanecraft Lab',
    kind: 'Client · PR & communications',
    summary:
      'Website for Lanecraft Lab, a strategic communications and PR firm, presenting its services, client results, press coverage and leadership team.',
    tags: ['WordPress', 'Built with AI', 'Client work'],
    url: 'https://lanecraftlab.com/',
    shot: '/projects/lanecraft.webp',
    glyph: 'LL',
    hue: 210,
  },
  {
    id: 'telesleep',
    name: 'TeleSleep Clinic',
    kind: 'Client · Healthcare',
    summary:
      'Website for TeleSleep Clinic, a telehealth sleep-medicine practice, covering its services, home sleep studies, self-assessment sleep quizzes and consultation requests.',
    tags: ['WordPress', 'Built with AI', 'Client work'],
    url: 'https://telesleepclinic.com/',
    shot: '/projects/telesleep.webp',
    glyph: 'TS',
    hue: 250,
  },
  {
    id: 'sws',
    name: 'SWS Global',
    kind: 'Client · Recruitment',
    summary:
      'Website for SWS Global, an offshore recruitment partner, presenting its services, success stories and open vacancies, with free consultation booking.',
    tags: ['Next.js', 'React', 'Built with AI', 'Client work'],
    url: 'https://www.swsglobalgroup.com/',
    shot: '/projects/sws.webp',
    glyph: 'SW',
    hue: 350,
  },
];

/** Private projects: built and in use, but not publicly released. */
export const VAULT = [
  {
    name: 'CODE-X',
    body:
      'A private, password-protected code library for my college coding group. It has the Monaco editor (the editor behind VS Code) built in, live sync between members, an admin console for managing access and one-click ZIP backups.',
  },
  {
    name: 'Message Refiner AI',
    body: 'A Chrome extension that uses AI to rewrite the message you are typing into a clearer, more polished version, so you always say exactly what you mean.',
  },
  {
    name: 'Ultra Hard IQ Test',
    body: 'A browser-based IQ test designed to be genuinely difficult, built to challenge even strong problem-solvers.',
  },
  {
    name: 'Premium HTML templates',
    body: 'A collection of ready-to-use HTML templates: game templates, coming-soon pages and an animated 404 page, each responsive and easy to customise.',
  },
  {
    name: 'WordPress themes',
    body: 'Custom WordPress themes written in PHP, each designed and built for a specific website.',
  },
  {
    name: 'Client demo websites',
    body: 'Concept websites for prospective clients across different industries, showing what their new site could look like before a project begins.',
  },
];

export const WORK_SUMMARY = {
  freelance: 'Freelance work for real clients.',
  personal: 'Personal projects, games included.',
};

export interface Achievement {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  display: string;
  title: string;
  body: string;
}

export const ACHIEVEMENTS_INTRO = {
  title: 'Achievements',
  sub: 'The hoard: every piece of it earned.',
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'clients',
    value: 5,
    display: '5',
    title: 'Live client websites',
    body: 'Five websites built and delivered for real businesses, from a PR firm and a sleep clinic to a recruitment agency, all live today.',
  },
  {
    id: 'ai',
    value: 100,
    suffix: '%',
    display: '100%',
    title: 'Built with AI',
    body: 'Every project I have made, for clients and for myself, was built entirely with AI, directed and reviewed by me.',
  },
  {
    id: 'bgmi',
    value: 2,
    suffix: '×',
    display: '2×',
    title: 'BGMI WOW contest winner',
    body: 'Won the BGMI WOW contest twice, turning a lifelong love of games into real results.',
  },
  {
    id: 'year',
    value: 1,
    suffix: ' yr',
    display: '1 yr',
    title: 'To learn the full stack',
    body: 'Front-end, back-end, n8n automation and more, learned within a single year with no classes or coaching. AI was my tutor, and real projects were my practice.',
  },
];

export const DREAMS_INTRO = {
  title: 'Dreams',
  sub: 'Where all of this is going.',
};

export const DREAMS = [
  {
    id: 'family',
    label: 'Dream I',
    title: 'A happy life, always.',
    body: 'Not only for myself, but for my family. Everything I build is a step towards a comfortable, secure future for them.',
  },
  {
    id: 'richest',
    label: 'Dream II',
    title: 'Build something the whole world uses.',
    body: 'My biggest ambition is to build products and a business that compete at the highest level, anywhere in the world, and to become one of the most successful entrepreneurs of my generation.',
  },
  {
    id: 'small',
    label: 'Dream III',
    title: 'Complete every small dream, one by one.',
    body: 'Alongside the big goals there are many smaller ones, and I am working through every single one of them.',
  },
];

export const CONTACT = {
  title: 'Contact',
  sub: 'Let’s build something.',
  lead: 'Have a website, app, game or automation in mind? Tell me what you want to build. I take on freelance projects and collaborations, and I am happy to talk through your idea, even if it is still rough.',
  email: 'kavya.ugupta@gmail.com',
  /**
   * The form is delivered by Web3Forms to the inbox the access key was made
   * for. The key is public by design (it can only send to that inbox).
   */
  form: {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '561107ce-97b3-4fb8-8677-8ad8d67fc8f2',
    subject: 'New message from your portfolio',
    fromName: 'Kavya Gupta portfolio',
  },
  /**
   * The "Download resume" button. Hidden until public/resume.pdf is the real
   * resume (today it is a placeholder): then set `ready` to true.
   */
  resume: { ready: false, href: '/resume.pdf', file: 'Kavya-Gupta-Resume.pdf', label: 'Download resume' },
  socials: [
    { id: 'instagram', label: 'Instagram', handle: '@_kavy_gupta_', url: 'https://www.instagram.com/_kavy_gupta_/' },
    { id: 'github', label: 'GitHub', handle: 'kavya-gupta-3', url: 'https://github.com/kavya-gupta-3' },
    { id: 'linkedin', label: 'LinkedIn', handle: 'Kavya Gupta', url: 'https://www.linkedin.com/in/kavya-gupta-10a355401' },
  ],
};
