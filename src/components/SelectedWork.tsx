import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
} from 'motion/react';
import { ExternalLink, Star, ChevronLeft, ChevronRight, Sparkles, Eye } from 'lucide-react';
import { GithubIcon } from './icons/GithubIcon';
import { PROJECTS } from '../data/projectsData';
import type { ProjectItem } from '../data/projectsData';
import { soundFx } from '../utils/audio';
import { useTilt } from '../hooks/useTilt';
import confetti from 'canvas-confetti';

interface SelectedWorkProps {
  onInspectProject?: (project: ProjectItem) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onInspectProject }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const N = PROJECTS.length;

  // Scroll-velocity kinetic skew for the giant background watermark
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 280, damping: 35 });
  const watermarkSkewX = useTransform(smoothVelocity, [-2000, 0, 2000], [-10, 0, 10]);

  // Holographic glare & subtle 3D tilt for the center CoverFlow card
  const activeProject = PROJECTS[activeIndex];
  const centerTilt = useTilt(7, activeProject.languageColor);

  // Auto-advance every 3s; keyed on activeIndex so any manual interaction resets the countdown
  useEffect(() => {
    if (isHovered || reduceMotion) return;
    const id = setTimeout(() => setActiveIndex((prev) => (prev + 1) % N), 3000);
    return () => clearTimeout(id);
  }, [activeIndex, isHovered, reduceMotion, N]);

  // Wheel scrub over the 3D stage rotates cards
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let lastStep = 0;
    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 4) return;
      e.preventDefault();
      const now = performance.now();
      if (now - lastStep < 420) return;
      lastStep = now;
      soundFx.playClick();
      setActiveIndex((prev) => (prev + (delta > 0 ? 1 : -1) + N) % N);
    };
    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [N]);

  const handleNext = () => {
    soundFx.playClick();
    setActiveIndex((prev) => (prev + 1) % N);
  };

  const handlePrev = () => {
    soundFx.playClick();
    setActiveIndex((prev) => (prev - 1 + N) % N);
  };

  const handleStageKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleCardClick(PROJECTS[activeIndex]);
    }
  };

  const handleCardClick = (project: ProjectItem) => {
    soundFx.playLaunch();
    confetti({
      particleCount: 65,
      spread: 70,
      colors: ['#c9cfd8', '#8b7cff', '#5be2ee', '#ff4fd8'],
    });
    window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="selected-work"
      className="relative min-h-screen flex flex-col justify-between rounded-[32px] sm:rounded-[40px] bg-carbon/55 my-6 border border-white/15 px-6 sm:px-12 lg:px-20 py-16 overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.75)]"
    >
      {/* Subtle Radial Aurora Glow inside CoverFlow Stage */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[420px] bg-volt/[0.11] rounded-full blur-[150px] -z-10" />
      {/* Kinetic Watermark with Scroll-Velocity Skew matching Frame 04 & 16 of Synapse */}
      <motion.div
        style={{ skewX: reduceMotion ? 0 : watermarkSkewX }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden opacity-[0.07]"
      >
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 26, ease: 'linear' }}
          className="whitespace-nowrap font-display text-[18vw] font-black uppercase text-white leading-none will-change-transform"
        >
          Design that ships • Full Stack • WebGL Shaders • Speed • Open Source • Design that ships •
        </motion.div>
      </motion.div>

      {/* Top Header matching Synapse */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 pb-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#8a919c] block mb-1">
            SELECTED WORK • 3D COVERFLOW
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Production <span className="text-spectrum">Repositories</span>
          </h2>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-block font-mono text-[11px] text-zinc-500 mr-1">
            {isHovered ? 'PAUSED' : 'AUTO-CYCLE 3S'}
          </span>
          <span className="font-mono text-xs text-zinc-300 mr-2 bg-white/5 border border-white/10 rounded-full px-3 py-1">
            {String(activeIndex + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
          </span>
          <button
            onClick={handlePrev}
            data-cursor="PREV"
            aria-label="Previous project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15 hover:border-volt/50 transition-all cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            data-cursor="NEXT"
            aria-label="Next project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15 hover:border-volt/50 transition-all cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3D CoverFlow Stage matching Frame 04 of Synapse */}
      <div
        ref={stageRef}
        tabIndex={0}
        onKeyDown={handleStageKeyDown}
        data-lenis-prevent
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          centerTilt.onMouseLeave();
        }}
        aria-label="3D CoverFlow repository showcase — use arrow keys or scroll wheel to rotate"
        className="relative z-10 w-full min-h-[500px] flex items-center justify-center [perspective:1400px] my-6 focus:outline-none"
      >
        <div className="relative w-full max-w-4xl h-[500px] flex items-center justify-center [transform-style:preserve-3d]">
          {PROJECTS.map((project, idx) => {
            let diff = idx - activeIndex;
            if (diff > N / 2) diff -= N;
            if (diff < -N / 2) diff += N;

            // Render up to |diff| <= 3 so cards entering/leaving at |diff| === 3 fade smoothly instead of popping
            if (Math.abs(diff) > 3) return null;

            const isCenter = diff === 0;
            const isParkedEdge = Math.abs(diff) > 2;
            const xOffset = diff * 310;
            const zOffset = isCenter ? 60 : -Math.abs(diff) * 165;
            const rotateY = isCenter ? 0 : diff > 0 ? -26 : 26;
            const scale = isCenter ? 1.06 : isParkedEdge ? 0.76 : 0.88;
            const opacity = isParkedEdge ? 0 : isCenter ? 1 : 0.62;
            const zIndex = 20 - Math.abs(diff);

            return (
              <motion.div
                key={project.id}
                ref={isCenter ? centerTilt.ref : undefined}
                initial={false}
                animate={{
                  x: xOffset,
                  z: zOffset,
                  rotateY,
                  scale,
                  opacity,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                onClick={() => (isCenter ? handleCardClick(project) : setActiveIndex(idx))}
                onMouseMove={isCenter ? centerTilt.onMouseMove : undefined}
                onMouseLeave={isCenter ? centerTilt.onMouseLeave : undefined}
                onMouseEnter={() => soundFx.playHover()}
                data-cursor={isCenter ? 'OPEN REPO ↗' : 'SELECT'}
                style={{
                  zIndex,
                  transformStyle: 'preserve-3d',
                  pointerEvents: isParkedEdge ? 'none' : 'auto',
                }}
                className={`group absolute w-[340px] sm:w-[420px] h-[460px] cursor-pointer rounded-[32px] border p-8 backdrop-blur-2xl transition-colors duration-300 flex flex-col justify-between select-none overflow-hidden ${
                  isCenter
                    ? 'border-volt/70 bg-gradient-to-b from-white/[0.16] via-white/[0.06] to-black/85 shadow-[0_25px_95px_rgba(139,124,255,0.28)]'
                    : 'border-white/10 bg-gradient-to-b from-white/[0.06] via-white/[0.02] to-black/60 shadow-xl'
                }`}
              >
                {/* Holographic Glare on Active Center Card */}
                {isCenter && (
                  <motion.div
                    style={{
                      background: centerTilt.glareBackground,
                      opacity: centerTilt.glareOpacity,
                    }}
                    className="pointer-events-none absolute inset-0 rounded-[32px] mix-blend-screen z-20"
                  />
                )}

                {/* Colored Atmospheric Aurora Orb inside card matching Frame 04 */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full blur-[70px] pointer-events-none transition-opacity duration-500"
                  style={{
                    background: project.languageColor,
                    opacity: isCenter ? 0.38 : 0.14,
                  }}
                />

                {/* Top Meta Bar */}
                <div className="relative z-10 flex items-center justify-between font-mono text-xs text-zinc-400 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shadow-sm"
                      style={{ backgroundColor: project.languageColor }}
                    />
                    <span className={isCenter ? 'text-volt font-bold' : 'text-white'}>
                      {project.primaryLanguage}
                    </span>
                  </div>
                  <span className="text-zinc-500 font-mono">0{idx + 1} // 2026</span>
                </div>

                {/* Card Center Content */}
                <div className="relative z-10 my-auto">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-sans text-xs text-mercury/85 font-medium">
                    {project.tagline}
                  </p>
                  <p className="mt-4 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mt-5 font-mono">
                    {project.topics.slice(0, 3).map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-[10px] text-zinc-300"
                      >
                        #{topic}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer with Direct Repo Launch */}
                <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-sans text-zinc-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5 text-white">
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </span>
                    {project.stars > 0 && (
                      <span className="flex items-center gap-1 text-yellow-300">
                        <Star className="w-3 h-3 text-yellow-400" />
                        <span>{project.stars}</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {isCenter && onInspectProject && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundFx.playClick();
                          onInspectProject(project);
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-volt/25 border border-white/15 hover:border-volt/50 px-2.5 py-1 text-[11px] font-mono text-white transition-all cursor-pointer"
                      >
                        <Eye className="w-3 h-3 text-signal" />
                        <span>Inspect</span>
                      </button>
                    )}
                    <div className="flex items-center gap-1 text-volt font-semibold group-hover:text-signal transition-colors">
                      <span>{isCenter ? 'Launch Repo ↗' : 'Select'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Interactive Progress Tabs + Action Button matching Frame 04 */}
      <div className="relative z-20 w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 font-mono text-xs text-zinc-400">
        <div className="flex items-center gap-2">
          {PROJECTS.map((proj, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={proj.id}
                onClick={() => {
                  soundFx.playClick();
                  setActiveIndex(i);
                }}
                className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'w-10 bg-white/15 shadow-[0_0_12px_rgba(139,124,255,0.4)]'
                    : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                title={`Jump to ${proj.title}`}
              >
                {isActive && (
                  <motion.span
                    key={`${activeIndex}-${isHovered ? 'paused' : 'running'}`}
                    initial={{ scaleX: isHovered ? 1 : 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: isHovered || reduceMotion ? 0.2 : 3,
                      ease: 'linear',
                    }}
                    className="block h-full w-full origin-left bg-gradient-to-r from-volt via-signal to-flare"
                  />
                )}
              </button>
            );
          })}
        </div>

        <a
          href="https://github.com/Nithinkumaru777?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => soundFx.playLaunch()}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-5 py-2 text-xs font-sans font-medium text-white transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-signal" />
          <span>Explore all {PROJECTS.length} repositories on GitHub &rarr;</span>
        </a>
      </div>
    </section>
  );
};
