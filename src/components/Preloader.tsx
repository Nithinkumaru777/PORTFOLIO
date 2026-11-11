import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'motion/react';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/audio';
import { getLenis } from '../hooks/useLenis';
import { Sparkles, Terminal, CheckCircle2, Cpu } from 'lucide-react';
import { PROJECTS } from '../data/projectsData';

interface PreloaderProps {
  onLaunchStart?: () => void;
  onComplete: () => void;
}

const BOOT_STEPS = [
  { threshold: 18, label: 'THREE.JS PBR SHADERS MOUNTED' },
  { threshold: 45, label: 'CHROME MV3 WORKERS PERSISTED' },
  { threshold: 72, label: 'FASTAPI TELEMETRY ENGINE OK' },
  { threshold: 95, label: `${PROJECTS.length} PRODUCTION REPOS INDEXED` },
];

export const Preloader: React.FC<PreloaderProps> = ({ onLaunchStart, onComplete }) => {
  const [isReady, setIsReady] = useState(false);
  const [isDismissing, setIsDismissing] = useState(false);
  const [activeStepCount, setActiveStepCount] = useState(0);

  const progress = useMotionValue(0);
  const rounded = useTransform(progress, (v) => Math.round(v));
  const ringOffset = useTransform(progress, [0, 100], [565, 0]);
  const barScaleX = useTransform(progress, [0, 100], [0, 1]);
  const percentTextRef = useRef<HTMLSpanElement>(null);

  const handleLaunch = useCallback(() => {
    if (isDismissing) return;
    setIsDismissing(true);
    onLaunchStart?.();
    soundFx.playBoot();

    // Radial quantum particle burst from center as shutters split
    confetti({
      particleCount: 75,
      spread: 110,
      startVelocity: 38,
      origin: { x: 0.5, y: 0.5 },
      colors: ['#c9cfd8', '#8b7cff', '#5be2ee', '#ff4fd8'],
    });

    const lenis = getLenis();
    if (lenis) lenis.start();

    // Notify parent once split-shutters finish opening
    setTimeout(() => {
      onComplete();
    }, 950);
  }, [isDismissing, onLaunchStart, onComplete]);

  useEffect(() => {
    const lenis = getLenis();
    if (lenis) lenis.stop();

    let lastStep = 0;
    const unsubscribe = rounded.on('change', (latest) => {
      if (percentTextRef.current) {
        percentTextRef.current.textContent = String(latest).padStart(2, '0');
      }
      const nextStepCount = BOOT_STEPS.filter((s) => latest >= s.threshold).length;
      if (nextStepCount !== lastStep) {
        lastStep = nextStepCount;
        setActiveStepCount(nextStepCount);
      }
    });

    const controls = animate(progress, 100, {
      duration: 1.75,
      ease: [0.16, 1, 0.3, 1],
      onComplete: () => {
        setIsReady(true);
      },
    });

    return () => {
      unsubscribe();
      controls.stop();
      if (lenis) lenis.start();
    };
  }, [progress, rounded]);

  // Allow Enter or Space key to launch once ready
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'Enter' || e.key === ' ') && isReady && !isDismissing) {
        e.preventDefault();
        handleLaunch();
      } else if (e.key === 'Escape' && !isDismissing) {
        handleLaunch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isReady, isDismissing, handleLaunch]);

  return (
    <AnimatePresence>
      {!isDismissing ? (
        <motion.div
          key="preloader-stage"
          initial={{ opacity: 1 }}
          exit={{ pointerEvents: 'none' }}
          className="fixed inset-0 z-[100] flex flex-col justify-between p-6 sm:p-12 text-white select-none overflow-hidden cursor-default"
        >
          {/* Top Split Shutter Panel */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{ y: '-102%' }}
            transition={{ duration: 0.88, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[#050608] border-b border-volt/30 z-0"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_0%,rgba(139,124,255,0.22),transparent)]" />
          </motion.div>

          {/* Bottom Split Shutter Panel */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{ y: '102%' }}
            transition={{ duration: 0.88, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#050608] border-t border-signal/30 z-0"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_100%,rgba(91,226,238,0.16),transparent)]" />
          </motion.div>

          {/* Center Laser Seam Flash on Exit */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            exit={{ scaleX: [0, 1.2, 1.5], opacity: [1, 1, 0] }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-transparent via-signal to-transparent shadow-[0_0_35px_#5be2ee] z-20"
          />

          {/* Top Bar */}
          <motion.div
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 flex items-center justify-between font-mono text-xs text-zinc-400"
          >
            <div className="flex items-center gap-2 text-volt font-bold">
              <span className="w-2 h-2 rounded-full bg-signal animate-ping" />
              <span>NITHIN KUMAR U // SYNAPSE OS v4.0</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-500">
              <Cpu className="w-3.5 h-3.5 text-volt" />
              <span>QUANTUM BOOT SEQUENCE</span>
            </div>
          </motion.div>

          {/* Center Stage: Orbital Ring + Huge Digital Counter & Interactive Enter Trigger */}
          <motion.div
            exit={{ scale: 0.9, opacity: 0, filter: 'blur(12px)' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-w-xl mx-auto w-full flex flex-col items-center text-center"
          >
            {/* Orbital SVG Gauge Ring + Counter */}
            <div className="relative flex items-center justify-center w-56 h-56 sm:w-64 sm:h-64 mb-6">
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 200 200">
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="2"
                />
                <motion.circle
                  cx="100"
                  cy="100"
                  r="90"
                  fill="none"
                  stroke="url(#preloaderGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="565"
                  style={{ strokeDashoffset: ringOffset }}
                />
                <defs>
                  <linearGradient id="preloaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--color-volt)" />
                    <stop offset="50%" stopColor="var(--color-signal)" />
                    <stop offset="100%" stopColor="var(--color-flare)" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Rotating Outer Dashed Ring */}
              <div className="pointer-events-none absolute inset-3 rounded-full border border-dashed border-white/10 animate-[spin_18s_linear_infinite]" />

              <div className="flex flex-col items-center">
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-volt shadow-[0_0_25px_rgba(139,124,255,0.3)]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="font-display text-6xl sm:text-7xl font-black text-white tracking-tighter leading-none">
                  <span ref={percentTextRef}>00</span>
                  <span className="text-volt text-3xl sm:text-4xl font-light ml-0.5">%</span>
                </div>
              </div>
            </div>

            <p className="font-mono text-xs sm:text-sm text-zinc-400 tracking-widest uppercase mb-6 flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-signal" />
              <span>
                {isReady ? 'ALL SYSTEMS ONLINE • READY FOR LAUNCH' : 'COMPILING WEBGL SHADERS • HYDRATING SYSTEM'}
              </span>
            </p>

            {/* Dynamic Status Badges */}
            <div className="w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-[11px] text-left mb-7">
              {BOOT_STEPS.map((step, i) => {
                const done = i < activeStepCount;
                return (
                  <div
                    key={step.label}
                    className={`flex items-center gap-2 border rounded-xl px-3 py-2 transition-all duration-300 ${
                      done
                        ? 'border-signal/40 bg-signal/[0.07] text-white shadow-[0_0_20px_rgba(91,226,238,0.1)]'
                        : 'border-white/5 bg-white/[0.02] text-zinc-600'
                    }`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${done ? 'text-signal' : 'text-zinc-700'}`} />
                    <span className="truncate">{step.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Enter Button */}
            <motion.button
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: isReady ? 1 : 0.45, y: isReady ? 0 : 8 }}
              transition={{ duration: 0.4 }}
              onClick={handleLaunch}
              disabled={!isReady}
              className={`group relative flex items-center gap-3 rounded-full px-9 py-4 text-sm font-sans font-bold transition-all duration-300 ${
                isReady
                  ? 'bg-white text-black shadow-[0_0_50px_rgba(255,255,255,0.6)] hover:scale-105 active:scale-95 cursor-pointer'
                  : 'bg-white/10 text-white/40 cursor-wait'
              }`}
            >
              <span>{isReady ? 'INITIALIZE SYSTEM' : 'BOOTING KERNEL...'}</span>
              <span className="font-mono text-xs group-hover:translate-x-1.5 transition-transform">&rarr;</span>
            </motion.button>
          </motion.div>

          {/* Bottom Bar: Laser Progress Strip */}
          <motion.div
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 w-full flex flex-col gap-3"
          >
            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                style={{ scaleX: barScaleX }}
                className="h-full w-full origin-left bg-gradient-to-r from-volt via-signal to-flare"
              />
            </div>
            <div className="flex items-center justify-between font-mono text-xs text-zinc-500">
              <span>PRESS [ENTER] OR CLICK TO UNLOCK AUDIO &amp; LAUNCH</span>
              <button
                onClick={handleLaunch}
                className="text-zinc-400 hover:text-white transition-colors cursor-pointer uppercase text-[10px] tracking-wider"
              >
                [ SKIP INTRO &rarr; ]
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
