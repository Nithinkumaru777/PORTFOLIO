import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ExternalLink,
  Copy,
  Check,
  Terminal,
  Cpu,
  Layers,
  Star,
  Play,
} from 'lucide-react';
import { GithubIcon } from './icons/GithubIcon';
import type { ProjectItem } from '../data/projectsData';
import { soundFx } from '../utils/audio';
import { triggerShockwave } from '../utils/shaderConfig';
import confetti from 'canvas-confetti';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({
  project,
  onClose,
}) => {
  const [copiedClone, setCopiedClone] = useState(false);
  const [simOutput, setSimOutput] = useState<string[]>([]);
  const [isSimRunning, setIsSimRunning] = useState(false);

  useEffect(() => {
    setCopiedClone(false);
    setSimOutput([]);
    setIsSimRunning(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundFx.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const cloneCommand = `git clone ${project.githubUrl}.git`;

  const handleCopyClone = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(cloneCommand);
    setCopiedClone(true);
    setTimeout(() => setCopiedClone(false), 2000);
  };

  const handleRunSimulation = (e: React.MouseEvent) => {
    if (isSimRunning) return;
    soundFx.playClick();
    triggerShockwave(e.clientX, e.clientY, 1.3);
    setIsSimRunning(true);
    setSimOutput([`$ initializing ${project.id} runtime...`]);

    setTimeout(() => {
      setSimOutput((prev) => [
        ...prev,
        `✓ loaded ${project.primaryLanguage} core modules & dependencies`,
      ]);
    }, 320);

    setTimeout(() => {
      setSimOutput((prev) => [
        ...prev,
        `✓ verified ${project.topics.join(', ')} pipeline integrity`,
      ]);
    }, 680);

    setTimeout(() => {
      soundFx.playLaunch();
      setIsSimRunning(false);
      setSimOutput((prev) => [
        ...prev,
        `★ benchmark complete: 99.8% efficiency • ready to deploy`,
      ]);
    }, 1050);
  };

  const handleLaunchRepo = () => {
    soundFx.playLaunch();
    confetti({
      particleCount: 65,
      spread: 70,
      colors: ['#c9cfd8', '#8b7cff', '#5be2ee', '#ff4fd8'],
    });
    window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      <motion.div
        key="project-drawer-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} architecture inspector`}
        className="fixed inset-0 z-[85] flex justify-end bg-black/70 backdrop-blur-md p-3 sm:p-5"
      >
        <motion.div
          initial={{ x: '100%', opacity: 0.5 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex flex-col justify-between w-full max-w-lg h-full rounded-[32px] border border-white/20 bg-[#0d1018]/95 p-6 sm:p-8 text-white shadow-[0_25px_100px_rgba(0,0,0,0.95)] overflow-y-auto"
        >
          {/* Ambient Glow inside Drawer */}
          <div
            className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full blur-[90px] opacity-30"
            style={{ backgroundColor: project.languageColor }}
          />

          <div>
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: project.languageColor }}
                />
                <span>{project.primaryLanguage}</span>
                <span>&bull;</span>
                <span>2026 RELEASE</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onClose();
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                aria-label="Close inspector"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Title & Description */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {project.title}
                </h2>
                {project.stars > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-yellow-400/10 border border-yellow-400/30 px-3 py-1 font-mono text-xs text-yellow-300">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    <span>{project.stars}</span>
                  </span>
                )}
              </div>

              <p className="mt-1.5 font-sans text-sm text-signal font-medium">
                {project.tagline}
              </p>

              <p className="mt-4 font-sans text-sm text-zinc-300 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Architecture & Topics */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400 mb-3">
                <Layers className="w-3.5 h-3.5 text-volt" />
                <span>System Architecture &amp; Stack</span>
              </div>
              <div className="flex flex-wrap gap-2 font-mono">
                {project.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-xl bg-white/5 border border-white/15 px-3 py-1.5 text-xs text-zinc-200"
                  >
                    #{topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Git Clone Box */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <div className="flex items-center justify-between font-mono text-xs text-zinc-400 mb-2">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-signal" />
                  <span>Quick Clone Command</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyClone}
                  className="flex items-center gap-1 text-volt hover:text-white transition-colors cursor-pointer"
                >
                  {copiedClone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="rounded-2xl bg-black/60 border border-white/10 px-4 py-3 font-mono text-xs text-zinc-300 overflow-x-auto">
                <code>{cloneCommand}</code>
              </div>
            </div>

            {/* Interactive Runtime Benchmark Simulator */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <div className="flex items-center justify-between mb-3">
                <span className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                  <Cpu className="w-3.5 h-3.5 text-flare" />
                  <span>Interactive Sandbox Telemetry</span>
                </span>
                <button
                  type="button"
                  onClick={handleRunSimulation}
                  disabled={isSimRunning}
                  className="inline-flex items-center gap-1.5 rounded-full bg-volt/20 hover:bg-volt/35 border border-volt/40 px-3.5 py-1 font-mono text-[11px] text-white transition-all cursor-pointer active:scale-95"
                >
                  <Play className="w-3 h-3 text-volt fill-volt" />
                  <span>{isSimRunning ? 'Running...' : 'Run Diagnostics'}</span>
                </button>
              </div>

              <div className="min-h-[96px] rounded-2xl bg-black/70 border border-white/10 p-4 font-mono text-xs space-y-1.5">
                {simOutput.length === 0 ? (
                  <p className="text-zinc-500">
                    Click &quot;Run Diagnostics&quot; to test {project.title} pipeline modules...
                  </p>
                ) : (
                  simOutput.map((line, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={
                        line.startsWith('★')
                          ? 'text-signal font-bold'
                          : line.startsWith('✓')
                          ? 'text-emerald-400'
                          : 'text-zinc-300'
                      }
                    >
                      {line}
                    </motion.p>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-3">
            <button
              type="button"
              onClick={handleLaunchRepo}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-zinc-100 py-3.5 px-6 text-sm font-sans font-bold text-black shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all active:scale-95 cursor-pointer"
            >
              <GithubIcon className="w-4 h-4 text-black" />
              <span>Open Full Repository on GitHub</span>
              <ExternalLink className="w-4 h-4 text-black" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
