/**
 * Single source of truth for all portfolio copy, projects, links and configuration.
 * Author: Nithin Kumar U.
 * Facts, metrics, links or screenshots not yet confirmed are explicitly marked TODO.
 * Edit this file, then run `npm run gen:pages && npm run build`.
 */

export const SITE = {
  author: 'Nithin Kumar U',
  role: 'Freelance developer and filmmaker',
  location: 'Bengaluru, India',
  edition: 'Vol. 02',
  url: 'https://nithinkumaru777.github.io/PORTFOLIO',
  /** Motion Index is not deployed yet (its old URL 404s), so links point at its case study. TODO: set the public URL once live. */
  motionIndexUrl: 'https://nithinkumaru777.github.io/PORTFOLIO/work/motion-index/',
  githubUrl: 'https://github.com/Nithinkumaru777',
  /** TODO: replace with your public contact email. Used by the copy button, the form fallback and Byte's chat. */
  email: 'nithin@example.com',
  /** TODO: replace with your WhatsApp link, e.g. https://wa.me/91XXXXXXXXXX */
  whatsappUrl: 'https://wa.me/910000000000',
  /**
   * TODO: paste your Formspree (https://formspree.io/f/xxxx) or Web3Forms endpoint.
   * Until then the form opens a pre-filled email to SITE.email instead of failing.
   */
  contactEndpoint: '',
  available: true,
  availabilityNote: 'Available for work · replies within a day',
} as const;

export const HERO = {
  name: 'Nithin Kumar U',
  line: 'I build websites, dashboards, AI tools, apps and ad films for real businesses, from Bengaluru.',
  sub: 'Freelance developer and filmmaker. I take a project from brief to launch myself, and I stay on for the fixes after.',
  primaryCta: { label: 'See my work', href: '#work' },
  secondaryCta: { label: 'Start a project', href: '#contact' },
} as const;

export type PlanetKind = 'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'moon' | 'io' | 'europa' | 'pluto';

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
  /** Columns out of 12 on a wide screen. 12 = a full row, picture beside the text. */
  span?: 12 | 7 | 5 | 6 | 4;
  /** Shown as "Latest" beside the hero. Keep it on one project: the newest. */
  latest?: boolean;
  /** false = the visual is a labelled stand-in ("Preview coming"). */
  hasRealPreview: boolean;
  /** The project's own colours, used for its case-study hero and image backgrounds. */
  accent: { bg: string; fg: string };
  /** Which planet represents it in the 3D universe. */
  planet: PlanetKind;
  poster: string;
  videoMp4?: string;
  videoWebm?: string;
  /** Key screens (captured from the real UI) shown in the case study. */
  screens: { src: string; caption: string; mobile?: boolean }[];
  /** Where the visuals came from, shown under the key screens. */
  source: string;
  /** A silent film that takes the place of the still cover on the case study. */
  film?: { poster: string; mp4: string; webm: string };
  repoUrl?: string;
  liveUrl?: string;
  /** Something to try on this site itself; `path` is relative to the site root. */
  demo?: { path: string; label: string };
  /** Another project that belongs with this one, linked from its case study. */
  related?: { slug: string; label: string };
  summary: string;
  problem: string;
  myRole: string;
  built: string[];
  result: string;
  /** One line Byte says when you hover this project. */
  quip: string;
}

const shots = (slug: string, captions: string[]) => [
  ...captions.map((caption, i) => ({ src: `shots/${slug}-${i + 1}.webp`, caption })),
  { src: `shots/${slug}-mobile.webp`, caption: 'On a phone', mobile: true },
];

export const PROJECTS: Project[] = [
  {
    id: 'WORK-01',
    slug: 'cabmitra',
    title: 'Driver Mitra Taxi',
    tagline: 'Website for a Bengaluru taxi fleet: drive-to-own plans, daily rent and one-tap call or WhatsApp.',
    category: 'Client work',
    role: 'Design and build',
    year: '2026',
    status: 'Client work',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Three.js'],
    span: 7,
    hasRealPreview: true,
    accent: { bg: '#0B3D91', fg: '#FFD400' },
    planet: 'earth',
    poster: 'video/cabmitra.jpg',
    videoMp4: 'video/cabmitra.mp4',
    videoWebm: 'video/cabmitra.webm',
    screens: shots('cabmitra', ['The offer in the first screen: pay ₹10,000 to book a car', 'The car, its features and the 3, 4 and 5-year plans', 'Driver benefits, "attach anywhere" and the booking form']),
    source: 'Captured from the client repo (driver-mitra-taxi) running locally.',
    liveUrl: 'TODO: add the live Driver Mitra Taxi URL',
    summary: 'A fast, phone-first website for Driver Mitra Taxi (CabMitra), a Bengaluru fleet that lets drivers take a car, drive it and own it.',
    problem: 'Drivers heard about the drive-to-own offer by word of mouth and had to phone for every detail: deposit, daily rent, which car. Enquiries were slow and the same questions came up all day.',
    myRole: 'I designed and built the site end to end: brand system from the client pamphlet, copy structure, build, performance and hand-over notes the owner can follow without a developer.',
    built: [
      'A bold blue-and-yellow site that states the offer in the first screen: pay ₹10,000 to book a car.',
      'Plans and daily-rent tables driven by one data file, so prices change in one place.',
      'One-tap call and WhatsApp buttons on every screen, sized for thumbs.',
      'A driver photo gallery and a 3D car scan slot, plus a plain-language README for the owner.',
      'TODO: add screens of the admin dashboard and driver app if they are part of this engagement.',
    ],
    result: 'TODO: add enquiry or booking numbers once the client approves sharing them.',
    quip: 'Big yellow buttons. Drivers tap them with one thumb while holding chai.',
  },
  {
    id: 'WORK-02',
    slug: 'zygo-cabs',
    title: 'Zygo Cabs',
    tagline: 'Taxi platform with a customer app, a driver app and an admin dashboard.',
    category: 'Client work',
    role: 'Product design and engineering',
    year: '2026',
    status: 'Client work',
    stack: ['Mobile apps', 'Admin panel', 'TypeScript', 'Maps'],
    span: 5,
    hasRealPreview: false,
    accent: { bg: '#17140f', fg: '#f04e27' },
    planet: 'mars',
    poster: 'video/zygo-cabs.jpg',
    screens: [],
    source: 'Preview coming: no screens of this project are in the workspace yet, so the image is a diagram of its three surfaces.',
    liveUrl: 'TODO: add the Zygo Cabs site or store links',
    summary: 'Three connected surfaces for a local fleet: riders book, drivers accept, and the office sees every trip.',
    problem: 'An independent taxi operator wanted its own rider and driver experience instead of paying per-ride commission to an aggregator.',
    myRole: 'Product design and engineering across all three surfaces.',
    built: [
      'Customer booking app.',
      'Driver app with a job queue and trip status.',
      'Admin dashboard for fleet, pricing and trip logs, sharing one trip model with both apps.',
    ],
    result: 'TODO: add trip volume or fleet numbers once Zygo Cabs approves them.',
    quip: 'Three apps, one trip. I tried to ride all three at once. My wheels are imaginary.',
  },
  {
    id: 'WORK-12',
    slug: 'candy',
    title: 'CANDY',
    tagline: 'The assistant on my own PC. I say what I want, in English or Kannada, and it does the clicking.',
    category: 'Personal',
    role: 'Idea, direction and testing',
    year: '2026',
    status: 'Runs on my PC',
    stack: ['Python', 'Qt Quick', 'Claude Agent SDK', 'Speech recognition', 'Computer vision'],
    span: 12,
    latest: true,
    hasRealPreview: true,
    accent: { bg: '#2a0b17', fg: '#ffb52e' },
    planet: 'pluto',
    poster: 'video/candy.jpg',
    videoMp4: 'video/candy.mp4',
    videoWebm: 'video/candy.webm',
    film: { poster: 'video/candy-film.jpg', mp4: 'video/candy-film.mp4', webm: 'video/candy-film.webm' },
    screens: [
      'It works in the same windows I do. The small burst shows where it has just clicked',
      'What I ask for, it does without asking back. Paying is the exception: that needs my click',
      'Several brains. When one is used up, the next goes on in the middle of the task',
      'Exam mode quizzes me in silence. Gaming mode works behind the game and reports afterwards',
      'Plans and reminders, by the clock or when a file arrives',
      'For a big job I pick the brain, and helpers work side by side',
      'It listens and answers in English and Kannada',
    ].map((caption, i) => ({ src: `shots/candy-${i + 1}.webp`, caption })),
    source: 'Captured from CANDY itself, following a script. The hotel site, the names and the prices are made up.',
    repoUrl: 'TODO: https://github.com/Nithinkumaru777/candy, once the repo is public',
    summary: 'CANDY is a voice assistant that works a Windows PC the way a person does. It looks at the screen, clicks, types, browses, runs coding jobs, keeps plans and plays single-player games.',
    problem: 'Voice assistants answer questions, but the work stays with me. AI chats can plan the work, but they sit in a browser tab and cannot touch the rest of my PC. And I wanted to speak Kannada to it.',
    myRole: 'The idea, the rules and the testing are mine. I ran it on my own PC, sent back everything that annoyed me, and directed the build with AI coding tools, version by version.',
    built: [
      'Eyes and hands: it reads the screen, clicks, types and has its own hidden browser. When I take the mouse, it waits.',
      'Ears and a voice that run on the PC itself, in English and Kannada. The sound of my voice never leaves it.',
      'Several brains: Claude, Gemini, Antigravity, another API key, or a small model on my own graphics card.',
      'Exam mode, gaming mode, plans, lecture notes as a PDF, jobs from my phone, and routines it learns by watching me once.',
      'Updates that ask first and say what is new and why. The old version stays, in case the new one fails.',
    ],
    result: 'It runs on my own PC. 2,055 automatic tests check the current version, and every update was tried on the older versions before I got it.',
    quip: 'A talking sweet that does his clicking. I am not jealous. I have an antenna.',
  },
  {
    id: 'WORK-10',
    slug: 'arunodaya',
    title: 'Arunodaya Residence',
    tagline: 'A 20×30 ft Vastu house you can walk through in the browser, from the front gate to the roof terrace.',
    category: 'Personal',
    role: 'House plans and 3D walk-through',
    year: '2026',
    status: 'Live walk-through',
    stack: ['Three.js', 'WebGL', 'Baked lighting', '3D walk-through', 'Floor plans'],
    span: 6,
    hasRealPreview: true,
    accent: { bg: '#2a1b14', fg: '#f0b45c' },
    planet: 'io',
    poster: 'video/arunodaya.jpg',
    videoMp4: 'video/arunodaya.mp4',
    videoWebm: 'video/arunodaya.webm',
    film: { poster: 'video/arunodaya-film.jpg', mp4: 'video/arunodaya-film.mp4', webm: 'video/arunodaya-film.webm' },
    screens: shots('arunodaya', [
      'The front at dusk: arches, wooden slats and the folding gate',
      'The hall. The TV shows the gate camera, the small plan shows where you stand',
      'The kitchen, in the south-east fire corner',
      'The pooja room with the diyas lit',
      'Morning sun through the curtains of the 3rd floor bedroom',
      'The balcony swing in the evening',
      'The roof terrace at night',
      'The 1st floor, with the floors above lifted away',
    ]),
    source: 'Captured from the walk-through itself, running in the browser.',
    repoUrl: 'https://github.com/Nithinkumaru777/PORTFOLIO/tree/portfolio-rebuild/houses/arunodaya',
    demo: { path: 'house/', label: 'Walk through the house' },
    related: { slug: 'arunodaya-2', label: 'See the 2.0 design' },
    summary: 'A five-floor house on a 20×30 ft, east-facing site, built from its floor plans as a 3D model you can walk through in the browser. Open the gate, climb the stairs, ride the lift, switch the lights on.',
    problem: 'A floor plan does not show how a house will feel. From paper you cannot tell where the light falls, whether a passage is too tight or how much headroom is left on the stairs.',
    myRole: 'I planned the house: the Vastu layout, the floor plans for all five floors and the look of the front. Then I directed the 3D build, room by room.',
    built: [
      'Every floor from the plans: parking and cow shelter, hall, kitchen, pooja room, three bedrooms, gym and a roof terrace.',
      'More than 120 things to use: doors, lights, fans, taps, the TV, the gas stove, the balcony swing and a working glass lift.',
      'Day, evening and night. Switch the lamps off and only daylight or moonlight is left.',
      'A whole-house view that lifts the floors apart, with the size of each room and the Vastu reason for its place.',
      'Keyboard and mouse on a computer, thumbs on a phone. Nothing to install.',
    ],
    result: 'Walking through it showed two things the drawings had hidden: one flight of stairs leaves only 5 to 5.5 ft of headroom, and walls around the lift would leave a 1.5 ft passage on the 1st floor. Both are far cheaper to fix on a screen than in concrete.',
    quip: 'There is a glass lift inside. I rode it eleven times. For testing.',
  },
  {
    id: 'WORK-11',
    slug: 'arunodaya-2',
    title: 'Arunodaya Residence 2.0',
    tagline: 'The same 20×30 ft plot, planned again: home theatre, open kitchen, gym, and stairs that climb around the pooja room.',
    category: 'Personal',
    role: 'House plans and 3D walk-through',
    year: '2026',
    status: 'Live walk-through',
    stack: ['Three.js', 'WebGL', 'Baked lighting', '3D walk-through', 'Floor plans'],
    span: 6,
    hasRealPreview: true,
    accent: { bg: '#10262b', fg: '#f3c98b' },
    planet: 'europa',
    poster: 'video/arunodaya-2.jpg',
    videoMp4: 'video/arunodaya-2.mp4',
    videoWebm: 'video/arunodaya-2.webm',
    film: { poster: 'video/arunodaya-2-film.jpg', mp4: 'video/arunodaya-2-film.mp4', webm: 'video/arunodaya-2-film.webm' },
    screens: shots('arunodaya-2', [
      'The 1st floor with the floors above lifted away: living, dining, kitchen, theatre and pooja',
      'The stairs climb around the pooja room',
      'Looking down the open middle of the stairs. Daylight from the roof reaches the pooja',
      'The home theatre. The lights go down when the film starts',
      'Living, dining and open kitchen in one space',
      'The gym, with the balcony swing outside the glass',
      'The 2nd floor balcony at dusk, behind open arches',
      'The roof terrace at night',
    ]),
    source: 'Captured from the walk-through itself, running in the browser.',
    repoUrl: 'https://github.com/Nithinkumaru777/PORTFOLIO/tree/portfolio-rebuild/houses/arunodaya-2',
    demo: { path: 'house-2/', label: 'Walk through Arunodaya 2.0' },
    related: { slug: 'arunodaya', label: 'See the first design' },
    summary: 'The second design of the Arunodaya house. The plot and the ground floor stay the same, and the four floors above have new plans. Like the first design, you can walk through it in the browser.',
    problem: 'One design is hard to judge on its own. With two, a family can compare: which kitchen works better, which stairs are too tight, which floor feels brighter. Floor plans on paper do not answer that.',
    myRole: 'I drew the new plans for the 1st to 4th floors. Then I directed the 3D build, room by room.',
    built: [
      '1st floor: living, dining and open kitchen in one space, with a home theatre behind. Start the film and the lights go down.',
      'Stairs that climb around a 3 × 3 ft pooja room. The middle stays open up to a glass skylight on the roof, so daylight reaches the shrine.',
      '2nd and 3rd floors: a master bedroom with a dressing room, a gym across the full width of the house, two bedrooms with their own bathrooms, and open arched balconies.',
      'Rooftop: an open terrace with sofas, a utility room, the water tank and solar panels.',
      'About 140 things to use, from the gas stove and the exercise cycle to the lift. Day, evening and night, on a computer or a phone.',
    ],
    result: 'Placing the plans on the real plot showed what the drawing had hidden: the sizes written on them add up to more than 30 ft, so the gym comes out about 7 ft wide instead of 11½, and each flight of stairs only about 2 ft wide. That is easy to correct on paper and costly in concrete.',
    quip: 'It has its own home theatre. I watched the whole film. Twice. For testing.',
  },
  {
    id: 'WORK-03',
    slug: 'bluebirds-holidays',
    title: 'Bluebirds Holidays',
    tagline: 'Ad films and social creatives for a Bengaluru travel agency.',
    category: 'Client work',
    role: 'Direction, motion and editing',
    year: '2026',
    status: 'Client work',
    stack: ['Ad films', 'Motion graphics', 'Reels', 'Social creatives'],
    span: 4,
    hasRealPreview: false,
    accent: { bg: '#17140f', fg: '#f04e27' },
    planet: 'neptune',
    poster: 'video/bluebirds-holidays.jpg',
    screens: [],
    source: 'Preview coming: film stills are not in the workspace yet, so the image shows the formats delivered.',
    liveUrl: 'TODO: add links to the published reels',
    summary: 'Short commercial films and social cut-downs that sell a holiday package in the first two seconds.',
    problem: 'Template travel ads blend into the feed and bury the package, the price and the dates.',
    myRole: 'I directed, animated and edited every film and delivered each campaign in all its formats.',
    built: [
      'Vertical 9:16 films for Reels and Stories.',
      'Square and 4:5 cut-downs for the feed.',
      'Type and offers kept inside each platform\'s safe zone.',
    ],
    result: 'TODO: add reach or enquiry numbers from the client.',
    quip: 'Two seconds to make you want a holiday. I would go, but I live in a README.',
  },
  {
    id: 'WORK-04',
    slug: 'saakh',
    title: 'Saakh',
    tagline: 'AI loan-eligibility check that shows exactly which factors moved the decision.',
    category: 'College project',
    role: 'Full-stack build and ML model',
    year: '2026',
    status: 'Live demo',
    stack: ['TypeScript', 'Python', 'Machine learning', 'Explainable AI'],
    span: 4,
    hasRealPreview: true,
    accent: { bg: '#f6f6f3', fg: '#1a1a17' },
    planet: 'venus',
    poster: 'video/saakh.jpg',
    videoMp4: 'video/saakh.mp4',
    videoWebm: 'video/saakh.webm',
    screens: shots('saakh', ['Write the application as a sentence', 'The default estimate updates live on an A–E band', 'How a decision is made: rules, features, model, explanation']),
    source: 'Captured from the live demo at nithinkumaru777.github.io/saakh.',
    repoUrl: 'https://github.com/Nithinkumaru777/saakh',
    liveUrl: 'https://nithinkumaru777.github.io/saakh/',
    summary: 'Saakh reads a loan application, estimates the chance of default and explains the factors behind it.',
    problem: 'Applicants rarely learn why a loan was approved or declined, and reviewers get a score with no reasons.',
    myRole: 'I built the model and the whole interface for the AI for Finance course (CIA-2).',
    built: [
      'A fill-in-the-sentence application form: income, CIBIL score, amount and term.',
      'A live default-probability estimate on an A–E risk band.',
      'A breakdown of the factors that pushed the decision up or down.',
    ],
    result: 'Presented for AI for Finance (CIA-2). Live demo and source are public.',
    quip: 'It tells you WHY the loan said no. Explainable. Unlike my mood swings.',
  },
  {
    id: 'WORK-05',
    slug: 'meeting-action-log',
    title: 'Meeting Action Log',
    tagline: 'MERN app that turns meeting decisions into owners, due dates and a risk score.',
    category: 'College project',
    role: 'Full-stack MERN build',
    year: '2026',
    status: 'Live demo',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'TypeScript'],
    span: 4,
    hasRealPreview: true,
    accent: { bg: '#101d1c', fg: '#f2c94c' },
    planet: 'mercury',
    poster: 'video/meeting-action-log.jpg',
    videoMp4: 'video/meeting-action-log.mp4',
    videoWebm: 'video/meeting-action-log.webm',
    screens: shots('meeting-action-log', ['The meeting summary, written as a sentence you can edit', 'Execution risk: the chance a commitment slips', 'Owners, overdue escalation, profiles and live sync']),
    source: 'Captured from the live demo at nithinkumaru777.github.io/meeting-action-log.',
    repoUrl: 'https://github.com/Nithinkumaru777/meeting-action-log',
    liveUrl: 'https://nithinkumaru777.github.io/meeting-action-log/',
    summary: 'A decision ledger: every meeting decision gets an owner, a due date and an estimate of how likely it is to slip.',
    problem: 'Teams agree on next steps in a meeting and by Friday nobody remembers who owns what.',
    myRole: 'I built the full MERN stack: API, data model, React interface and the risk simulator.',
    built: [
      'Log decisions and action items per meeting, each with an owner and a due date.',
      'An execution-risk estimate you can play with by changing the inputs.',
      'Customer profiles and a live ledger of everything still open.',
    ],
    result: 'Completed for college coursework. Live demo and source are public.',
    quip: 'Who owns this task? Not me. I only own one antenna.',
  },
  {
    id: 'WORK-06',
    slug: 'cipherguard',
    title: 'CipherGuard',
    tagline: 'Passive analyzer that grades the cryptography of IPsec VPNs from mirrored traffic. Smart India Hackathon 2026.',
    category: 'Hackathon',
    role: 'Security engineering',
    year: '2026',
    status: 'SIH 2026 entry',
    stack: ['Python', 'IKEv2 / IPsec', 'Packet analysis', 'ML inference', 'FastAPI'],
    span: 6,
    hasRealPreview: true,
    accent: { bg: '#14212b', fg: '#e9edf0' },
    planet: 'jupiter',
    poster: 'video/cipherguard.jpg',
    videoMp4: 'video/cipherguard.mp4',
    videoWebm: 'video/cipherguard.webm',
    screens: shots('cipherguard', ['Posture grade for a sample capture: what was observed vs inferred', 'Every finding, critical to low, with its evidence', 'Post-quantum exposure and remediation notes']),
    source: 'Captured from CipherGuard\'s dashboard in static-demo mode: analyses pre-computed by the real pipeline on the bundled sample captures.',
    repoUrl: 'TODO: add the CipherGuard repo link if you make it public',
    summary: 'CipherGuard audits IPsec VPN gateways without keys or logins: it reads the handshake off mirrored traffic and grades the cryptography.',
    problem: 'An agency with hundreds of IPsec gateways needs to know which still negotiate broken crypto. Logging into each box needs credentials and change windows, and the answer goes stale.',
    myRole: 'Security engineering for our SIH 2026 entry (problem statement SIH26160, NTRO): parser, posture rules and dashboard.',
    built: [
      'Parses IKEv1/IKEv2 proposals in the clear: cipher, PRF, integrity, DH group.',
      'Infers the hidden ESP algorithms from packet arithmetic and labels every inference with a confidence.',
      'Grades each tunnel and exports an audit dossier.',
    ],
    result: 'Submitted to Smart India Hackathon 2026. TODO: add the official result.',
    quip: 'It reads VPN handshakes without the keys. Beep. Very sneaky. Very legal.',
  },
  {
    id: 'WORK-07',
    slug: 'nexus-optimize',
    title: 'Nexus Optimize & Mod',
    tagline: 'Windows app that tunes games, benchmarks FPS and manages mods with rollback.',
    category: 'Personal',
    role: 'Desktop engineering',
    year: '2026',
    status: 'v2.0 released',
    stack: ['Electron', 'Python', 'FastAPI', 'SQLite', 'PresentMon'],
    span: 6,
    hasRealPreview: true,
    accent: { bg: '#080a12', fg: '#4de8d4' },
    planet: 'uranus',
    poster: 'video/nexus-optimize.jpg',
    videoMp4: 'video/nexus-optimize.mp4',
    videoWebm: 'video/nexus-optimize.webm',
    screens: shots('nexus-optimize', ['System Resources: memory, video memory, CPU and the top processes', 'Benchmark Lab: record runs and compare them side by side', 'Optimizer: Autopilot, power plan, Process Assassin and manual fixes']),
    source: 'Captured from the app\'s real Electron interface running without its Python backend, so gauges and lists show no live data.',
    repoUrl: 'https://github.com/Nithinkumaru777/NexusOptimize',
    liveUrl: 'https://github.com/Nithinkumaru777/NexusOptimize/releases/latest',
    summary: 'One Windows app for PC gamers: performance tuning, FPS benchmarks, config snapshots and a mod manager that can find the mod that crashes your game.',
    problem: 'PC tweaks live in scattered .ini files and forum posts, and loose mod folders break after every patch.',
    myRole: 'I designed and built the Electron interface and the Python backend, and shipped the Windows installer.',
    built: [
      'Benchmark lab using PresentMon frame times, including 1% lows.',
      'Config time machine: snapshots and one-click rollback of game .ini files.',
      'Mod bisect: switches halves of your mod list on and off to find the crashing mod.',
      'Background-app throttling while a game runs, plus rolling save backups.',
    ],
    result: 'v2.0 released on GitHub with a Windows installer.',
    quip: 'It finds the mod that crashes your game by splitting the list in half. Binary search. My favourite.',
  },
  {
    id: 'WORK-08',
    slug: 'motion-index',
    title: 'Motion Index',
    tagline: 'My library of 254 web animations, each with live controls and the exact code it runs.',
    category: 'Personal',
    role: 'Design, motion and engineering',
    year: '2026',
    status: '254 animations',
    stack: ['Vite', 'TypeScript', 'GSAP', 'Lenis', 'Three.js', 'Shadow DOM'],
    span: 7,
    hasRealPreview: true,
    accent: { bg: '#17140f', fg: '#e8481f' },
    planet: 'saturn',
    poster: 'video/motion-index.jpg',
    videoMp4: 'video/motion-index.mp4',
    videoWebm: 'video/motion-index.webm',
    screens: shots('motion-index', ['The catalogue: 254 animations in 16 categories', 'Live specimens, each with replay and speed controls', 'Every specimen card links to its exact source']),
    source: 'Captured from the Motion Index repo running locally.',
    summary: 'A working catalogue of 254 framework-free web animations. Every one runs live, has controls and shows the exact code it runs on.',
    problem: 'I was rebuilding the same micro-interactions and scroll effects for every client, slightly differently each time.',
    myRole: 'Everything: design, the animations, the catalogue engine and the tests.',
    built: [
      '254 animations in 16 categories, each in its own Shadow DOM stage.',
      'Global speed, pause-all and reduced-motion testing.',
      'Build-time syntax highlighting, so the code you read is the code running.',
    ],
    result: '254 animations, all tested with Playwright. This portfolio is built on its tokens.',
    quip: '254 animations. I tried them all. My favourite is the one where I bounce.',
  },
  {
    id: 'WORK-09',
    slug: 'byte',
    title: 'Byte',
    tagline: 'A robot pet that lives in my GitHub profile README and gets fed by visitors.',
    category: 'Personal',
    role: 'Illustration, SVG animation and automation',
    year: '2026',
    status: 'Live on GitHub',
    stack: ['TypeScript', 'SVG animation', 'GitHub Actions'],
    span: 5,
    hasRealPreview: true,
    accent: { bg: '#0d1117', fg: '#d29a5a' },
    planet: 'moon',
    poster: 'video/byte.jpg',
    videoMp4: 'video/byte.mp4',
    videoWebm: 'video/byte.webm',
    screens: shots('byte', ['The profile README with Byte and his stats', 'Featured projects and live GitHub numbers', 'A playable game and a guestbook inside the README']),
    source: 'Captured from github.com/Nithinkumaru777.',
    repoUrl: 'https://github.com/Nithinkumaru777/Nithinkumaru777',
    liveUrl: 'https://github.com/Nithinkumaru777',
    summary: 'Byte is a programmatic SVG robot with moods and stats that lives on my GitHub profile and updates itself with GitHub Actions.',
    problem: 'GitHub profiles are walls of badges. I wanted mine to show how I think about playful interfaces.',
    myRole: 'I drew Byte, wrote the SVG engine and set up the automation.',
    built: [
      'One SVG character with moods, blinks and accessories, generated from code.',
      'Stats (happiness, energy, hunger) that change as people interact.',
      'A GitHub Action that redraws the README on a schedule.',
    ],
    result: 'Live on my GitHub profile.',
    quip: 'That is me! I live on his GitHub and level up when people visit.',
  },
];

export interface ServiceItem {
  id: string;
  iconKey: 'code' | 'chart' | 'sparkles' | 'phone' | 'video' | 'house';
  title: string;
  description: string;
  proof: string;
}

export const SERVICES: ServiceItem[] = [
  { id: 'SVC-01', iconKey: 'code', title: 'Websites', description: 'Fast business and booking sites that load on a cheap phone and turn visits into calls and enquiries.', proof: 'Driver Mitra Taxi' },
  { id: 'SVC-02', iconKey: 'chart', title: 'Dashboards and admin panels', description: 'Internal tools for dispatch, payments, reporting and follow-ups, so your team stops living in spreadsheets.', proof: 'Zygo Cabs, Meeting Action Log' },
  { id: 'SVC-03', iconKey: 'sparkles', title: 'AI tools', description: 'Practical AI on your own data: scoring, classification and assistants that explain their answers.', proof: 'Saakh, CipherGuard, CANDY' },
  { id: 'SVC-04', iconKey: 'phone', title: 'Apps', description: 'Customer and staff apps for Android, the web and Windows desktop that hold up on everyday hardware.', proof: 'Zygo Cabs, Nexus Optimize' },
  { id: 'SVC-05', iconKey: 'video', title: 'Ad films and creatives', description: 'Short commercial films, reels and social creatives cut to stop the scroll and say the offer clearly.', proof: 'Bluebirds Holidays' },
  { id: 'SVC-06', iconKey: 'house', title: '3D house walk-throughs', description: 'For builders and families: your floor plans as a house you can walk through in the browser before it is built.', proof: 'Arunodaya Residence, Arunodaya Residence 2.0' },
];

export interface ProcessStep {
  num: string;
  title: string;
  body: string;
}

export const PROCESS: ProcessStep[] = [
  { num: '01', title: 'Talk', body: 'A short call about what you need, who it is for and what done looks like. You get a written scope and a fixed price.' },
  { num: '02', title: 'Design', body: 'You see the screens before I build them, and we change them until they are right.' },
  { num: '03', title: 'Build', body: 'I build it with real data and send you a link to try every week.' },
  { num: '04', title: 'Launch and support', body: 'I put it live, check speed and search, and stay on for fixes and updates.' },
];

export const ABOUT = {
  heading: 'Hi, I\'m Nithin.',
  /** TODO: add a photo at public/img/nithin.jpg (square, at least 800 px) and set photo to 'img/nithin.jpg'. */
  photo: '',
  paragraphs: [
    'I\'m a college student and freelance developer in Bengaluru. I build websites, dashboards, AI tools and apps for local businesses, and I direct and edit their ad films.',
    'Most of my clients are small teams without a tech department, so I handle the whole thing: design, code, launch and the fixes after. I keep a library of 254 tested animations so every project moves well without starting from scratch.',
    'Outside client work I enter hackathons, build tools for PC gamers and make small games, including the one hidden on this site.',
  ],
  facts: [
    ['Based in', 'Bengaluru, India (IST)'],
    ['Works with', 'Small businesses, startups, agencies'],
    ['Stack', 'TypeScript, React, Astro, Node.js, Python, Three.js'],
  ] as [string, string][],
};

export const SKILLS = {
  primary: ['TypeScript', 'React', 'Astro', 'Node.js', 'Python', 'MongoDB', 'Three.js', 'GSAP', 'Electron'],
  secondary: ['UI design', 'Motion design', 'Dashboards', 'Mobile apps', 'Ad films', 'Playwright', 'SEO and performance', 'Accessibility'],
} as const;

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const TESTIMONIALS = {
  notice: 'Sample quotes. Real client quotes go here once approved.',
  items: [
    { quote: 'Sample: Nithin understood our drivers and built a site they actually use. Enquiries now come in on WhatsApp with the plan already chosen.', name: 'TODO: client name', role: 'Owner, Driver Mitra Taxi (sample)' },
    { quote: 'Sample: Clear scope, weekly links to try, and he stayed on after launch to fix the small things.', name: 'TODO: client name', role: 'Founder, Zygo Cabs (sample)' },
    { quote: 'Sample: The reels said the price and the dates in the first two seconds. That was the brief.', name: 'TODO: client name', role: 'Manager, Bluebirds Holidays (sample)' },
  ] as Testimonial[],
};

export const NOW_PAGE = {
  updated: 'December 2026',
  location: 'Bengaluru, India',
  intro: 'What I\'m focused on this month across client work, college and side projects.',
  blocks: [
    { label: 'Client work', title: 'Websites, dashboards and ad films', body: 'Shipping booking flows, internal dashboards and short commercial films for Bengaluru businesses.' },
    { label: 'Side projects', title: 'CANDY, the assistant on my PC', body: 'Teaching it to do more by itself, in English and Kannada. Next to it I keep adding to my 254-animation library.' },
    { label: 'College and hackathons', title: 'Coursework and SIH 2026', body: 'Computer science coursework, CipherGuard for Smart India Hackathon 2026, and applied AI projects.' },
    { label: 'Availability', title: 'Open for new projects', body: 'Taking on websites, dashboards, AI tools, apps and ad film packages. Use the contact form or WhatsApp.' },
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
  external?: boolean;
}

export const FUN_THINGS: FunItem[] = [
  {
    id: 'FUN-01', kind: 'game', title: 'BYTE: ONE SHOT',
    tagline: 'A three-stage pixel brawler set on Bengaluru streets at night. My robot Byte against glitch bugs and a boss called The Deadline.',
    meta: 'Browser game · keyboard, touch or gamepad',
    poster: 'video/byte-one-shot.jpg', videoMp4: 'video/byte-one-shot.mp4', videoWebm: 'video/byte-one-shot.webm',
    ctaLabel: 'Play it', href: './play/',
  },
  {
    id: 'FUN-02', kind: 'catalogue', title: 'Motion Index',
    tagline: '254 web animations with live controls and copy-ready code. This site runs on it.',
    meta: '254 animations · 16 categories',
    poster: 'video/motion-index.jpg', videoMp4: 'video/motion-index.mp4', videoWebm: 'video/motion-index.webm',
    ctaLabel: 'Read the case study', href: './work/motion-index/',
  },
  {
    id: 'FUN-03', kind: 'profile', title: 'Byte on GitHub',
    tagline: 'A robot pet that lives in my GitHub README and changes mood as people visit.',
    meta: 'SVG engine · GitHub Actions',
    poster: 'video/byte.jpg', videoMp4: 'video/byte.mp4', videoWebm: 'video/byte.webm',
    ctaLabel: 'Visit my GitHub', href: SITE.githubUrl, external: true,
  },
];

/**
 * Byte, Nithin's robot (from his GitHub README), as the site companion. Every line Byte says lives here.
 * Keep lines short (one breath). Facts about Nithin are NOT written here: Byte's answers are built from
 * SITE, HERO, ABOUT, SERVICES, PROCESS, SKILLS and PROJECTS above, so they stay true when those change.
 */
export const BUDDY = {
  name: 'Byte',
  greet: ['Beep boop! I\'m Byte. Click me, I know things about Nithin.', 'Psst. Got a question about Nithin? Click me.'],
  idle: ['Why did the robot cross the road? It was programmed to.', 'I run on coffee. Nithin\'s coffee. Long story.', 'Fun fact: my antenna is decorative. Do not tell anyone.'],
  pet: ['Beep! That tickles my circuits.', 'Mood: happy. Level up!', 'Again! Again!'],
  sleep: 'Zzz… low power mode…',
  wake: ['Beep! I was NOT asleep. I was defragmenting.', 'Rebooting… done. Hi!'],
  tips: [
    'Tip: hover a project card to watch the real thing move.',
    'Tip: press Ctrl K (⌘K on Mac) to jump anywhere.',
    'Tip: the 3D view uses real planet maps. Every planet is a project.',
    'Tip: two of these projects are whole houses. Walk in and try the lift.',
    'Tip: CANDY is an assistant that does his clicking. There is a film of it.',
    'Tip: I star in a game at /play. I am the hero. Obviously.',
  ],
  chat: {
    ask: 'Beep boop! I\'m Byte. What would you like to know about Nithin?',
    note: 'I answer from what is on this site, so I will not make things up.',
    placeholder: 'Ask about his work, skills or hiring him',
    suggestions: ['Who is Nithin?', 'Show me his projects', 'What can he build for me?', 'What does he work with?', 'How do I hire him?'],
    self: 'I\'m Byte, Nithin\'s robot. I live in his GitHub README, change mood as people visit, and star in his game. Here, I answer questions about him.',
    thanks: ['Anytime! Beep.', 'Happy to help. Mood: excellent.'],
    fallback: 'Beep… that one is not in my memory. I know about his projects, skills, services, how he works, and how to hire him.',
    more: 'Anything else you want to know?',
  },
};
