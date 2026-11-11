import React, { Suspense, lazy, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Sparkles, Orbit, Zap, Layers, Hexagon } from 'lucide-react';
import { GithubIcon } from './icons/GithubIcon';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/audio';
import { GITHUB_PROFILE_URL, PROJECTS } from '../data/projectsData';
import { MagneticButton } from './MagneticButton';
import { ScrambleText } from './ScrambleText';
import {
  shaderConfig,
  triggerShockwave,
  type StarShapeId,
} from '../utils/shaderConfig';

const ChromeStar = lazy(() =>
  import('./ChromeStar').then((m) => ({ default: m.ChromeStar }))
);

const SHAPE_MODES: { id: StarShapeId; label: string }[] = [
  { id: 0, label: '✦ Synapse Star' },
  { id: 1, label: '◎ Quantum Torus' },
  { id: 2, label: '❖ Hyper Crystal' },
];

export const Showcase: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [activeShape, setActiveShape] = useState<StarShapeId>(
    shaderConfig.starShape
  );
  const [isWireframe, setIsWireframe] = useState(shaderConfig.starWireframe);
  const [isHyperSpin, setIsHyperSpin] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const starOpacity = useTransform(
    scrollYProgress,
    [0.05, 0.25, 0.85, 0.98],
    [0.45, 1, 1, 0.45]
  );

  const handleLaunch = () => {
    soundFx.playLaunch();
    confetti({
      particleCount: 70,
      spread: 70,
      colors: ['#c9cfd8', '#8b7cff', '#5be2ee', '#ff4fd8'],
    });
    window.open(GITHUB_PROFILE_URL, '_blank', 'noopener,noreferrer');
  };

  const handleSelectShape = (shapeId: StarShapeId, e: React.MouseEvent) => {
    soundFx.playClick();
    shaderConfig.starShape = shapeId;
    setActiveShape(shapeId);
    triggerShockwave(e.clientX, e.clientY, 1.35);
  };

  const handleToggleWireframe = () => {
    soundFx.playClick();
    const next = !isWireframe;
    shaderConfig.starWireframe = next;
    setIsWireframe(next);
  };

  const handleToggleHyperSpin = () => {
    soundFx.playClick();
    const next = !isHyperSpin;
    shaderConfig.starSpinBoost = next ? 3.2 : 1.0;
    setIsHyperSpin(next);
  };

  const handleShockwave = (e: React.MouseEvent) => {
    soundFx.playLaunch();
    triggerShockwave(e.clientX, e.clientY, 1.85);
    confetti({
      particleCount: 40,
      spread: 80,
      origin: {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      },
      colors: ['#8b7cff', '#5be2ee', '#ff4fd8'],
    });
  };

  return (
    <section
      id="showcase"
      ref={containerRef}
      className="relative isolate min-h-[90vh] flex flex-col justify-center rounded-[32px] sm:rounded-[40px] bg-gradient-to-br from-ink/60 via-carbon/55 to-[#1a1e2c]/65 border border-white/15 px-6 sm:px-12 lg:px-20 py-20 overflow-hidden shadow-[0_20px_100px_rgba(0,0,0,0.75)] my-6"
    >
      {/* Subtle Architectural Grid Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_35%,transparent_100%)] -z-10" />

      {/* Volumetric Purple & Cyan Ambient Auras matching Frame 10 */}
      <div className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 w-[650px] h-[650px] bg-volt/[0.16] rounded-full blur-[150px] -z-10 animate-pulse" />
      <div className="pointer-events-none absolute bottom-10 left-1/4 w-[450px] h-[450px] bg-signal/[0.10] rounded-full blur-[130px] -z-10" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Build Beyond Every Limit Headline & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start text-left z-20">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/15 px-3.5 py-1 text-xs font-mono text-signal mb-6">
            <Sparkles className="w-3.5 h-3.5 text-volt" />
            <span>GPU MORPH-TARGET PBR LIQUID CHROME</span>
          </div>

          <h2 className="font-display text-5xl sm:text-7xl lg:text-[88px] font-extrabold text-white tracking-[-0.03em] leading-[0.92]">
            <ScrambleText text="Build" speed={600} /> <br />
            beyond <br />
            <span className="text-spectrum">every </span>
            <span className="text-spectrum">limit</span>
          </h2>

          <p className="mt-8 max-w-md text-base text-mercury/85 leading-relaxed font-sans font-normal">
            High-performance WebGL shaders, Chrome MV3 extensions with persistent state, and FastAPI microservices that scale under load. Drag the 3D sculpture to spin or morph its parametric geometry in real time.
          </p>

          {/* GPU Morph-Target Geometry Selector Pills */}
          <div className="mt-7 flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-zinc-400 flex items-center gap-1 mr-1">
              <Hexagon className="w-3.5 h-3.5 text-volt" />
              <span>Morph:</span>
            </span>
            {SHAPE_MODES.map((mode) => {
              const selected = activeShape === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={(e) => handleSelectShape(mode.id, e)}
                  className={`rounded-full px-3.5 py-1.5 transition-all cursor-pointer ${
                    selected
                      ? 'bg-gradient-to-r from-volt to-signal text-black font-bold shadow-[0_0_20px_rgba(91,226,238,0.4)]'
                      : 'bg-white/5 border border-white/15 text-zinc-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 font-sans">
            <MagneticButton
              onClick={handleLaunch}
              onMouseEnter={() => soundFx.playHover()}
              className="inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-zinc-100 px-7 py-3 text-sm font-semibold text-black transition-all shadow-[0_4px_30px_rgba(255,255,255,0.35)] active:scale-95 cursor-pointer"
            >
              <span>Explore GitHub Repos</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              onClick={() => {
                soundFx.playClick();
                document
                  .getElementById('selected-work')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              onMouseEnter={() => soundFx.playHover()}
              className="rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-all active:scale-95 cursor-pointer"
            >
              Jump to Projects
            </MagneticButton>
          </div>

          <p className="mt-6 text-xs text-mercury/70 font-mono flex items-center gap-2">
            <GithubIcon className="w-3.5 h-3.5" />
            <span>{PROJECTS.length} public repositories &bull; 100% open source</span>
          </p>
        </div>

        {/* Right Column: Giant Interactive 3D Liquid Chrome Star + Live Controls */}
        <motion.div
          style={{ opacity: starOpacity }}
          className="lg:col-span-6 flex flex-col items-center justify-center relative w-full h-[580px] sm:h-[680px] lg:h-[760px]"
        >
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center text-white/20 font-mono text-xs">
                Loading 3D Star...
              </div>
            }
          >
            <ChromeStar progress={scrollYProgress} />
          </Suspense>

          {/* Interactive 3D Sculpture Control Bar */}
          <div className="relative z-20 -mt-6 flex flex-wrap items-center justify-center gap-2 rounded-full bg-black/65 border border-white/15 px-3.5 py-2 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] font-mono text-[11px]">
            <button
              type="button"
              onClick={handleToggleWireframe}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 transition-all cursor-pointer ${
                isWireframe
                  ? 'bg-volt text-black font-bold shadow-[0_0_15px_var(--color-volt)]'
                  : 'bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Layers className="w-3 h-3" />
              <span>{isWireframe ? 'Mesh: Wireframe' : 'Mesh: Liquid Chrome'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleHyperSpin}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 transition-all cursor-pointer ${
                isHyperSpin
                  ? 'bg-signal text-black font-bold shadow-[0_0_15px_var(--color-signal)]'
                  : 'bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Orbit className="w-3 h-3" />
              <span>{isHyperSpin ? 'Overdrive: 3.2x' : 'Overdrive: 1x'}</span>
            </button>

            <button
              type="button"
              onClick={handleShockwave}
              className="flex items-center gap-1.5 rounded-full bg-flare/20 hover:bg-flare/35 border border-flare/40 text-white px-3 py-1 transition-all cursor-pointer active:scale-95"
            >
              <Zap className="w-3 h-3 text-flare" />
              <span>Shockwave</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
