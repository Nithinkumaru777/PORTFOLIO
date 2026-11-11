import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Star, Sparkles, Eye } from 'lucide-react';
import { GithubIcon } from './icons/GithubIcon';
import { PROJECTS } from '../data/projectsData';
import type { ProjectItem } from '../data/projectsData';
import { soundFx } from '../utils/audio';
import { useTilt } from '../hooks/useTilt';
import confetti from 'canvas-confetti';

interface TiltGalleryCardProps {
  project: ProjectItem;
  idx: number;
  onLaunch: (url: string) => void;
  onInspect?: (project: ProjectItem) => void;
}

const TiltGalleryCard: React.FC<TiltGalleryCardProps> = ({
  project,
  idx,
  onLaunch,
  onInspect,
}) => {
  const {
    ref,
    rotateX,
    rotateY,
    glareBackground,
    glareOpacity,
    onMouseMove,
    onMouseLeave,
  } = useTilt(10, project.languageColor);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onLaunch(project.githubUrl);
    }
  };

  return (
    <motion.div
      layout
      ref={ref}
      role="link"
      tabIndex={0}
      aria-label={`Open ${project.title} repository on GitHub`}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      onClick={() => onLaunch(project.githubUrl)}
      onKeyDown={handleKeyDown}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onMouseEnter={() => soundFx.playHover()}
      data-cursor="OPEN ↗"
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="group relative cursor-pointer rounded-[28px] border border-white/15 bg-gradient-to-b from-white/[0.11] via-white/[0.04] to-black/75 p-7 flex flex-col justify-between min-h-[350px] overflow-hidden transition-colors duration-300 hover:border-volt/60 hover:shadow-[0_20px_70px_rgba(91,226,238,0.18)] select-none focus:outline-none focus:ring-2 focus:ring-volt/60"
    >
      {/* Dynamic Holographic Foil Glare Layer */}
      <motion.div
        style={{ background: glareBackground, opacity: glareOpacity }}
        className="pointer-events-none absolute inset-0 rounded-[28px] mix-blend-screen z-20"
      />

      {/* Concentric Ripple Rings Shader effect on card matching Frame 14 */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-48 h-48 rounded-full border border-white/[0.05] group-hover:border-volt/25 transition-all duration-700 pointer-events-none group-hover:scale-125">
        <div className="absolute inset-4 rounded-full border border-white/[0.05] group-hover:border-signal/30 transition-all duration-700" />
        <div className="absolute inset-10 rounded-full border border-white/[0.06] group-hover:border-flare/40 transition-all duration-700" />
        <div
          className="absolute inset-16 rounded-full blur-xl opacity-25 group-hover:opacity-50 transition-all duration-700"
          style={{ backgroundColor: project.languageColor }}
        />
      </div>

      {/* Top Card Info */}
      <div
        style={{ transform: 'translateZ(20px)' }}
        className="relative z-10 flex items-center justify-between font-mono text-xs text-zinc-400"
      >
        <span className="rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-[11px] text-zinc-300 group-hover:border-volt/40 transition-colors">
          {String(idx + 1).padStart(2, '0')} &middot; {project.id}
        </span>
        <span className="flex items-center gap-1.5 text-zinc-400">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: project.languageColor }}
          />
          <span>2026</span>
        </span>
      </div>

      {/* Middle Project Title & Subtitle */}
      <div
        style={{ transform: 'translateZ(30px)' }}
        className="relative z-10 my-auto py-6"
      >
        <h3 className="font-display text-2xl font-bold text-white tracking-tight group-hover:text-spectrum transition-all">
          {project.title}
        </h3>
        <p className="mt-1 font-sans text-xs text-mercury/85 font-medium">
          {project.tagline}
        </p>
        <p className="mt-3 text-xs text-zinc-300 leading-relaxed font-sans line-clamp-2">
          {project.description}
        </p>

        {/* Topic Pills */}
        <div className="flex flex-wrap gap-1.5 mt-4 font-mono">
          {project.topics.slice(0, 3).map((topic) => (
            <span
              key={topic}
              className="rounded-full bg-black/40 border border-white/10 px-2 py-0.5 text-[10px] text-zinc-300 group-hover:border-white/20"
            >
              #{topic}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Card Bar */}
      <div
        style={{ transform: 'translateZ(22px)' }}
        className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-mono text-zinc-400"
      >
        <div className="flex items-center gap-2">
          <GithubIcon className="w-3.5 h-3.5 text-zinc-300" />
          <span className="text-zinc-200">{project.primaryLanguage}</span>
          {project.stars > 0 && (
            <span className="flex items-center gap-1 text-yellow-300 ml-1">
              <Star className="w-3 h-3 text-yellow-400" />
              <span>{project.stars}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {onInspect && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundFx.playClick();
                onInspect(project);
              }}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-volt/25 border border-white/15 hover:border-volt/50 px-2.5 py-1 text-[10px] font-mono text-white transition-all cursor-pointer"
              title="Inspect repository architecture & run sandbox diagnostics"
            >
              <Eye className="w-3 h-3 text-signal" />
              <span>Inspect</span>
            </button>
          )}
          <div className="flex items-center gap-1 text-white group-hover:text-signal font-sans font-semibold transition-colors">
            <span>Code</span>
            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

interface StudioGalleryProps {
  onInspectProject?: (project: ProjectItem) => void;
}

const LANGUAGES = ['All', 'Python', 'TypeScript', 'JavaScript', 'HTML'] as const;

export const StudioGallery: React.FC<StudioGalleryProps> = ({
  onInspectProject,
}) => {
  const [activeFilter, setActiveFilter] =
    useState<(typeof LANGUAGES)[number]>('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.primaryLanguage === activeFilter);
  }, [activeFilter]);

  const handleLaunch = (url: string) => {
    soundFx.playLaunch();
    confetti({
      particleCount: 55,
      spread: 65,
      colors: ['#c9cfd8', '#8b7cff', '#5be2ee', '#ff4fd8'],
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="gallery"
      className="relative min-h-[80vh] flex flex-col justify-between rounded-[32px] sm:rounded-[40px] bg-carbon/55 my-6 border border-white/15 px-6 sm:px-12 lg:px-20 py-16 overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.75)]"
    >
      {/* Top Header + Interactive Language Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#8a919c] flex items-center gap-2 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-volt" />
            <span>SELECTED WORK • STUDIO ARCHIVE ({filteredProjects.length})</span>
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Flagship Engineering <span className="text-spectrum">Artifacts</span>
          </h2>
        </div>

        {/* Interactive Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {LANGUAGES.map((lang) => {
            const active = activeFilter === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setActiveFilter(lang);
                }}
                className={`rounded-full px-4 py-1.5 transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                    : 'bg-white/5 border border-white/15 text-zinc-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Perspective Grid Stage matching Frame 14 */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-10 [perspective:1200px]"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <TiltGalleryCard
              key={project.id}
              project={project}
              idx={idx}
              onLaunch={handleLaunch}
              onInspect={onInspectProject}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
