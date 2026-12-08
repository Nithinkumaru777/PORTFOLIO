var e=`/**
 * Single source of truth for all portfolio copy, projects, links and configuration.
 * Author: Nithin Kumar U.
 * Facts, metrics, links or screenshots not yet confirmed are explicitly marked TODO.
 */

export const SITE = {
  author: 'Nithin Kumar U',
  role: 'College student & freelance developer',
  location: 'Bengaluru, India',
  edition: 'Vol. 01',
  url: 'https://nithinkumaru777.github.io/portfolio',
  /** Base URL for the Motion Index catalogue. TODO: update once Motion Index is deployed to a public URL. */
  motionIndexUrl: 'https://nithinkumaru777.github.io/motion-index/',
  githubUrl: 'https://github.com/Nithinkumaru777',
  /** TODO: replace with your preferred public contact email. */
  email: 'nithin@example.com',
  /** TODO: replace with your WhatsApp link (e.g. https://wa.me/91XXXXXXXXXX). */
  whatsappUrl: 'https://wa.me/910000000000',
  /** TODO: replace with your live Formspree or Web3Forms endpoint. */
  contactEndpoint: 'https://formspree.io/f/TODO_REPLACE_ID',
  available: true,
  availabilityNote: 'Taking on select client work this quarter',
} as const;

export const HERO = {
  name: 'Nithin Kumar U',
  prefix: 'I build',
  rotatingWords: ['websites', 'dashboards', 'AI tools', 'apps', 'ad films'],
  suffix: 'for real businesses.',
  sub: 'College student and freelance developer in Bengaluru. I design, engineer and ship production software, internal tools and short commercial films.',
  primaryCta: { label: 'Start a project', href: '#contact' },
  secondaryCta: { label: 'See the work', href: '#work' },
} as const;

export interface ProjectChapter {
  title: string;
  body: string;
  caption: string;
  visual: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: 'Client work' | 'College project' | 'Personal' | 'Hackathon';
  role: string;
  year: string;
  status: string;
  stack: string[];
  span?: 7 | 5 | 6 | 4;
  hasRealPreview: boolean;
  poster: string;
  videoMp4?: string;
  videoWebm?: string;
  repoUrl?: string;
  liveUrl?: string;
  summary: string;
  problem: string;
  built: string;
  result: string;
  chapters: ProjectChapter[];
}

export const PROJECTS: Project[] = [
  {
    id: 'WORK-01',
    slug: 'cabmitra',
    title: 'CabMitra / Driver Mitra Taxi',
    tagline: 'Customer booking website, admin dashboard and driver app for a Bengaluru taxi business.',
    category: 'Client work',
    role: 'Design & full-stack build',
    year: '2026',
    status: 'Client work',
    stack: ['TypeScript', 'Astro', 'Dashboard', 'Driver App'],
    span: 7,
    hasRealPreview: true,
    poster: 'video/cabmitra.jpg',
    videoMp4: 'video/cabmitra.mp4',
    videoWebm: 'video/cabmitra.webm',
    liveUrl: 'TODO: add live CabMitra / Driver Mitra URL',
    summary: 'End-to-end booking website, operations dashboard and driver workflow for city rides and outstation trips out of Bengaluru.',
    problem: 'Bookings were handled manually over phone calls and WhatsApp messages, making fare estimates, outstation itineraries and driver dispatch slow and error-prone.',
    built: 'A fast customer booking website with clear city and outstation fare flows, paired with an admin dispatch dashboard and a driver-facing app to manage trip status.',
    result: 'TODO: add confirmed booking conversion or dispatch time metrics once approved by the client.',
    chapters: [
      { title: 'Problem', body: 'Phone-first enquiries left riders waiting for quotes and gave dispatchers no single view of active city and outstation vehicles.', caption: 'Manual dispatch bottleneck', visual: 'video/cabmitra.jpg' },
      { title: 'What I built', body: 'A dedicated booking site for riders, a live trip-management dashboard for operators, and a lightweight driver interface built for mobile networks.', caption: 'Customer, admin & driver surfaces', visual: 'video/cabmitra.jpg' },
      { title: 'Screens & architecture', body: 'Shared fare rules and trip state keep the booking form, dispatch panel and driver view aligned without duplicate entry. TODO: add approved production screenshots.', caption: 'Shared fare & dispatch model', visual: 'video/cabmitra.jpg' },
      { title: 'Result', body: 'TODO: add real post-launch numbers and client quote once approved for publication.', caption: 'Launch & handoff', visual: 'video/cabmitra.jpg' },
    ],
  },
  {
    id: 'WORK-02',
    slug: 'zygo-cabs',
    title: 'Zygo Cabs',
    tagline: 'Taxi platform with customer app, driver app and admin dashboard.',
    category: 'Client work',
    role: 'Product design & engineering',
    year: '2026',
    status: 'Client work',
    stack: ['Mobile Apps', 'Admin Panel', 'TypeScript', 'Maps'],
    span: 5,
    hasRealPreview: true,
    poster: 'video/zygo-cabs.jpg',
    videoMp4: 'video/zygo-cabs.mp4',
    videoWebm: 'video/zygo-cabs.webm',
    liveUrl: 'TODO: add live Zygo Cabs URL or store links',
    summary: 'Three-part taxi operations system connecting riders, drivers and fleet administrators.',
    problem: 'Operating a local fleet requires riders, drivers and dispatchers to share live trip state without relying on high-commission aggregator platforms.',
    built: 'A customer booking app, a driver trip-acceptance app, and a central admin dashboard for fleet oversight, pricing and trip logs.',
    result: 'TODO: add confirmed trip volume or fleet metrics once approved by the client.',
    chapters: [
      { title: 'Problem', body: 'Independent taxi operators need their own rider and driver experience without paying per-ride aggregator commissions.', caption: 'Three-sided fleet workflow', visual: 'video/zygo-cabs.jpg' },
      { title: 'What I built', body: 'Three coordinated surfaces: customer booking, driver job queue and admin operations panel sharing one data model.', caption: 'Rider, driver and admin apps', visual: 'video/zygo-cabs.jpg' },
      { title: 'Screens & stack', body: 'Clear status transitions from request to pickup to completion, designed for legibility in bright outdoor light. TODO: add approved screenshots.', caption: 'Trip lifecycle UI', visual: 'video/zygo-cabs.jpg' },
      { title: 'Result', body: 'TODO: add verified operational results once cleared by Zygo Cabs.', caption: 'Production deployment', visual: 'video/zygo-cabs.jpg' },
    ],
  },
  {
    id: 'WORK-03',
    slug: 'bluebirds-holidays',
    title: 'Bluebirds Holidays',
    tagline: 'Ad films and social creatives for a Bengaluru travel agency.',
    category: 'Client work',
    role: 'Direction, motion & editing',
    year: '2026',
    status: 'Client work',
    stack: ['Ad Films', 'Motion Graphics', 'Reels', 'Social Creatives'],
    span: 4,
    hasRealPreview: true,
    poster: 'video/bluebirds-holidays.jpg',
    videoMp4: 'video/bluebirds-holidays.mp4',
    videoWebm: 'video/bluebirds-holidays.webm',
    liveUrl: 'TODO: add Bluebirds Holidays campaign or reel links',
    summary: 'Short-form commercial films and social cut-downs produced for a Bengaluru travel agency.',
    problem: 'Generic stock templates blend into social feeds and fail to communicate concrete holiday packages and departure details quickly.',
    built: 'Paced vertical ad films (9:16 for Reels and Stories) and square/portrait feed creatives with clear typography inside platform safe zones.',
    result: 'TODO: add campaign reach or enquiry metrics once shared by the client.',
    chapters: [
      { title: 'Problem', body: 'Travel promotions compete for the first two seconds of attention on mobile feeds while still needing clear package details.', caption: 'Mobile-first attention window', visual: 'video/bluebirds-holidays.jpg' },
      { title: 'What I built', body: 'A repeatable set of short ad films and social cut-downs tailored to Bluebirds Holidays destinations and seasonal offers.', caption: 'Reels, Stories & feed formats', visual: 'video/bluebirds-holidays.jpg' },
      { title: 'Production notes', body: 'Clean motion graphics, readable typography locked inside safe zones, and multiple aspect ratios delivered per campaign. TODO: add final film stills.', caption: 'Safe-zone layout & pacing', visual: 'video/bluebirds-holidays.jpg' },
      { title: 'Result', body: 'TODO: add confirmed engagement or enquiry numbers from the client.', caption: 'Campaign delivery', visual: 'video/bluebirds-holidays.jpg' },
    ],
  },
  {
    id: 'WORK-04',
    slug: 'saakh',
    title: 'Saakh',
    tagline: 'AI loan eligibility and risk assessment application.',
    category: 'College project',
    role: 'Full-stack & AI modelling',
    year: '2026',
    status: 'Open source',
    stack: ['Python', 'AI / ML', 'Web UI', 'Risk Scoring'],
    span: 4,
    hasRealPreview: false,
    poster: 'video/saakh.jpg',
    videoMp4: 'video/saakh.mp4',
    videoWebm: 'video/saakh.webm',
    repoUrl: 'https://github.com/Nithinkumaru777/saakh',
    summary: 'An AI-assisted loan eligibility and risk assessment tool built as an AI for Finance college project.',
    problem: 'Applicants rarely understand why a loan application is approved, flagged or declined, and manual eligibility checks are slow.',
    built: 'An interactive assessment interface that evaluates borrower inputs, outputs an eligibility decision with risk factors, and explains the drivers clearly.',
    result: 'Delivered and presented for AI for Finance (CIA-2); source code published on GitHub.',
    chapters: [
      { title: 'Problem', body: 'Credit scoring often looks like a black box to both applicants and reviewers.', caption: 'Explainable eligibility scoring', visual: 'video/saakh.jpg' },
      { title: 'What I built', body: 'A structured input workflow paired with a risk-scoring model that breaks down key approval factors.', caption: 'Assessment flow & risk view', visual: 'video/saakh.jpg' },
      { title: 'Screens & stack', body: 'Preview coming — TODO: capture live UI screenshots from the running app.', caption: 'Model & interface', visual: 'video/saakh.jpg' },
      { title: 'Result', body: 'Completed for college coursework and open-sourced at github.com/Nithinkumaru777/saakh.', caption: 'Repository & presentation', visual: 'video/saakh.jpg' },
    ],
  },
  {
    id: 'WORK-05',
    slug: 'meeting-action-log',
    title: 'Meeting Action Log',
    tagline: 'MERN application that turns meetings into tracked decisions and owners.',
    category: 'College project',
    role: 'Full-stack MERN build',
    year: '2026',
    status: 'Open source',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    span: 4,
    hasRealPreview: false,
    poster: 'video/meeting-action-log.jpg',
    videoMp4: 'video/meeting-action-log.mp4',
    videoWebm: 'video/meeting-action-log.webm',
    repoUrl: 'https://github.com/Nithinkumaru777/meeting-action-log',
    summary: 'A full-stack MERN ledger for capturing meeting decisions, assigning owners and tracking follow-through.',
    problem: 'Action items buried in chat threads or meeting notes lose their owner and deadline within days.',
    built: 'A MERN web application with a live decision ledger, owner assignment, customer profiles and an interactive risk simulator.',
    result: 'Completed for college coursework and published openly on GitHub.',
    chapters: [
      { title: 'Problem', body: 'Teams agree on next steps in meetings, then lose track of who owns what by the end of the week.', caption: 'Decisions without owners stall', visual: 'video/meeting-action-log.jpg' },
      { title: 'What I built', body: 'A MongoDB, Express, React and Node.js app that links every decision to a named owner, status and risk view.', caption: 'Live decision ledger', visual: 'video/meeting-action-log.jpg' },
      { title: 'Screens & stack', body: 'Preview coming — TODO: add screenshots of the ledger and risk simulator.', caption: 'MERN architecture', visual: 'video/meeting-action-log.jpg' },
      { title: 'Result', body: 'Shipped on GitHub at github.com/Nithinkumaru777/meeting-action-log.', caption: 'Open source release', visual: 'video/meeting-action-log.jpg' },
    ],
  },
  {
    id: 'WORK-06',
    slug: 'nexus-optimize',
    title: 'Nexus Optimize & Mod',
    tagline: 'Windows game optimizer and mod manager.',
    category: 'Personal',
    role: 'Desktop engineering',
    year: '2026',
    status: 'Open source',
    stack: ['Windows', 'Desktop App', 'System Tuning', 'Mod Manager'],
    span: 6,
    hasRealPreview: false,
    poster: 'video/nexus-optimize.jpg',
    videoMp4: 'video/nexus-optimize.mp4',
    videoWebm: 'video/nexus-optimize.webm',
    repoUrl: 'https://github.com/Nithinkumaru777/NexusOptimize',
    summary: 'A Windows desktop utility for tuning game performance profiles and managing game mods cleanly.',
    problem: 'PC gamers juggle scattered config tweaks, background processes and manual mod folders that break after updates.',
    built: 'A single Windows utility combining safe system optimization presets with structured mod installation and toggling.',
    result: 'Released v2.0 publicly on GitHub.',
    chapters: [
      { title: 'Problem', body: 'Manual Windows tweaks and loose mod files are tedious to maintain and easy to misconfigure.', caption: 'Fragmented PC tuning', visual: 'video/nexus-optimize.jpg' },
      { title: 'What I built', body: 'A unified desktop interface for applying reversible performance profiles and managing mod packages.', caption: 'Optimizer & mod manager', visual: 'video/nexus-optimize.jpg' },
      { title: 'Screens & stack', body: 'Preview coming — TODO: add desktop screenshots of Nexus Optimize & Mod v2.0.', caption: 'Windows desktop workflow', visual: 'video/nexus-optimize.jpg' },
      { title: 'Result', body: 'Published at github.com/Nithinkumaru777/NexusOptimize.', caption: 'Public v2.0 release', visual: 'video/nexus-optimize.jpg' },
    ],
  },
  {
    id: 'WORK-07',
    slug: 'cipherguard',
    title: 'CipherGuard',
    tagline: 'Passive IPsec VPN crypto-posture analyzer for Smart India Hackathon 2026.',
    category: 'Hackathon',
    role: 'Security engineering & analysis',
    year: '2026',
    status: 'SIH 2026 entry',
    stack: ['IPsec / IKEv2', 'Packet Analysis', 'Cryptography', 'Security'],
    span: 6,
    hasRealPreview: false,
    poster: 'video/cipherguard.jpg',
    videoMp4: 'video/cipherguard.mp4',
    videoWebm: 'video/cipherguard.webm',
    repoUrl: 'TODO: add CipherGuard repo link if made public',
    summary: 'Passive network analyzer that audits IPsec VPN handshakes and flags weak cryptographic posture without disrupting tunnels.',
    problem: 'Enterprise VPN gateways frequently keep legacy ciphers, weak DH groups or outdated IKEv1 parameters enabled unnoticed.',
    built: 'A passive analyzer that inspects negotiated IPsec parameters and surfaces weak algorithms and posture findings cleanly.',
    result: 'Built as a Smart India Hackathon 2026 entry. TODO: add hackathon outcome once finalized.',
    chapters: [
      { title: 'Problem', body: 'Active scanning can disrupt production VPN tunnels, while misconfigured IPsec ciphers leave links exposed.', caption: 'Passive posture visibility', visual: 'video/cipherguard.jpg' },
      { title: 'What I built', body: 'A passive IKE/IPsec posture analyzer that classifies negotiated cipher suites and flags weak cryptographic defaults.', caption: 'Handshake parsing & audit', visual: 'video/cipherguard.jpg' },
      { title: 'Screens & stack', body: 'Preview coming — TODO: add anonymized capture report screenshots.', caption: 'Audit output', visual: 'video/cipherguard.jpg' },
      { title: 'Result', body: 'Submitted for Smart India Hackathon 2026. TODO: update with official results.', caption: 'SIH 2026', visual: 'video/cipherguard.jpg' },
    ],
  },
  {
    id: 'WORK-08',
    slug: 'motion-index',
    title: 'Motion Index',
    tagline: 'A working specimen catalogue of 254 web animations with live controls and copy-ready code.',
    category: 'Personal',
    role: 'Design, motion & engineering',
    year: '2026',
    status: '254 specimens',
    stack: ['Vite', 'TypeScript', 'GSAP', 'Lenis', 'Three.js', 'Shadow DOM'],
    span: 7,
    hasRealPreview: true,
    poster: 'video/motion-index.jpg',
    videoMp4: 'video/motion-index.mp4',
    videoWebm: 'video/motion-index.webm',
    liveUrl: 'https://nithinkumaru777.github.io/motion-index/',
    summary: 'My personal animation library: 254 framework-free web animations across 16 categories, each with live controls, reduced-motion fallbacks and its exact running source code.',
    problem: 'Rebuilding micro-interactions, scroll stories and transitions from scratch on every client project wastes time and hurts consistency.',
    built: 'A self-hosted specimen catalogue powered by Vite, Shadow DOM, GSAP, Lenis, Three.js and build-time Shiki highlighting. This portfolio is built directly on its tokens and specimens.',
    result: '254 tested specimens across 16 categories; powers the motion system of this portfolio.',
    chapters: [
      { title: 'Problem', body: 'Most animation galleries show videos or fragile pens without accessibility, speed controls or clean copy-pasteable code.', caption: 'Why build a catalogue', visual: 'video/motion-index.jpg' },
      { title: 'What I built', body: '254 live Shadow-DOM specimens with global speed, pause-all, reduced-motion testing, live code editing and zip export.', caption: '16 categories, A to P', visual: 'video/motion-index.jpg' },
      { title: 'Architecture', body: 'Native web platform first (View Transitions, scroll-driven CSS, WAAPI), GSAP and Three.js where they earn their keep, all verified by Playwright.', caption: 'The code you read is the code running', visual: 'video/motion-index.jpg' },
      { title: 'Result', body: 'Used directly as the design and motion foundation for this portfolio and client websites.', caption: 'Live reference library', visual: 'video/motion-index.jpg' },
    ],
  },
  {
    id: 'WORK-09',
    slug: 'byte',
    title: 'Byte',
    tagline: 'Animated GitHub profile powered by an interactive SVG robot companion.',
    category: 'Personal',
    role: 'Illustration, SVG motion & automation',
    year: '2026',
    status: 'Live on GitHub',
    stack: ['TypeScript', 'SVG Animation', 'GitHub Actions', 'GSAP'],
    span: 5,
    hasRealPreview: true,
    poster: 'video/byte.jpg',
    videoMp4: 'video/byte.mp4',
    videoWebm: 'video/byte.webm',
    repoUrl: 'https://github.com/Nithinkumaru777/Nithinkumaru777',
    liveUrl: 'https://github.com/Nithinkumaru777',
    summary: 'An interactive robot buddy that lives on my GitHub profile README and appears in the corner of this site.',
    problem: 'GitHub profile READMEs are usually static badge walls with little personality.',
    built: 'A single programmatic SVG character (\`byte.ts\`) with moods, accessories, evolution stages and a companion site where visitors can interact with Byte.',
    result: 'Live on github.com/Nithinkumaru777 and re-coloured into the vermilion corner companion on this portfolio.',
    chapters: [
      { title: 'Problem', body: 'Static profile READMEs rarely show how someone actually thinks about craft and playful UI engineering.', caption: 'Making a profile feel alive', visual: 'video/byte.jpg' },
      { title: 'What I built', body: 'A pure SVG + CSS robot engine with moods, blink cycles, interactive states and automated GitHub profile updates.', caption: 'One programmatic SVG engine', visual: 'video/byte.jpg' },
      { title: 'Portability', body: 'Because Byte is parameterized by theme tokens, the exact same robot drops into this portfolio in warm paper, ink and vermilion.', caption: 'Corner companion cameo', visual: 'video/byte.jpg' },
      { title: 'Result', body: 'Live on github.com/Nithinkumaru777 and running right now in the bottom-right corner as you scroll.', caption: 'Scroll down to meet Byte', visual: 'video/byte.jpg' },
    ],
  },
];

export interface ServiceItem {
  id: string;
  animId: string;
  iconKey: 'code' | 'chart' | 'sparkles' | 'phone' | 'video';
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'SVC-01',
    animId: 'ANIM-203',
    iconKey: 'code',
    title: 'Websites',
    description: 'Fast, responsive business and booking websites engineered for clear conversions and clean search visibility.',
  },
  {
    id: 'SVC-02',
    animId: 'ANIM-201',
    iconKey: 'chart',
    title: 'Dashboards & admin panels',
    description: 'Internal operations tools for dispatch, reporting, inventory and team workflows without bloated spreadsheets.',
  },
  {
    id: 'SVC-03',
    animId: 'ANIM-213',
    iconKey: 'sparkles',
    title: 'AI tools',
    description: 'Practical AI workflows, scoring engines and automation interfaces grounded in real business data.',
  },
  {
    id: 'SVC-04',
    animId: 'ANIM-178',
    iconKey: 'phone',
    title: 'Mobile apps',
    description: 'Customer and field-staff applications built to stay reliable on everyday phones and mobile networks.',
  },
  {
    id: 'SVC-05',
    animId: 'ANIM-179',
    iconKey: 'video',
    title: 'Ad films & creatives',
    description: 'Short-form commercial films, Reels and social creatives cut to hold attention and present offers clearly.',
  },
];

export interface ProcessStep {
  num: string;
  title: string;
  body: string;
  deliverable: string;
}

export const PROCESS: ProcessStep[] = [
  {
    num: '01',
    title: 'Brief',
    body: 'We define what the business actually needs, who uses it, and what success looks like before writing a line of code.',
    deliverable: 'Written scope, timeline & fixed milestones',
  },
  {
    num: '02',
    title: 'Design',
    body: 'I map the flows, typography, layout and motion states early so every screen is reviewed before engineering starts.',
    deliverable: 'Interactive prototype & visual system',
  },
  {
    num: '03',
    title: 'Build',
    body: 'Clean, tested implementation with real data, accessible markup, fast asset loading and regular progress links.',
    deliverable: 'Staging URL & weekly check-ins',
  },
  {
    num: '04',
    title: 'Launch',
    body: 'Domain setup, performance and SEO verification, analytics, and a smooth cutover with zero guesswork.',
    deliverable: 'Production deploy & Lighthouse pass',
  },
  {
    num: '05',
    title: 'Support',
    body: 'Post-launch fixes, content updates and incremental features as the business grows.',
    deliverable: 'Direct handoff & ongoing maintenance',
  },
];

export const SKILLS = {
  primary: ['TypeScript', 'Vite', 'GSAP', 'Three.js', 'React', 'Node.js', 'Python', 'Astro', 'Tailwind'],
  secondary: ['Motion Design', 'UI Engineering', 'Dashboards', 'Mobile Apps', 'Ad Films', 'MongoDB', 'Playwright', 'SEO & Perf', 'Accessibility'],
} as const;

export interface TimelineEntry {
  year: string;
  title: string;
  detail: string;
}

export const TIMELINE: TimelineEntry[] = [
  { year: '2026', title: 'Motion Index', detail: 'Built a 254-specimen web animation catalogue with live controls, Shadow DOM stages and copy-ready source.' },
  { year: '2026', title: 'CabMitra & Zygo Cabs', detail: 'Shipped customer booking websites, driver apps and admin dispatch dashboards for Bengaluru taxi operators.' },
  { year: '2026', title: 'Bluebirds Holidays', detail: 'Directed and edited short-form ad films and social creatives for a Bengaluru travel agency.' },
  { year: '2026', title: 'CipherGuard (SIH 2026)', detail: 'Engineered a passive IPsec VPN cryptographic posture analyzer for Smart India Hackathon 2026.' },
  { year: '2026', title: 'Saakh & Meeting Action Log', detail: 'Built an AI loan-risk assessment system and a MERN meeting decision ledger for college coursework.' },
  { year: '2026', title: 'Byte & Nexus Optimize', detail: 'Created an animated SVG GitHub profile companion and a Windows game optimizer and mod manager.' },
];

export interface LabSpecimenMeta {
  id: string;
  slug: string;
  category: string;
  title: string;
  note: string;
  motionIndexHash: string;
}

export const LAB_SPECIMENS: LabSpecimenMeta[] = [
  {
    id: 'ANIM-028',
    slug: '028-split-flap-board',
    category: 'Text',
    title: 'Split-flap board',
    note: 'Mechanical departure-board characters cycling through destinations with 3D flap flips.',
    motionIndexHash: '#anim-028',
  },
  {
    id: 'ANIM-031',
    slug: '031-path-draw-scroll',
    category: 'Scroll',
    title: 'Path draw on scroll',
    note: 'An SVG route line that draws itself in sync with the scroll position inside the stage.',
    motionIndexHash: '#anim-031',
  },
  {
    id: 'ANIM-060',
    slug: '060-elastic-string',
    category: 'Cursor',
    title: 'Elastic string',
    note: 'A taut SVG line that pulls with the pointer and snaps back with damped spring physics.',
    motionIndexHash: '#anim-060',
  },
  {
    id: 'ANIM-215',
    slug: '215-three-hero-object',
    category: 'WebGL',
    title: 'Three.js hero object',
    note: 'Lazy-loaded Three.js wireframe torus knot that tilts toward the pointer and pauses off-screen.',
    motionIndexHash: '#anim-215',
  },
  {
    id: 'ANIM-088',
    slug: '088-card-flip-3d',
    category: 'Card',
    title: '3D card flip',
    note: 'Two-sided specimen card with true 3D perspective and keyboard-accessible flip toggle.',
    motionIndexHash: '#anim-088',
  },
  {
    id: 'ANIM-229',
    slug: '229-radar-chart-morph',
    category: 'Data viz',
    title: 'Radar chart morph',
    note: 'Multi-axis SVG polygon that smoothly interpolates between datasets on toggle.',
    motionIndexHash: '#anim-229',
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const TESTIMONIALS = {
  notice: 'Sample quote, replace with a real client quote',
  items: [
    {
      quote: 'Open with the business outcome the client cared about most, in their own words.',
      name: 'TODO: Client name',
      role: 'Role, Company (CabMitra / Driver Mitra)',
    },
    {
      quote: 'Keep each quote to two clear sentences so the stage height stays steady and nothing jumps.',
      name: 'TODO: Client name',
      role: 'Role, Company (Zygo Cabs)',
    },
    {
      quote: 'Ask for permission before publishing a client quote, and link their business site if they agree.',
      name: 'TODO: Client name',
      role: 'Role, Company (Bluebirds Holidays)',
    },
  ] as Testimonial[],
};

export const NOW_PAGE = {
  updated: 'December 2026',
  location: 'Bengaluru, India',
  intro: 'What I am focused on this month across college, client work and personal tools.',
  blocks: [
    {
      label: 'Client work',
      title: 'Websites, dashboards & ad films',
      body: 'Shipping booking flows, internal dashboards and short commercial films for local Bengaluru businesses.',
    },
    {
      label: 'Engineering',
      title: 'Expanding Motion Index & portfolio craft',
      body: 'Refining my 254-specimen animation library and applying native View Transitions, scroll-driven CSS and strict Lighthouse budgets in production.',
    },
    {
      label: 'College & hackathons',
      title: 'Coursework & Smart India Hackathon 2026',
      body: 'Balancing computer science coursework with CipherGuard (passive IPsec posture analysis) and applied AI projects.',
    },
    {
      label: 'Availability',
      title: 'Open for select projects',
      body: 'Taking on scoped websites, dashboards, AI tools or ad film packages. Reach out via the contact form or WhatsApp.',
    },
  ],
} as const;

export interface FunItem {
  id: string;
  kind: 'game' | 'catalogue' | 'profile';
  title: string;
  tagline: string;
  meta: string;
  poster: string;
  videoMp4?: string;
  videoWebm?: string;
  ctaLabel: string;
  href: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  external?: boolean;
}

export const FUN_THINGS: FunItem[] = [
  {
    id: 'FUN-01',
    kind: 'game',
    title: 'BYTE: ONE SHOT',
    tagline: 'Original 3-stage Bengaluru night pixel brawler starring my robot Byte against glitch bugs and the Deadline boss.',
    meta: 'Browser arcade · 60 Hz canvas · WebAudio',
    poster: 'video/byte-one-shot.jpg',
    videoMp4: 'video/byte-one-shot.mp4',
    videoWebm: 'video/byte-one-shot.webm',
    ctaLabel: 'Play',
    href: './play/',
    secondaryLabel: 'Full screen (?play)',
    secondaryHref: './?play',
  },
  {
    id: 'FUN-02',
    kind: 'catalogue',
    title: 'Motion Index',
    tagline: 'A 254-specimen interactive web animation catalogue with live speed controls, Shadow DOM stages and copy-ready code.',
    meta: '254 specimens · 16 categories',
    poster: 'video/motion-index.jpg',
    videoMp4: 'video/motion-index.mp4',
    videoWebm: 'video/motion-index.webm',
    ctaLabel: 'Open Motion Index',
    href: SITE.motionIndexUrl,
    secondaryLabel: 'Read case study',
    secondaryHref: './work/motion-index/',
    external: true,
  },
  {
    id: 'FUN-03',
    kind: 'profile',
    title: 'Byte — GitHub Profile',
    tagline: 'An interactive SVG robot companion that lives on my GitHub profile README and follows you in the corner here.',
    meta: 'SVG engine · GitHub Actions',
    poster: 'video/byte.jpg',
    videoMp4: 'video/byte.mp4',
    videoWebm: 'video/byte.webm',
    ctaLabel: 'Visit GitHub profile',
    href: SITE.githubUrl,
    secondaryLabel: 'Read case study',
    secondaryHref: './work/byte/',
    external: true,
  },
];

export const ANIM_CREDITS = [
  { id: 'ANIM-240', where: 'Hero name split reveal' },
  { id: 'ANIM-015', where: 'Hero rotating word slot' },
  { id: 'ANIM-248', where: 'Available for work pulse' },
  { id: 'ANIM-047', where: 'Magnetic hero buttons' },
  { id: 'ANIM-140', where: 'Circular theme reveal' },
  { id: 'ANIM-076', where: 'Top bar speed indicator' },
  { id: 'ANIM-071', where: 'Reduce motion & credits switches' },
  { id: 'ANIM-241', where: 'Project grid hover video previews' },
  { id: 'ANIM-203', where: 'Services line icons (203, 201, 213, 178, 179)' },
  { id: 'ANIM-037', where: 'Process pinned step story' },
  { id: 'ANIM-243', where: 'Skills marquee' },
  { id: 'ANIM-018', where: 'Scroll-velocity marquee boost' },
  { id: 'ANIM-244', where: 'Timeline path draw' },
  { id: 'ANIM-028', where: 'Motion Lab — Split-flap board' },
  { id: 'ANIM-031', where: 'Motion Lab — Path draw scroll' },
  { id: 'ANIM-060', where: 'Motion Lab — Elastic string' },
  { id: 'ANIM-215', where: 'Motion Lab — Three.js hero object' },
  { id: 'ANIM-088', where: 'Motion Lab — 3D card flip' },
  { id: 'ANIM-229', where: 'Motion Lab — Radar chart morph' },
  { id: 'ANIM-245', where: 'Testimonial carousel' },
  { id: 'ANIM-246', where: 'Contact form & success state' },
  { id: 'ANIM-247', where: 'Footer kinetic name' },
  { id: 'ANIM-242', where: 'Case-study scroll story' },
  { id: 'ANIM-134', where: 'Cross-document view transitions' },
  { id: 'ANIM-046', where: 'Lenis smooth scrolling' },
] as const;
`;export{e as default};