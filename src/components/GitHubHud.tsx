import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, GitCommit, Copy, Check, Terminal } from 'lucide-react';
import { GithubIcon } from './icons/GithubIcon';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/audio';
import { triggerShockwave } from '../utils/shaderConfig';
import {
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  PROJECTS,
} from '../data/projectsData';

const HUD_FILTERS = [
  { id: 'all', label: 'All Commits', seed: 17 },
  { id: 'python', label: 'Python / FastAPI', seed: 29 },
  { id: 'webgl', label: 'WebGL / TypeScript', seed: 43 },
  { id: 'mv3', label: 'Chrome MV3', seed: 61 },
] as const;

export const GitHubHud: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [activeFilter, setActiveFilter] = useState<(typeof HUD_FILTERS)[number]>(
    HUD_FILTERS[0]
  );
  const [hoveredCell, setHoveredCell] = useState<{
    idx: number;
    commits: number;
    repo: string;
  } | null>(null);

  const days = 7;
  const weeks = 20;

  const contributionGrid = useMemo(() => {
    return Array.from({ length: weeks * days }, (_, i) => {
      const val =
        (i * activeFilter.seed + (i % 5) * 31 + activeFilter.seed) % 10;
      const level = val > 7 ? 3 : val > 4 ? 2 : val > 2 ? 1 : 0;
      const commits = level === 0 ? 0 : level * 3 + (i % 4);
      const repo = PROJECTS[i % PROJECTS.length].title;
      return { level, commits, repo };
    });
  }, [activeFilter]);

  const handleCopyProfile = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(GITHUB_PROFILE_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLaunchProfile = () => {
    soundFx.playLaunch();
    confetti({
      particleCount: 50,
      spread: 60,
      colors: ['#c9cfd8', '#8b7cff', '#5be2ee', '#ff4fd8'],
    });
    window.open(GITHUB_PROFILE_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="github-hud"
      className="relative max-w-7xl mx-auto px-6 sm:px-12 py-24 border-t border-white/5"
    >
      <div className="rounded-[36px] border border-white/15 bg-gradient-to-b from-white/[0.09] to-black/55 p-8 sm:p-12 backdrop-blur-2xl shadow-[0_20px_80px_rgba(46,8,84,0.45)]">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-10 border-b border-white/10">
          {/* User Profile Card */}
          <div className="flex items-center gap-5">
            <div className="relative group">
              <img
                src="https://avatars.githubusercontent.com/u/226448799?v=4"
                alt="Nithin Kumar U"
                className="w-20 h-20 rounded-2xl border-2 border-mercury/25 object-cover shadow-[0_0_30px_rgba(139,124,255,0.3)] transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-carbon border border-signal/60 text-signal">
                <GithubIcon className="w-3.5 h-3.5" />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-sans text-2xl sm:text-3xl font-black text-white">
                  Nithin Kumar U
                </h3>
                <span className="rounded-full bg-signal/[0.08] border border-signal/35 px-3 py-0.5 text-xs font-mono text-mercury">
                  @{GITHUB_USERNAME}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-zinc-400">
                Full-Stack Engineer • WebGL &amp; 3D • Chrome MV3 • FastAPI
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <button
              onClick={handleCopyProfile}
              onMouseEnter={() => soundFx.playHover()}
              data-cursor="COPY"
              className="flex-1 lg:flex-none flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs font-mono text-zinc-200 hover:border-signal/40 hover:bg-white/10 transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copied ? 'Copied URL!' : 'Copy Profile Link'}</span>
            </button>

            <button
              onClick={handleLaunchProfile}
              onMouseEnter={() => soundFx.playHover()}
              data-cursor="GITHUB ↗"
              className="flex-1 lg:flex-none flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-black hover:bg-zinc-200 shadow-[0_0_25px_rgba(255,255,255,0.3)] transition-all active:scale-95 cursor-pointer"
            >
              <GithubIcon className="w-4 h-4 text-black" />
              <span>Open Profile</span>
              <ExternalLink className="w-3.5 h-3.5 text-black" />
            </button>
          </div>
        </div>

        {/* Interactive Contribution Graph Visualization */}
        <div className="pt-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2 font-mono text-xs text-mercury">
              <GitCommit className="w-4 h-4 text-signal" />
              <span>Interactive GitHub Commit Pulse Matrix</span>
            </div>

            {/* Interactive Stack Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
              {HUD_FILTERS.map((f) => {
                const active = activeFilter.id === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={(e) => {
                      soundFx.playClick();
                      triggerShockwave(e.clientX, e.clientY, 0.9);
                      setActiveFilter(f);
                    }}
                    className={`rounded-full px-3 py-1 transition-all cursor-pointer ${
                      active
                        ? 'bg-volt text-black font-bold shadow-[0_0_15px_var(--color-volt)]'
                        : 'bg-white/5 border border-white/10 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Matrix Cells */}
          <div className="overflow-x-auto pb-2">
            <div className="grid grid-flow-col grid-rows-7 gap-1.5 min-w-[720px]">
              {contributionGrid.map((cell, idx) => {
                const colorClass =
                  cell.level === 3
                    ? 'bg-signal shadow-[0_0_8px_var(--color-signal)]'
                    : cell.level === 2
                    ? 'bg-volt/70'
                    : cell.level === 1
                    ? 'bg-signal/20 border border-signal/25'
                    : 'bg-white/[0.04] border border-white/5';

                return (
                  <motion.button
                    type="button"
                    key={`${activeFilter.id}-${idx}`}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2, delay: (idx % 20) * 0.008 }}
                    whileHover={{ scale: 1.5, zIndex: 10 }}
                    onMouseEnter={() => {
                      soundFx.playHover();
                      setHoveredCell({
                        idx,
                        commits: cell.commits,
                        repo: cell.repo,
                      });
                    }}
                    onClick={(e) => {
                      soundFx.playClick();
                      triggerShockwave(e.clientX, e.clientY, 1.3);
                    }}
                    className={`h-3.5 w-3.5 rounded-sm transition-colors duration-150 cursor-pointer focus:outline-none ${colorClass}`}
                    aria-label={`Day ${idx + 1}: ${cell.commits} commits`}
                  />
                );
              })}
            </div>
          </div>

          {/* Live Hovered Cell Telemetry Readout + Legend */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs text-zinc-400">
            <div className="flex items-center gap-2 text-zinc-300">
              <Terminal className="w-3.5 h-3.5 text-volt" />
              {hoveredCell ? (
                <span>
                  Day {hoveredCell.idx + 1} //{' '}
                  <strong className="text-signal">
                    {hoveredCell.commits} commits
                  </strong>{' '}
                  pushed to{' '}
                  <strong className="text-white">{hoveredCell.repo}</strong>{' '}
                  <span className="text-zinc-500">(click cell to pulse)</span>
                </span>
              ) : (
                <span>
                  Hover any matrix node to inspect telemetry &bull; Click any
                  node to fire a shockwave
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400">
              <span>Less</span>
              <span className="w-2.5 h-2.5 rounded-sm bg-white/5" />
              <span className="w-2.5 h-2.5 rounded-sm bg-signal/20" />
              <span className="w-2.5 h-2.5 rounded-sm bg-volt/70" />
              <span className="w-2.5 h-2.5 rounded-sm bg-signal" />
              <span>More</span>
            </div>
          </div>
        </div>

        {/* Quick Meta Stats Footer */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/10 pt-6 text-center">
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10">
            <span className="text-xl font-bold font-mono text-white">
              {PROJECTS.length}
            </span>
            <span className="block text-[11px] font-mono text-mercury/70 mt-0.5">
              Repositories
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10">
            <span className="text-xl font-bold font-mono text-signal">100%</span>
            <span className="block text-[11px] font-mono text-mercury/70 mt-0.5">
              Open Source
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10">
            <span className="text-xl font-bold font-mono text-emerald-300">
              Continuous
            </span>
            <span className="block text-[11px] font-mono text-mercury/70 mt-0.5">
              Activity Pulse
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10">
            <span className="text-xl font-bold font-mono text-mercury">
              FastAPI &amp; MV3
            </span>
            <span className="block text-[11px] font-mono text-mercury/70 mt-0.5">
              Primary Engines
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
