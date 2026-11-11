import React, { useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import {
  Cpu,
  Sparkles,
  ExternalLink,
  Eye,
  Terminal,
  Layers,
  Zap,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projectsData';
import { soundFx } from '../utils/audio';
import { triggerShockwave } from '../utils/shaderConfig';
import confetti from 'canvas-confetti';

interface DomainNode {
  id: string;
  title: string;
  subtitle: string;
  metric: string;
  color: string;
  snippet: string;
  repos: string[];
}

const DOMAINS: DomainNode[] = [
  {
    id: 'webgl-ai',
    title: 'WebGL & AI Synthesizers',
    subtitle: 'Three.js • Custom GLSL • LLM Pipelines',
    metric: '60 FPS GPU Shaders',
    color: '#38bdf8',
    snippet: 'gl_Position = projectionMatrix * modelViewMatrix * vec4(drifted, 1.0);',
    repos: ['repurpose-ai', 'jarvis-ai'],
  },
  {
    id: 'python-daemons',
    title: 'Python, FastAPI & Daemons',
    subtitle: 'FastAPI • Electron • PyQt • Telemetry',
    metric: '<12ms IPC Latency',
    color: '#3b82f6',
    snippet: '@app.post("/api/v2/optimize") async def run_kernel_boost():',
    repos: ['NexusOptimize', 'gitpulse-desktop', 'jarvis-ai'],
  },
  {
    id: 'chrome-mv3',
    title: 'Chrome MV3 & Automation',
    subtitle: 'DevTools Protocol • Service Workers • DOM',
    metric: 'Zero-Drop MV3 State',
    color: '#eab308',
    snippet: 'chrome.debugger.sendCommand({ tabId }, "Runtime.evaluate", params);',
    repos: ['ccbp-ghost-extension', 'gitpulse-desktop'],
  },
  {
    id: 'typescript-systems',
    title: 'TypeScript & Astro Systems',
    subtitle: 'Strict Type Safety • Astro • Reactive State',
    metric: '100% Type Coverage',
    color: '#ec4899',
    snippet: 'export type ClaimPipeline<T extends Policy> = Readonly<Verified<T>>;',
    repos: ['driver-mitra-taxi', 'careclaim'],
  },
  {
    id: 'fintech-logistics',
    title: 'Fintech & Fleet Engines',
    subtitle: 'Disbursement • Route Dispatch • Audit Logs',
    metric: 'Instant Settlement',
    color: '#10b981',
    snippet: 'await ledger.commitAtomicPayout({ driverId, routeHash, amount });',
    repos: ['fleetpay-app', 'driver-mitra-taxi'],
  },
  {
    id: 'enterprise-web',
    title: 'High-CWV Enterprise Web',
    subtitle: 'Core Web Vitals • Semantic SEO • UI/UX',
    metric: '99+ Lighthouse Score',
    color: '#a855f7',
    snippet: '<MotionConfig reducedMotion="user"><SynapseStage /></MotionConfig>',
    repos: ['arun-enterprises', 'careclaim', 'repurpose-ai'],
  },
];

interface TechConstellationProps {
  onInspectProject?: (project: ProjectItem) => void;
}

export const TechConstellation: React.FC<TechConstellationProps> = ({
  onInspectProject,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });

  const [activeDomainId, setActiveDomainId] = useState<string>('webgl-ai');
  const [hoveredRepoId, setHoveredRepoId] = useState<string | null>(null);

  const activeDomain =
    DOMAINS.find((d) => d.id === activeDomainId) || DOMAINS[0];

  const isEdgeActive = (domain: DomainNode, repoId: string) => {
    if (hoveredRepoId) {
      return repoId === hoveredRepoId && domain.repos.includes(repoId);
    }
    return domain.id === activeDomainId && domain.repos.includes(repoId);
  };

  const isRepoHighlighted = (repoId: string) => {
    if (hoveredRepoId) return repoId === hoveredRepoId;
    return activeDomain.repos.includes(repoId);
  };

  const handleLaunchRepo = (project: ProjectItem, e: React.MouseEvent) => {
    soundFx.playLaunch();
    triggerShockwave(e.clientX, e.clientY, 1.4);
    confetti({
      particleCount: 55,
      spread: 65,
      colors: ['#c9cfd8', '#8b7cff', '#5be2ee', '#ff4fd8'],
    });
    window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="constellation"
      ref={sectionRef}
      className="relative min-h-[85vh] flex flex-col justify-between rounded-[32px] sm:rounded-[40px] bg-carbon/55 my-6 border border-white/15 px-6 sm:px-12 lg:px-20 py-16 overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.75)]"
    >
      {/* Ambient Radial Aura */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[420px] rounded-full blur-[150px] opacity-20 transition-colors duration-700 -z-10"
        style={{ backgroundColor: activeDomain.color }}
      />

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-white/10">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#8a919c] flex items-center gap-2 mb-2">
            <Cpu className="w-3.5 h-3.5 text-signal" />
            <span>NEURAL ARCHITECTURE • SKILL GRAPH</span>
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Interactive <span className="text-spectrum">System Matrix</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-zinc-400">
          SELECT ANY DOMAIN OR REPO NODE TO TRACE NEURAL PATHWAYS
        </p>
      </div>

      {/* Main 3-Column Interactive Neural Graph (Desktop SVG Beams + Responsive Grid) */}
      <div className="relative my-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: 6 Core Engineering Domains */}
        <div className="lg:col-span-4 flex flex-col gap-3 z-20">
          {DOMAINS.map((domain) => {
            const isSelected = domain.id === activeDomainId;
            const isLinkedToHover =
              hoveredRepoId !== null && domain.repos.includes(hoveredRepoId);
            const highlighted = isSelected || isLinkedToHover;

            return (
              <button
                key={domain.id}
                type="button"
                onMouseEnter={() => {
                  soundFx.playHover();
                  setActiveDomainId(domain.id);
                }}
                onClick={(e) => {
                  soundFx.playClick();
                  setActiveDomainId(domain.id);
                  triggerShockwave(e.clientX, e.clientY, 1.2);
                }}
                data-cursor="TRACE ✦"
                className={`group text-left rounded-2xl border p-4 transition-all duration-300 cursor-pointer ${
                  highlighted
                    ? 'border-volt/80 bg-white/[0.12] shadow-[0_0_30px_rgba(139,124,255,0.22)] translate-x-1'
                    : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: domain.color,
                        boxShadow: highlighted
                          ? `0 0 12px ${domain.color}`
                          : 'none',
                      }}
                    />
                    <span className="font-display text-base font-bold text-white">
                      {domain.title}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-signal bg-signal/10 border border-signal/25 rounded-full px-2.5 py-0.5">
                    {domain.repos.length} repos
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-zinc-400 pl-5">
                  {domain.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Center Column: Dual-Stroke SVG Bezier Laser Router (Zero feGaussianBlur cost) */}
        <div className="hidden lg:flex lg:col-span-4 h-[520px] items-center justify-center relative z-10">
          <svg
            viewBox="0 0 400 520"
            className="w-full h-full overflow-visible"
            aria-hidden="true"
          >
            {DOMAINS.map((domain, dIdx) => {
              const y1 = 45 + dIdx * 86;
              return PROJECTS.map((proj, pIdx) => {
                if (!domain.repos.includes(proj.id)) return null;
                const y2 = 28 + pIdx * 58;
                const active = isEdgeActive(domain, proj.id);
                const dPath = `M 0 ${y1} C 190 ${y1}, 210 ${y2}, 400 ${y2}`;

                return (
                  <g key={`${domain.id}-${proj.id}`}>
                    {/* Outer Soft Glow Stroke (No SVG filter needed) */}
                    <path
                      d={dPath}
                      fill="none"
                      stroke={active ? domain.color : 'rgba(255,255,255,0.06)'}
                      strokeWidth={active ? 6 : 1}
                      strokeOpacity={active ? 0.24 : 0.4}
                      className="transition-all duration-300"
                    />
                    {/* Crisp Core Beam */}
                    <path
                      d={dPath}
                      fill="none"
                      stroke={active ? '#ffffff' : 'rgba(255,255,255,0.08)'}
                      strokeWidth={active ? 1.8 : 1}
                      strokeDasharray={active ? '8 6' : undefined}
                      className="transition-all duration-300"
                    >
                      {active && isInView && (
                        <animate
                          attributeName="stroke-dashoffset"
                          from="56"
                          to="0"
                          dur="1.2s"
                          repeatCount="indefinite"
                        />
                      )}
                    </path>
                  </g>
                );
              });
            })}
          </svg>

          {/* Center Floating Core Pill */}
          <div className="pointer-events-none absolute flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-black/75 px-4 py-2.5 backdrop-blur-xl shadow-[0_0_40px_rgba(139,124,255,0.3)]">
            <Sparkles className="w-4 h-4 text-volt mb-1" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-white font-bold">
              SYNAPSE BUS
            </span>
            <span className="font-mono text-[9px] text-signal">
              {activeDomain.metric}
            </span>
          </div>
        </div>

        {/* Right Column: All 9 Production GitHub Repositories */}
        <div className="lg:col-span-4 flex flex-col gap-2.5 z-20">
          {PROJECTS.map((proj) => {
            const active = isRepoHighlighted(proj.id);
            return (
              <div
                key={proj.id}
                onMouseEnter={() => {
                  soundFx.playHover();
                  setHoveredRepoId(proj.id);
                }}
                onMouseLeave={() => setHoveredRepoId(null)}
                onClick={(e) => handleLaunchRepo(proj, e)}
                data-cursor="OPEN REPO ↗"
                className={`group flex items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 transition-all duration-300 cursor-pointer ${
                  active
                    ? 'border-signal/80 bg-white/[0.13] shadow-[0_0_25px_rgba(91,226,238,0.2)] -translate-x-1'
                    : 'border-white/5 bg-white/[0.02] opacity-50 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: proj.languageColor }}
                  />
                  <div className="truncate">
                    <span className="font-display text-sm font-bold text-white block truncate">
                      {proj.title}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400 block truncate">
                      {proj.primaryLanguage} &bull; {proj.tagline}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {onInspectProject && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        soundFx.playClick();
                        onInspectProject(proj);
                      }}
                      className="rounded-full bg-white/10 hover:bg-volt/30 border border-white/15 px-2.5 py-1 font-mono text-[10px] text-white transition-colors cursor-pointer"
                      title={`Inspect ${proj.title}`}
                    >
                      <Eye className="w-3 h-3 text-signal" />
                    </button>
                  )}
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover:text-signal transition-colors" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Live Domain Code & Telemetry Bar */}
      <motion.div
        key={activeDomain.id}
        initial={{ opacity: 0.6, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-white/15 bg-black/55 px-5 py-4 backdrop-blur-xl font-mono text-xs"
      >
        <div className="flex items-center gap-3 overflow-x-auto">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-volt/20 border border-volt/40 px-2.5 py-1 text-[11px] text-white shrink-0">
            <Terminal className="w-3.5 h-3.5 text-signal" />
            <span>{activeDomain.title}</span>
          </span>
          <code className="text-zinc-300 text-[11px] whitespace-nowrap">
            {activeDomain.snippet}
          </code>
        </div>

        <div className="flex items-center gap-3 shrink-0 text-[11px] text-zinc-400">
          <Layers className="w-3.5 h-3.5 text-volt" />
          <span>Connected Modules:</span>
          <span className="text-signal font-bold">
            {activeDomain.repos.join(' • ')}
          </span>
          <Zap className="w-3.5 h-3.5 text-flare" />
        </div>
      </motion.div>
    </section>
  );
};
