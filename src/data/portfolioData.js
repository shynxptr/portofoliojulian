// ============================================================================
// PORTFOLIO DATA — ZOELIAN ANDESTIA PUTRA (JULIAN)
// Edit any text, links, or project entries here.
// ============================================================================

export const portfolioData = {
  meta: {
    monogram: 'JL-04',
    edition: 'ARCHIVE // 2026',
    jpStamp: 'ジュリアン・アーカイブ',
    jpSub: 'デザイン・開発',
    coordinates: '6.9175°S 107.6191°E',
    location: 'BANDUNG, ID',
    status: 'GRAPHIC DESIGNER · ADMIN STAFF · ASPIRING FULL-STACK DEV',
    statusShort: 'STATUS: ONLINE',
    serial: '2024 ∞ 2026',
    githubUsername: 'shynxptr',
  },

  identity: {
    firstName: 'JULIAN',
    lastName: 'PUTRA',
    fullName: 'Zoelian Andestia Putra',
    nickname: 'Julian',
    role: 'GRAPHIC DESIGNER // SCHOOL ADMIN STAFF // NEWCOMER FULL-STACK & BOT DEV',
    taglinePrimary: 'ZOELIAN ANDESTIA PUTRA:',
    taglineSecondary: 'VISUAL CRAFT & CODE',
    taglineItalic: 'design, systems & bots',
    summary:
      'Bandung-based Graphic Designer and School Administration Staff with deep mastery of Photoshop, Illustrator, and PC systems. Over the past year, I have expanded into frontend & backend coding—building custom Discord bots on GitHub and managing the murphy-home Discord community.',
    quote:
      '“Precision in administration, boldness in graphic design, and curiosity in every line of code.”',
    cvUrl: '#contact', // Replace with '/cv.pdf' once you drop your CV PDF into /public
  },

  specs: [
    { label: 'FULL NAME', value: 'Zoelian Andestia Putra (Julian)' },
    { label: 'CURRENT ROLE', value: 'School Administration Staff (Tata Usaha)' },
    { label: 'PRIMARY CRAFT', value: 'Graphic Design — Photoshop & Illustrator' },
    { label: 'DEV INTEREST', value: 'Frontend, Backend & Discord Bot Development' },
    { label: 'BASE', value: 'Bandung, West Java, Indonesia' },
    { label: 'EDUCATION', value: 'High School Graduate (Class of 2024)' },
  ],

  skills: [
    {
      category: 'GRAPHIC DESIGN (CORE MASTERY)',
      code: 'SYS-01',
      items: [
        { name: 'Adobe Photoshop (Manipulation, Retouch & Poster)', level: 96 },
        { name: 'Adobe Illustrator (Vector, Identity & Typography)', level: 94 },
        { name: 'Experimental & Editorial Layout Design', level: 91 },
        { name: 'Community Branding & Visual Assets', level: 90 },
      ],
    },
    {
      category: 'ADMINISTRATION & PC SYSTEMS',
      code: 'SYS-02',
      items: [
        { name: 'School Administration & Archival Management', level: 94 },
        { name: 'Office Documentation & Data Reporting', level: 92 },
        { name: 'Intermediate–Advanced PC Hardware & Troubleshooting', level: 88 },
        { name: 'OS Optimization & Workstation Maintenance', level: 86 },
      ],
    },
    {
      category: 'CODING & BOT DEV (~1 YR LEARNING)',
      code: 'SYS-03',
      items: [
        { name: 'Discord Bot Development & Automation', level: 78 },
        { name: 'Frontend Fundamentals (HTML, CSS, JS, React)', level: 70 },
        { name: 'Backend Basics & JSON / REST APIs', level: 68 },
        { name: 'Git, GitHub & Community Server Ops', level: 76 },
      ],
    },
  ],

  tools: [
    'ADOBE PHOTOSHOP',
    'ADOBE ILLUSTRATOR',
    'FIGMA',
    'DISCORD.JS',
    'JAVASCRIPT',
    'NODE.JS',
    'REACT',
    'TAILWIND CSS',
    'GITHUB',
    'VS CODE',
    'PC HARDWARE',
    'MS OFFICE',
  ],

  discord: {
    // 1. Join https://discord.gg/lanyard once so Lanyard can track your live status
    // 2. Paste your 18-19 digit Discord User ID below (enable Developer Mode -> Copy User ID)
    userId: '856414742942973962',
    username: 'shynxptr',
    serverId: '1536009463582949396',
    inviteUrl: 'https://discord.gg/murphy-home',
    inviteLabel: 'discord.gg/murphy-home',
    widgetJsonUrl: 'https://discord.com/api/guilds/1536009463582949396/widget.json',
    widgetIframeUrl: 'https://discord.com/widget?id=1536009463582949396&theme=dark',
    role: 'Server Manager & Bot Developer',
    description:
      'Active Discord community hub where I manage server architecture, visual branding, moderation flows, and custom-built automation bots.',
  },

  projects: [
    {
      id: 'PRJ-01',
      index: '01',
      title: 'DISCORD BOT SUITE',
      subtitle: 'Custom Automation, Moderation & Utility Bots',
      category: 'DISCORD BOT',
      year: '2025 — 2026',
      role: 'Developer (Newcomer Coder)',
      jpTag: 'ボット開発',
      artwork: 'orbital',
      metrics: 'Open-source on @shynxptr',
      summary:
        'A growing collection of custom Discord bots built during my first year of coding—handling server utilities, interactive commands, and community automation.',
      challenge:
        'Standard public bots often lock essential customization behind paywalls or fail to match a community’s exact workflow and aesthetic.',
      solution:
        'Learned JavaScript, Node.js, and Discord APIs from scratch to build tailored bots with clean embed layouts, modular command handlers, and reliable uptime.',
      impact:
        'Actively deployed to support community workflows while serving as my hands-on foundation in backend logic, APIs, and GitHub version control.',
      stack: ['JavaScript', 'Node.js', 'Discord API', 'JSON', 'GitHub'],
      liveUrl: 'https://discord.gg/murphy-home',
      repoUrl: 'https://github.com/shynxptr',
    },
    {
      id: 'PRJ-02',
      index: '02',
      title: 'MURPHY-HOME HQ',
      subtitle: 'Discord Community Architecture & Visual Identity',
      category: 'COMMUNITY',
      year: '2025 — 2026',
      role: 'Server Manager & Visual Designer',
      jpTag: 'コミュニティ運営',
      artwork: 'vectorstar',
      metrics: 'Live Server ID: 1536009463582949396',
      summary:
        'End-to-end management of the murphy-home Discord server—combining structured channel hierarchy, permission systems, custom graphics, and live bot tooling.',
      challenge:
        'Keeping a community server organized, visually cohesive, and welcoming requires balancing clear channel structure with engaging custom assets.',
      solution:
        'Designed cohesive server banners, role icons, and announcement graphics in Photoshop & Illustrator while maintaining automated onboarding and moderation.',
      impact:
        'Created a lively, well-structured hangout space with integrated live telemetry and custom bot utilities.',
      stack: ['Discord Ops', 'Photoshop', 'Illustrator', 'Bot Integration'],
      liveUrl: 'https://discord.gg/murphy-home',
      repoUrl: 'https://github.com/shynxptr',
    },
    {
      id: 'PRJ-03',
      index: '03',
      title: 'GRAPHIC DESIGN ARCHIVE',
      subtitle: 'Posters, Vector Graphics & Digital Visuals',
      category: 'GRAPHIC DESIGN',
      year: '2024 — 2026',
      role: 'Graphic Designer',
      jpTag: 'グラフィックデザイン',
      artwork: 'topographic',
      metrics: 'Photoshop & Illustrator Mastery',
      summary:
        'Selected visual design works spanning experimental typography posters, vector illustrations, social media kits, and digital event collateral.',
      challenge:
        'Translating complex ideas into high-impact visuals that stand out across both print-style layouts and fast-scrolling digital feeds.',
      solution:
        'Combined precise vector craftsmanship in Adobe Illustrator with layered photo-manipulation, halftone textures, and compositing in Adobe Photoshop.',
      impact:
        'Built a strong visual foundation that now directly informs my approach to frontend UI layout and experimental web design.',
      stack: ['Adobe Photoshop', 'Adobe Illustrator', 'Typography', 'Visual Identity'],
      liveUrl: '#contact',
      repoUrl: 'https://github.com/shynxptr',
    },
    {
      id: 'PRJ-04',
      index: '04',
      title: 'SCHOOL ADMIN & PC OPS',
      subtitle: 'Administrative Systems & Workstation Support',
      category: 'SYSTEMS',
      year: '2024 — PRESENT',
      role: 'School Administration Staff (Tata Usaha)',
      jpTag: '事務・システム管理',
      artwork: 'blueprint',
      metrics: 'Daily Institutional Operations',
      summary:
        'Managing daily school administrative documentation, digital records, correspondence, and hands-on PC hardware/software troubleshooting.',
      challenge:
        'School administrative offices rely on accurate record-keeping, rapid document turnaround, and dependable office workstations with minimal downtime.',
      solution:
        'Applied structured digital archiving, clean document formatting, and intermediate-to-advanced PC maintenance to keep workflows smooth and reliable.',
      impact:
        'Maintained consistent administrative accuracy while supporting staff with hardware diagnostics, OS setup, and everyday tech troubleshooting.',
      stack: ['Administration', 'Document Archiving', 'PC Hardware', 'Troubleshooting'],
      liveUrl: '#contact',
      repoUrl: '#logs',
    },
  ],

  education: [
    {
      period: 'GRADUATED 2024',
      title: 'Senior High School Diploma (SMA)',
      org: 'Bandung, West Java, Indonesia',
      detail:
        'Completed secondary education in 2024 while actively developing graphic design mastery and intermediate-to-advanced PC technical skills.',
      tag: 'GRADUATED // 2024',
    },
    {
      period: '2025 — PRESENT',
      title: 'Independent Coding & Full-Stack Self-Study',
      org: 'Frontend, Backend & Discord Bot Engineering',
      detail:
        '~1 year of focused hands-on learning in JavaScript, web interfaces, APIs, and custom Discord bot architecture published on GitHub (@shynxptr).',
      tag: 'SELF-TAUGHT // DEV',
    },
  ],

  experience: [
    {
      period: 'PRESENT',
      title: 'School Administration Staff (Staff Tata Usaha)',
      org: 'Educational Institution — Bandung',
      detail:
        'Handling school administrative operations, official correspondence, structured digital archiving, data management, and workstation/PC troubleshooting.',
      tag: 'FULL-TIME // ADMIN',
    },
    {
      period: 'ONGOING',
      title: 'Graphic Designer (Photoshop & Illustrator)',
      org: 'Independent & Community Visual Projects',
      detail:
        'Producing vector artwork, experimental posters, brand assets, and visual layouts with deep proficiency in Adobe Photoshop, Adobe Illustrator, and design tools.',
      tag: 'DESIGN // CORE',
    },
    {
      period: 'ONGOING',
      title: 'Discord Server Manager & Bot Developer',
      org: 'murphy-home Community (discord.gg/murphy-home)',
      detail:
        'Operating server structure, moderation, custom visual identity, and self-coded Discord bots to automate community interactions.',
      tag: 'COMMUNITY // DEV',
    },
  ],

  honors: [
    { year: 'CORE', title: 'Adobe Photoshop & Illustrator Mastery', issuer: 'Graphic Design Craft' },
    { year: 'TECH', title: 'Intermediate–Advanced PC Troubleshooting', issuer: 'Hardware & OS Systems' },
    { year: 'CODE', title: 'Discord Bot & API Projects (@shynxptr)', issuer: 'GitHub Open Source' },
    { year: 'OPS', title: 'murphy-home Community Operations', issuer: 'Discord Server Management' },
  ],

  contact: {
    email: 'shynxptr@gmail.com',
    headline: 'LET’S TRANSMIT',
    subheadline: '(PROMISE) DESIGN, CODE & COLLABORATE',
    availabilityNote:
      'Open to graphic design commissions, Discord bot collaborations, and frontend/backend learning opportunities from Bandung or remote.',
    socials: [
      { code: '01', name: 'GITHUB', handle: '@shynxptr', url: 'https://github.com/shynxptr' },
      { code: '02', name: 'DISCORD SERVER', handle: 'discord.gg/murphy-home', url: 'https://discord.gg/murphy-home' },
      { code: '03', name: 'SPOTIFY', handle: 'Julian on Spotify', url: 'https://open.spotify.com/user/31wk7ajoi62iczqmnsolbrmq3tei' },
      { code: '04', name: 'INSTAGRAM', handle: '@lilputrxx', url: 'https://www.instagram.com/lilputrxx/' },
    ],
  },
}
