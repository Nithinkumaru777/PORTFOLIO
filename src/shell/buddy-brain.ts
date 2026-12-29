import { ABOUT, HERO, BUDDY, PROCESS, PROJECTS, SERVICES, SITE, SKILLS, type Project } from '../content';

/**
 * Byte's answers. No model, no network: questions are matched to topics and every answer is built
 * from content.ts, so Byte can only say what the site says.
 * shortcut: keyword matching, not language understanding. Upgrade to a real model behind a server-side
 * proxy (the API key must never ship to the browser) if visitors ask things this cannot route.
 */
export interface Reply {
  text: string;
  /** Paths are relative to the site root; the UI resolves them. */
  links?: { label: string; href: string }[];
  chips?: string[];
}

/** Only the text before a TODO marker in content.ts is ever said. */
const pub = (s: string) => s.split('TODO')[0].trim();
const hasEmail = !SITE.email.endsWith('@example.com');
const norm = (s: string) => ` ${s.toLowerCase().replace(/[^a-z0-9+#.\s]|\.(?=\s|$)/g, ' ').replace(/\s+/g, ' ')} `;
const has = (q: string, words: string[]) => words.some((w) => q.includes(` ${w} `) || (w.includes(' ') && q.includes(w)));
const pick = <T,>(xs: readonly T[]) => xs[Math.floor(Math.random() * xs.length)];
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);

/** Extra names people use for a project. */
const ALIASES: Record<string, string[]> = {
  cabmitra: ['cabmitra', 'cab mitra', 'driver mitra', 'taxi website', 'taxi site'],
  'zygo-cabs': ['zygo'],
  candy: ['candy', 'pc assistant', 'voice assistant', 'desktop assistant', 'ai assistant', 'jarvis'],
  arunodaya: ['arunodaya', 'first house', 'first design', 'first arunodaya'],
  // A question about "the house" is answered with the newest design; its reply links to the first one.
  'arunodaya-2': ['arunodaya 2.0', 'second house', 'second design', 'new house', '2.0', 'home theatre', 'home theater', 'house', 'houses', '3d house', 'vastu', 'duplex', 'floor plan', 'floor plans', 'walk through', 'walkthrough'],
  'bluebirds-holidays': ['bluebirds', 'bluebird', 'travel agency', 'ad film', 'ad films', 'reel', 'reels'],
  saakh: ['saakh', 'loan', 'credit risk'],
  'meeting-action-log': ['meeting action', 'meeting log', 'action log', 'meetings'],
  cipherguard: ['cipherguard', 'cipher guard', 'ipsec', 'vpn', 'hackathon', 'sih'],
  'nexus-optimize': ['nexus', 'optimizer', 'pc gaming', 'mods'],
  'motion-index': ['motion index', 'animation library', 'animations'],
  byte: ['byte', 'robot', 'github profile'],
};

const caseLink = (p: Project) => ({ label: `Open ${p.title}`, href: `work/${p.slug}/` });
const demoLink = (p: Project) => (p.demo ? [{ label: p.demo.label, href: p.demo.path }] : []);
const hireLink = { label: 'Start a project', href: '#contact' };

/** "My house", "our new villa", "my floor plans": they want the service, not the story of Arunodaya. */
const OWN_HOUSE = /\b(my|our) (\w+ ){0,2}(house|home(?! page)|villa|flat|apartment|floor plans?)\b/;

/** Every technology named on the site, with the projects that use it. */
const TECH = (() => {
  const map = new Map<string, Set<string>>();
  const add = (t: string, project?: string) => {
    const k = t.toLowerCase();
    if (!map.has(k)) map.set(k, new Set());
    if (project) map.get(k)!.add(project);
  };
  [...SKILLS.primary, ...SKILLS.secondary].forEach((t) => add(t));
  PROJECTS.forEach((p) => p.stack.forEach((t) => add(t, p.title)));
  return map;
})();

/** The longest name found in the question wins, so "Arunodaya Residence 2.0" is not answered with "Arunodaya Residence". */
function findProject(q: string): Project | undefined {
  let best: Project | undefined;
  let length = 0;
  for (const p of PROJECTS) {
    for (const name of [p.title.toLowerCase(), p.slug.replace(/-/g, ' '), ...(ALIASES[p.slug] ?? [])]) {
      if (name.length > length && has(q, [name])) [best, length] = [p, name.length];
    }
  }
  return best;
}

function findTech(q: string): [string, Set<string>] | undefined {
  // Longest names first so "tailwind css" wins over "css".
  return [...TECH.entries()].sort((a, b) => b[0].length - a[0].length).find(([t]) => has(q, [t, t.replace(/\.js$/, '')]));
}

function projectReply(p: Project): Reply {
  const built = p.built.map(pub).filter(Boolean).slice(0, 2);
  const result = pub(p.result);
  return {
    text: `${p.title} (${p.category.toLowerCase()}, ${p.year}): ${p.summary}${built.length ? ` He built: ${built.join(' ')}` : ''}${result ? ` Result: ${result}` : ''} ${p.quip}`,
    links: [
      ...demoLink(p),
      caseLink(p),
      ...(p.liveUrl && pub(p.liveUrl) ? [{ label: 'Live site', href: p.liveUrl }] : []),
      ...(p.related ? [{ label: p.related.label, href: `work/${p.related.slug}/` }] : []),
    ],
    chips: ['Show me his projects', 'How do I hire him?'],
  };
}

export function answer(raw: string): Reply {
  const q = norm(raw);
  if (!q.trim()) return { text: BUDDY.chat.ask, chips: BUDDY.chat.suggestions };

  // Questions about Byte itself come before "who is…".
  if (has(q, ['who are you', 'what are you', 'your name', 'are you a robot', 'are you ai', 'are you real'])) {
    return { text: BUDDY.chat.self, chips: ['Who is Nithin?'] };
  }
  if (has(q, ['thanks', 'thank you', 'thx', 'cool', 'nice', 'awesome', 'great'])) {
    return { text: `${pick(BUDDY.chat.thanks)} ${BUDDY.chat.more}`, chips: BUDDY.chat.suggestions.slice(1, 4) };
  }

  // Someone asking what it costs wants that answer, whatever project or technology they name.
  if (has(q, ['price', 'cost', 'costs', 'how much', 'rates', 'his rate', 'hourly rate', 'budget', 'charge', 'quote', 'expensive', 'he cheap', 'it cheap', 'fee'])) {
    return {
      text: `He doesn't publish rates: every project gets a fixed price after a short call. ${PROCESS[0].body}`,
      links: [hireLink],
      chips: ['How does he work?'],
    };
  }

  if (OWN_HOUSE.test(q)) {
    const service = SERVICES.find((s) => s.iconKey === 'house')!;
    const examples = service.proof.split(', ').map((title) => PROJECTS.find((p) => p.title === title)!);
    return {
      text: `Yes. ${service.description} Try the ones he made: ${list(examples.map((p) => p.title))}.`,
      links: [...examples.flatMap(demoLink), hireLink],
      chips: ['What does it cost?', 'How does he work?'],
    };
  }

  const project = findProject(q);
  if (project) return projectReply(project);

  const tech = findTech(q);
  if (tech) {
    const [name, used] = tech;
    const pretty = [...SKILLS.primary, ...SKILLS.secondary, ...PROJECTS.flatMap((p) => p.stack)].find((t) => t.toLowerCase() === name) ?? name;
    return {
      text: used.size
        ? `Yes, he works with ${pretty}. He used it in ${list([...used])}.`
        : `Yes, ${pretty} is in his toolkit.`,
      links: used.size ? [...used].slice(0, 2).map((title) => caseLink(PROJECTS.find((p) => p.title === title)!)) : undefined,
      chips: ['What does he work with?', 'How do I hire him?'],
    };
  }

  if (has(q, ['hire', 'contact', 'email', 'mail', 'reach', 'whatsapp', 'phone', 'call', 'available', 'availability', 'freelance', 'book', 'work together', 'work with him'])) {
    return {
      text: `${SITE.available ? 'Yes, he is taking new projects' : 'He is not taking new projects right now'} (${SITE.availabilityNote.toLowerCase()}). ${
        hasEmail ? `Email ${SITE.email}, or use` : 'Use'
      } the contact form: say what you need and by when. ${PROCESS[0].body}`,
      links: [hireLink],
      chips: ['How does he work?', 'What does it cost?'],
    };
  }
  if (has(q, ['process', 'how does he work', 'how he works', 'steps', 'timeline', 'how long', 'workflow', 'support', 'after launch'])) {
    return {
      text: PROCESS.map((s) => `${s.num} ${s.title}: ${s.body}`).join(' '),
      links: [{ label: 'See how he works', href: '#process' }, hireLink],
    };
  }
  if (has(q, ['build', 'service', 'services', 'offer', 'make', 'do for', 'website', 'websites', 'dashboard', 'dashboards', 'app', 'apps', 'ai', 'film', 'films', 'video'])) {
    return {
      text: `${SERVICES.map((s) => `${s.title}: ${s.description}`).join(' ')}`,
      links: [{ label: 'See services', href: '#services' }, hireLink],
      chips: ['Show me his projects', 'What does it cost?'],
    };
  }
  if (has(q, ['skill', 'skills', 'stack', 'tech', 'technology', 'technologies', 'language', 'languages', 'tools', 'know', 'use', 'work with', 'framework'])) {
    return {
      text: `Main stack: ${list([...SKILLS.primary])}. Also: ${list([...SKILLS.secondary])}.`,
      chips: ['Does he use React?', 'Show me his projects'],
    };
  }
  if (has(q, ['project', 'projects', 'portfolio', 'work', 'built', 'made', 'examples', 'clients', 'client'])) {
    const groups = [...new Set(PROJECTS.map((p) => p.category))].map(
      (c) => `${c}: ${list(PROJECTS.filter((p) => p.category === c).map((p) => p.title))}.`
    );
    return {
      text: `${groups.join(' ')} Ask me about any of them by name.`,
      links: [{ label: 'See all work', href: '#work' }],
      chips: ['Tell me about CipherGuard', 'Tell me about Driver Mitra Taxi', 'Tell me about Saakh'],
    };
  }
  if (has(q, ['where', 'location', 'based', 'city', 'country', 'india', 'bengaluru', 'bangalore', 'timezone', 'time zone'])) {
    return { text: `He's in ${SITE.location} (IST, UTC+5:30) and works with clients anywhere.`, chips: ['How do I hire him?'] };
  }
  if (has(q, ['game', 'games', 'fun', 'hobby', 'hobbies', 'play'])) {
    return {
      text: 'For fun he made BYTE: ONE SHOT, a pixel brawler on Bengaluru streets, plus a 254-animation library and a robot pet for his GitHub.',
      links: [{ label: 'Play the game', href: 'play/' }],
    };
  }
  if (has(q, ['joke', 'riddle', 'funny', 'bored'])) return { text: pick(BUDDY.idle) };
  if (has(q, ['who', 'about', 'nithin', 'him', 'he', 'himself', 'background', 'student', 'college', 'experience', 'tell me'])) {
    return {
      text: `${ABOUT.paragraphs[0]} ${HERO.sub}`,
      links: [{ label: 'Read about him', href: '#about' }],
      chips: ['Show me his projects', 'What does he work with?', 'How do I hire him?'],
    };
  }
  if (has(q, ['hi', 'hello', 'hey', 'annyeong', 'yo', 'namaste', 'hola'])) {
    return { text: BUDDY.chat.ask, chips: BUDDY.chat.suggestions };
  }
  return { text: BUDDY.chat.fallback, chips: BUDDY.chat.suggestions };
}
