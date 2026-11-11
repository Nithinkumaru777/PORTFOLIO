export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'All' | 'AI & 3D' | 'Systems & Tools' | 'Full Stack' | 'Automation';
  githubUrl: string;
  homepageUrl?: string;
  primaryLanguage: string;
  languageColor: string;
  topics: string[];
  stars: number;
  forks: number;
  featured: boolean;
  accentGradient: string;
}

export const GITHUB_USERNAME = "Nithinkumaru777";
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

export const PROJECTS: ProjectItem[] = [
  {
    id: "repurpose-ai",
    title: "Repurpose AI",
    tagline: "3D WebGL AI Content Synthesizer",
    description: "Futuristic AI content repurposing SPA featuring an interactive 3D WebGL shader hero. Intelligently transforms long-form transcripts into viral multi-platform social media posts and visuals.",
    category: "AI & 3D",
    githubUrl: "https://github.com/Nithinkumaru777/repurpose-ai",
    primaryLanguage: "Three.js / WebGL",
    languageColor: "#38bdf8",
    topics: ["Three.js", "WebGL", "TailwindCSS", "AI Engine", "Social Pipeline"],
    stars: 3,
    forks: 1,
    featured: true,
    accentGradient: "from-cyan-500/20 via-sky-500/10 to-transparent",
  },
  {
    id: "NexusOptimize",
    title: "Nexus Optimize v2.0",
    tagline: "System Accelerator & Mod Engine",
    description: "Next-generation game optimizer and mod orchestration suite engineered with high-throughput Python FastAPI backend and an interactive Electron UI with real-time hardware telemetry.",
    category: "Systems & Tools",
    githubUrl: "https://github.com/Nithinkumaru777/NexusOptimize",
    primaryLanguage: "Python / Electron",
    languageColor: "#3b82f6",
    topics: ["Python", "FastAPI", "Electron", "Performance", "Hardware Telemetry"],
    stars: 5,
    forks: 0,
    featured: true,
    accentGradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
  },
  {
    id: "gitpulse-desktop",
    title: "GitPulse Desktop",
    tagline: "Automated GitHub Pulse & Activity Monitor",
    description: "Native desktop companion application and automated GitHub activity orchestrator. Features local state caching, background task daemon, and real-time visualization of developer contribution graphs.",
    category: "Systems & Tools",
    githubUrl: "https://github.com/Nithinkumaru777/gitpulse-desktop",
    primaryLanguage: "Python",
    languageColor: "#f59e0b",
    topics: ["Python", "GitHub API", "PyQt", "Desktop Client", "Automation"],
    stars: 2,
    forks: 0,
    featured: true,
    accentGradient: "from-amber-500/20 via-orange-500/10 to-transparent",
  },
  {
    id: "driver-mitra-taxi",
    title: "Driver Mitra Fleet",
    tagline: "Enterprise Taxi & Fleet Management Platform",
    description: "Modern taxi dispatching and driver fleet orchestration system architected with Astro, TypeScript, and high-conversion editorial UI with instant route calculation and mobile dispatching.",
    category: "Full Stack",
    githubUrl: "https://github.com/Nithinkumaru777/driver-mitra-taxi",
    primaryLanguage: "Astro / TS",
    languageColor: "#ec4899",
    topics: ["Astro", "TypeScript", "Fleet Logistics", "Booking Engine", "TailwindCSS"],
    stars: 1,
    forks: 0,
    featured: true,
    accentGradient: "from-pink-500/20 via-rose-500/10 to-transparent",
  },
  {
    id: "ccbp-ghost-extension",
    title: "Ghost MV3 Automation Suite",
    tagline: "Chrome DevTools Protocol & DOM Engine",
    description: "Chrome Extension (Manifest V3) for advanced runtime debugging, DOM event emulation, and background service worker automation using Puppeteer and the Chrome Debugger API.",
    category: "Automation",
    githubUrl: "https://github.com/Nithinkumaru777/ccbp-ghost-extension",
    primaryLanguage: "JavaScript",
    languageColor: "#eab308",
    topics: ["Chrome MV3", "DevTools Protocol", "Puppeteer", "DOM Manipulation"],
    stars: 4,
    forks: 1,
    featured: true,
    accentGradient: "from-yellow-500/20 via-amber-500/10 to-transparent",
  },
  {
    id: "careclaim",
    title: "CareClaim Portal",
    tagline: "Healthcare Claims & Verification Pipeline",
    description: "Reactive healthcare claims processing platform with automated policy validation, status tracking, and end-to-end type safety across the complete clinical claims lifecycle.",
    category: "Full Stack",
    githubUrl: "https://github.com/Nithinkumaru777/careclaim",
    primaryLanguage: "TypeScript",
    languageColor: "#3178c6",
    topics: ["TypeScript", "Healthcare", "API Integration", "State Management"],
    stars: 1,
    forks: 0,
    featured: false,
    accentGradient: "from-indigo-500/20 via-sky-500/10 to-transparent",
  },
  {
    id: "fleetpay-app",
    title: "FleetPay Engine",
    tagline: "Logistics Payment Disbursement Engine",
    description: "High-throughput transit fee handling and driver payout platform tailored for enterprise logistics networks, featuring instantaneous settlement accounting and audit logs.",
    category: "Full Stack",
    githubUrl: "https://github.com/Nithinkumaru777/fleetpay-app",
    primaryLanguage: "JavaScript",
    languageColor: "#10b981",
    topics: ["Fintech", "Logistics", "Transactions", "Web Services"],
    stars: 1,
    forks: 0,
    featured: false,
    accentGradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
  },
  {
    id: "arun-enterprises",
    title: "Arun Enterprises",
    tagline: "Corporate Industrial Digital Platform",
    description: "High-conversion enterprise digital identity and product catalog for Arun Enterprises, optimized for peak Core Web Vitals, accessible semantic structure, and international indexing.",
    category: "Full Stack",
    githubUrl: "https://github.com/Nithinkumaru777/arun-enterprises",
    primaryLanguage: "HTML5 / CSS3",
    languageColor: "#6366f1",
    topics: ["Enterprise Web", "Responsive Design", "Performance", "SEO"],
    stars: 0,
    forks: 0,
    featured: false,
    accentGradient: "from-violet-500/20 via-purple-500/10 to-transparent",
  },
  {
    id: "jarvis-ai",
    title: "Jarvis Autonomous Assistant",
    tagline: "Local Voice & Systems Automation Daemon",
    description: "Context-aware AI system companion capable of executing OS actions, parsing speech streams, orchestrating desktop workflows, and interfacing with LLM inference endpoints.",
    category: "AI & 3D",
    githubUrl: "https://github.com/Nithinkumaru777/jarvis-ai",
    primaryLanguage: "Python",
    languageColor: "#a855f7",
    topics: ["Speech Recognition", "System Automation", "NLP", "Python"],
    stars: 2,
    forks: 0,
    featured: false,
    accentGradient: "from-purple-500/20 via-fuchsia-500/10 to-transparent",
  }
];

export const SKILL_TAGS = [
  { name: "TypeScript", level: "Advanced", category: "Languages" },
  { name: "React 19 / Next.js", level: "Expert", category: "Frontend" },
  { name: "Three.js & WebGL", level: "Intermediate", category: "Graphics" },
  { name: "Python / FastAPI", level: "Advanced", category: "Backend" },
  { name: "Astro", level: "Advanced", category: "Frontend" },
  { name: "Tailwind CSS v4", level: "Expert", category: "Styling" },
  { name: "Framer Motion", level: "Expert", category: "Animation" },
  { name: "Electron", level: "Advanced", category: "Desktop" },
  { name: "Puppeteer / MV3", level: "Advanced", category: "Automation" },
  { name: "Lenis Smooth Scroll", level: "Expert", category: "UX" },
  { name: "Git & CI/CD", level: "Advanced", category: "DevOps" },
  { name: "GLSL Shaders", level: "Intermediate", category: "Graphics" },
];
