import React, { useRef, useEffect, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useVelocity,
  useSpring,
  useReducedMotion,
  animate,
} from 'motion/react';
import { PROJECTS } from '../data/projectsData';
import { soundFx } from '../utils/audio';
import { triggerShockwave } from '../utils/shaderConfig';
import confetti from 'canvas-confetti';

interface CountUpMetricProps {
  target: number;
  prefix?: string;
  suffix?: string;
  active: boolean;
}

const CountUpMetric: React.FC<CountUpMetricProps> = ({
  target,
  prefix = '',
  suffix = '',
  active,
}) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setVal(Math.round(latest)),
    });
    return () => controls.stop();
  }, [active, target]);

  return (
    <span className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
      {prefix}
      {val}
      {suffix}
    </span>
  );
};

export const BeyondLimit: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const [pulseCount, setPulseCount] = useState(0);

  const { scrollYProgress, scrollY } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Scroll-velocity kinetic skew on the giant editorial display text
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 300, damping: 35 });
  const headlineSkewX = useTransform(smoothVelocity, [-2000, 0, 2000], [-8, 0, 8]);

  const textScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.95, 1, 1.05]);
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.35, 0.7, 0.95], [0.35, 1, 1, 0.35]);
  const starScale = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.8, 1.15, 0.8]);
  const starRotate = useTransform(scrollYProgress, [0, 1], [0, 135]);

  const handleStarClick = (e: React.MouseEvent) => {
    soundFx.playLaunch();
    setPulseCount((c) => c + 1);
    triggerShockwave(e.clientX, e.clientY, 1.85);
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    confetti({
      particleCount: 45,
      spread: 80,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: ['#c9cfd8', '#8b7cff', '#5be2ee', '#ff4fd8'],
    });
  };

  return (
    <section
      id="beyond"
      ref={containerRef}
      className="relative isolate min-h-[110vh] flex flex-col justify-between px-6 sm:px-12 lg:px-20 py-24 bg-ink/55 overflow-hidden rounded-[32px] sm:rounded-[40px] my-6 border border-white/15 shadow-[0_25px_90px_rgba(0,0,0,0.8)]"
    >
      {/* Central Volumetric Radial Glow matching Frame 06 */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-volt/[0.11] rounded-full blur-[140px] -z-10 animate-pulse" />

      {/* Top Left Giant Headline matching Frame 06: "Beyond" */}
      <motion.div
        style={{
          scale: textScale,
          opacity: textOpacity,
          skewX: reduceMotion ? 0 : headlineSkewX,
        }}
        className="relative z-10 max-w-4xl pt-4 origin-left"
      >
        <h2 className="font-display text-7xl sm:text-9xl lg:text-[140px] font-extrabold text-[#232836] tracking-[-0.04em] leading-none select-none transition-colors hover:text-volt/30">
          Beyond
        </h2>
      </motion.div>

      {/* Center Row: Central Glowing 4-Point Star + Right Stats Stack matching Frame 06 */}
      <div className="relative z-10 my-auto flex flex-col lg:flex-row items-center justify-between gap-12 w-full py-8">
        {/* Empty left spacer to center star */}
        <div className="hidden lg:block lg:w-1/4" />

        {/* Central Luminous 4-Point Star with Interactive Shockwave Ring */}
        <motion.button
          type="button"
          onClick={handleStarClick}
          onMouseEnter={() => soundFx.playHover()}
          data-cursor="PULSE ✦"
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.92 }}
          style={{ scale: starScale, rotate: starRotate }}
          aria-label="Trigger quantum star pulse"
          className="relative flex items-center justify-center cursor-pointer focus:outline-none group"
        >
          {/* Outer halo ring */}
          <div className="absolute w-48 h-48 rounded-full bg-signal/15 blur-xl group-hover:bg-volt/30 transition-colors animate-pulse" />

          {/* Expanding Shockwave Ring on Click */}
          <motion.span
            key={pulseCount}
            initial={{ scale: 0.6, opacity: pulseCount > 0 ? 0.9 : 0 }}
            animate={{ scale: 2.4, opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="pointer-events-none absolute w-40 h-40 rounded-full border-2 border-signal"
          />

          {/* SVG 4-Point Star matching Frame 06 */}
          <svg
            className="w-48 h-48 sm:w-64 sm:h-64 text-white drop-shadow-[0_0_45px_rgba(255,255,255,0.95)] group-hover:drop-shadow-[0_0_65px_rgba(91,226,238,1)] transition-all"
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            <path d="M50 0 C 49 32, 32 49, 0 50 C 32 51, 49 68, 50 100 C 51 68, 68 51, 100 50 C 68 49, 51 32, 50 0 Z" />
          </svg>
        </motion.button>

        {/* Right Side Stats Stack matching Frame 06 */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:w-1/4 flex flex-col items-center lg:items-end gap-8 text-right font-sans"
        >
          <div>
            <CountUpMetric target={45} prefix="<" suffix="ms" active={isInView} />
            <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a919c] mt-1">
              FIRST FRAME RENDER
            </span>
          </div>

          <div>
            <CountUpMetric target={120} suffix="k+" active={isInView} />
            <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a919c] mt-1">
              ACTIVE GLSL PARTICLES
            </span>
          </div>

          <div>
            <CountUpMetric target={PROJECTS.length} active={isInView} />
            <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a919c] mt-1">
              PRODUCTION REPOSITORIES
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Row: Editorial Manifesto on Left, "every limit" on Right matching Frame 06 */}
      <div className="relative z-10 flex flex-col lg:flex-row items-end justify-between gap-12 pb-6">
        {/* Editorial Manifesto */}
        <div className="max-w-md text-left font-sans">
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
            I'm <span className="text-white font-medium">Nithin Kumar U</span>, a full-stack engineer building high-performance WebGL systems, resilient Chrome MV3 extensions, and FastAPI backends that stay fast under load.
          </p>
          <p className="mt-4 text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
            Every repository I write is open source. Fork it, benchmark it, break it. The code below is the proof.
          </p>
        </div>

        {/* Bottom Right Giant Headline: "every limit" */}
        <motion.div
          style={{
            scale: textScale,
            opacity: textOpacity,
            skewX: reduceMotion ? 0 : headlineSkewX,
          }}
          className="text-right origin-right"
        >
          <h2 className="font-display text-7xl sm:text-9xl lg:text-[140px] font-extrabold text-[#232836] tracking-[-0.04em] leading-none select-none transition-colors hover:text-signal/30">
            every limit
          </h2>
        </motion.div>
      </div>
    </section>
  );
};
