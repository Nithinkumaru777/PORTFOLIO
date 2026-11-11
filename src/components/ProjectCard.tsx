import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ExternalLink, Star, GitFork, ArrowUpRight, Sparkles } from 'lucide-react';
import { GithubIcon } from './icons/GithubIcon';
import confetti from 'canvas-confetti';
import type { ProjectItem } from '../data/projectsData';
import { soundFx } from '../utils/audio';

interface ProjectCardProps {
  project: ProjectItem;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [, setIsHovered] = useState(false);

  // Mouse tilt coordinates (-0.5 to 0.5)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Specular reflection position (0% to 100%)
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  // Spring physics for buttery 3D tilt
  const springConfig = { damping: 18, stiffness: 180, mass: 0.6 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relativeX = (e.clientX - rect.left) / rect.width;
    const relativeY = (e.clientY - rect.top) / rect.height;

    x.set(relativeX - 0.5);
    y.set(relativeY - 0.5);
    setMousePos({ x: relativeX * 100, y: relativeY * 100 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    soundFx.playHover();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const handleRedirect = () => {
    soundFx.playLaunch();
    // Micro particle burst around the clicked card
    confetti({
      particleCount: 30,
      spread: 50,
      origin: {
        x: (cardRef.current?.getBoundingClientRect().left ?? window.innerWidth / 2) / window.innerWidth,
        y: (cardRef.current?.getBoundingClientRect().top ?? window.innerHeight / 2) / window.innerHeight,
      },
      colors: [project.languageColor, '#ffffff'],
    });

    // Immediate redirection to GitHub repository
    window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      layout
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleRedirect}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        // Per-project aura colour drives spotlight, border and glow
        '--aura': project.languageColor,
      } as React.CSSProperties & Record<'--aura', string>}
      data-cursor="VIEW REPO ↗"
      className="group relative cursor-pointer rounded-3xl border border-white/10 bg-[#0c0d14]/80 p-8 backdrop-blur-2xl transition-all duration-300 hover:border-[color-mix(in_oklab,var(--aura)_60%,transparent)] hover:shadow-[0_10px_50px_color-mix(in_oklab,var(--aura)_35%,transparent)] overflow-hidden flex flex-col justify-between"
    >
      {/* Specular Radial Spotlight Layer */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, color-mix(in oklab, var(--aura) 22%, transparent), transparent 40%)`,
        }}
      />

      {/* Ambient Gradient Glow at top of card */}
      <div
        className={`pointer-events-none absolute top-0 left-0 right-0 h-40 bg-gradient-to-b ${project.accentGradient} opacity-60 transition-opacity group-hover:opacity-100`}
      />

      {/* Content wrapper with 3D elevation */}
      <div style={{ transform: 'translateZ(30px)' }} className="relative z-10 flex flex-col gap-5">
        {/* Top Header: Category & GitHub Icon */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-mono text-zinc-300">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: project.languageColor }}
              />
              {project.primaryLanguage}
            </span>

            {project.featured && (
              <span className="flex items-center gap-1 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-2.5 py-1 text-[10px] font-mono font-semibold text-cyan-300">
                <Sparkles className="w-2.5 h-2.5 text-cyan-400" />
                FEATURED
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-zinc-400 transition-colors group-hover:text-[var(--aura)]">
            <GithubIcon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            <ArrowUpRight className="w-4 h-4 opacity-40 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        {/* Project Title & Tagline */}
        <div>
          <h3 className="font-sans text-2xl font-bold tracking-tight text-white group-hover:text-[color-mix(in_oklab,var(--aura)_40%,white)] transition-colors">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-cyan-400/80 font-medium">
            {project.tagline}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-zinc-400 font-normal">
          {project.description}
        </p>

        {/* Tech Topic Badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.topics.map((topic) => (
            <span
              key={topic}
              className="rounded-md border border-white/5 bg-white/[0.03] px-2.5 py-1 text-[10px] font-mono text-zinc-400 group-hover:border-[color-mix(in_oklab,var(--aura)_30%,transparent)] group-hover:text-zinc-200 transition-colors"
            >
              #{topic}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer: GitHub Stats & Direct Launch Button */}
      <div
        style={{ transform: 'translateZ(20px)' }}
        className="relative z-10 mt-8 flex items-center justify-between border-t border-white/5 pt-4 text-xs font-mono text-zinc-500"
      >
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 hover:text-yellow-300 transition-colors">
            <Star className="w-3.5 h-3.5 text-yellow-400/80" />
            <span>{project.stars}</span>
          </span>
          <span className="flex items-center gap-1.5 hover:text-zinc-300 transition-colors">
            <GitFork className="w-3.5 h-3.5" />
            <span>{project.forks}</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-cyan-400 font-semibold group-hover:underline">
          <span>Open Repo</span>
          <ExternalLink className="w-3 h-3" />
        </div>
      </div>
    </motion.div>
  );
};
