import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Command, Terminal } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/audio';
import { GITHUB_PROFILE_URL, PROJECTS } from '../data/projectsData';
import { setTheme, THEMES } from '../utils/theme';
import type { Theme } from '../utils/theme';
import { MagneticButton } from './MagneticButton';
import { ScrambleText } from './ScrambleText';
import { useTilt } from '../hooks/useTilt';

interface HeroProps {
  booted?: boolean;
  onOpenCommandPalette?: () => void;
}

const QUICK_COMMANDS = [
  { label: 'git push', cmd: 'git push origin main' },
  { label: 'repurpose-ai', cmd: 'open repurpose-ai' },
  { label: 'theme:cyberpunk', cmd: 'theme cyberpunk' },
  { label: 'sudo hire', cmd: 'sudo hire' },
];

export const Hero: React.FC<HeroProps> = ({ booted = true, onOpenCommandPalette }) => {
  const [queryText, setQueryText] = useState('git push origin main');
  const [isAssembled, setIsAssembled] = useState(true);
  const [terminalLog, setTerminalLog] = useState('Build passed • 9 repos synced to GitHub');

  const cardTilt = useTilt(7, '#8b7cff');

  const executeTerminalCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    soundFx.playClick();
    setIsAssembled(false);

    setTimeout(() => {
      setIsAssembled(true);
      soundFx.playLaunch();

      if (cmd.startsWith('theme ')) {
        const requested = cmd.replace('theme ', '').trim() as Theme;
        if (THEMES.includes(requested)) {
          setTheme(requested);
          setTerminalLog(`Switched palette → ${requested.toUpperCase()}`);
          return;
        }
      }

      if (cmd.includes('hire')) {
        confetti({
          particleCount: 95,
          spread: 90,
          origin: { y: 0.6 },
          colors: ['#c9cfd8', '#8b7cff', '#5be2ee', '#ff4fd8'],
        });
        setTerminalLog('Opening GitHub profile // Nithinkumaru777');
        window.open(GITHUB_PROFILE_URL, '_blank', 'noopener,noreferrer');
        return;
      }

      const matchedRepo = PROJECTS.find(
        (p) =>
          cmd.includes(p.id.toLowerCase()) ||
          cmd.includes(p.title.toLowerCase())
      );
      if (matchedRepo) {
        setTerminalLog(`Launched repo → ${matchedRepo.title}`);
        window.open(matchedRepo.githubUrl, '_blank', 'noopener,noreferrer');
        return;
      }

      confetti({
        particleCount: 45,
        spread: 60,
        origin: { x: 0.75, y: 0.55 },
        colors: ['#8b7cff', '#5be2ee', '#ff4fd8'],
      });
      setTerminalLog(`Executed "${rawCmd}" • exit code 0`);
    }, 380);
  };

  const handleQuery = (e: React.FormEvent) => {
    e.preventDefault();
    executeTerminalCommand(queryText);
  };

  const handleLaunchGitHub = () => {
    soundFx.playLaunch();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#c9cfd8', '#8b7cff', '#5be2ee', '#ff4fd8'],
    });
    window.open(GITHUB_PROFILE_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="hero"
      className="relative isolate min-h-screen flex flex-col justify-center rounded-[32px] sm:rounded-[40px] bg-gradient-to-br from-[#1a1e2c]/65 via-carbon/55 to-ink/65 border border-white/15 px-6 sm:px-12 lg:px-20 pt-28 pb-16 overflow-hidden shadow-[0_20px_100px_rgba(0,0,0,0.7)]"
    >
      {/* Subtle Architectural Grid Mesh so WebGL Starfield & Constellation shine through */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_40%,transparent_100%)] -z-10" />

      {/* Volumetric Atmospheric Glow Blobs (Volt + Signal + Flare) */}
      <div className="pointer-events-none absolute -top-20 -left-20 w-[600px] h-[600px] bg-volt/[0.18] rounded-full blur-[140px] -z-10" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-signal/[0.10] rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="pointer-events-none absolute -bottom-32 right-0 w-[520px] h-[520px] bg-flare/[0.12] rounded-full blur-[140px] -z-10" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Synchronized Post-Boot Typography & Magnetic Actions */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={booted ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Main Display Headline with Kinetic Scramble triggered on boot */}
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[84px] font-extrabold tracking-[-0.03em] leading-[0.94] text-white">
            <ScrambleText
              key={booted ? 'booted' : 'standby'}
              text="Full-stack code,"
              speed={950}
            />{' '}
            <br />
            <span className="text-spectrum">rendered in 3D</span>
          </h1>

          {/* Subtitle in Inter */}
          <p className="mt-8 max-w-md text-base sm:text-lg text-mercury/85 leading-relaxed font-sans font-normal">
            I'm <span className="text-white font-medium">Nithin Kumar U</span>, a full-stack engineer building WebGL interfaces, Chrome MV3 extensions and FastAPI backends. Every project here is open source.
          </p>

          {/* Action Buttons with Magnetic Cursor Physics */}
          <div className="mt-10 flex flex-wrap items-center gap-3.5 font-sans">
            <MagneticButton
              onClick={() => {
                soundFx.playClick();
                document.getElementById('selected-work')?.scrollIntoView({ behavior: 'smooth' });
              }}
              onMouseEnter={() => soundFx.playHover()}
              className="rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 px-7 py-3 text-sm font-medium text-white backdrop-blur-md transition-all active:scale-95 cursor-pointer"
            >
              See my work
            </MagneticButton>

            <MagneticButton
              onClick={handleLaunchGitHub}
              onMouseEnter={() => soundFx.playHover()}
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-zinc-100 px-7 py-3 text-sm font-semibold text-black transition-all shadow-[0_4px_25px_rgba(255,255,255,0.3)] active:scale-95 cursor-pointer"
            >
              <span>View GitHub</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onOpenCommandPalette();
                }}
                onMouseEnter={() => soundFx.playHover()}
                className="inline-flex items-center gap-2 rounded-full bg-black/40 hover:bg-white/10 border border-white/15 px-4 py-3 text-xs font-mono text-zinc-300 hover:text-white transition-all cursor-pointer"
                title="Open Interactive Command Palette (Ctrl+K)"
              >
                <Command className="w-3.5 h-3.5 text-volt" />
                <span>Ctrl+K</span>
              </button>
            )}
          </div>

          {/* Social Proof Pill matching Frame 01 */}
          <div className="mt-12 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md">
            <div className="flex -space-x-2">
              <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-volt to-carbon border-2 border-carbon" />
              <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-signal to-carbon border-2 border-carbon" />
              <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-flare to-zinc-700 border-2 border-carbon" />
              <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-mercury to-zinc-900 border-2 border-carbon" />
            </div>
            <span className="text-xs font-sans text-mercury/80 font-medium">
              {PROJECTS.length} open-source repos &bull; Python, TypeScript, Three.js
            </span>
          </div>
        </motion.div>

        {/* Right Column: Signature Synapse Live Session Card with 3D Holographic Tilt */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 32 }}
          animate={booted ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 32 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center lg:items-end w-full [perspective:1200px]"
        >
          <motion.div
            ref={cardTilt.ref}
            onMouseMove={cardTilt.onMouseMove}
            onMouseLeave={cardTilt.onMouseLeave}
            style={{
              rotateX: cardTilt.rotateX,
              rotateY: cardTilt.rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative w-full max-w-[390px] rounded-[32px] border border-white/20 bg-gradient-to-b from-white/[0.14] via-white/[0.05] to-black/65 p-6 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            {/* Dynamic Holographic Glare Layer */}
            <motion.div
              style={{
                background: cardTilt.glareBackground,
                opacity: cardTilt.glareOpacity,
              }}
              className="pointer-events-none absolute inset-0 rounded-[32px] mix-blend-screen z-20"
            />

            {/* Top Bar: ✦ Live session + ● LIVE */}
            <div className="relative z-10 flex items-center justify-between pb-4 font-sans">
              <div className="flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs text-white">
                <span className="text-volt text-sm">✦</span>
                <span className="font-medium">Now shipping</span>
              </div>

              <div className="flex items-center gap-1.5 rounded-full bg-black/40 border border-white/15 px-2.5 py-0.5 text-[11px] text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse" />
                <span className="font-semibold tracking-wider text-[10px]">LIVE SHELL</span>
              </div>
            </div>

            {/* Glowing Atmospheric Aura inside card */}
            <div className="relative z-10 my-5 h-32 flex flex-col items-center justify-center">
              <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-volt via-signal to-flare blur-3xl opacity-45 animate-pulse" />
              <div className="absolute flex items-center gap-1.5 font-mono text-[11px] text-zinc-300 bg-black/45 border border-white/10 rounded-full px-3 py-1 backdrop-blur-md">
                <Terminal className="w-3 h-3 text-signal" />
                <span>nithin@synapse:~#</span>
              </div>
            </div>

            {/* Interactive Quick-Command Chips */}
            <div className="relative z-10 flex flex-wrap gap-1.5 mb-3 font-mono">
              {QUICK_COMMANDS.map((item) => (
                <button
                  key={item.cmd}
                  type="button"
                  onClick={() => {
                    setQueryText(item.cmd);
                    executeTerminalCommand(item.cmd);
                  }}
                  className="rounded-lg bg-white/5 hover:bg-volt/20 border border-white/10 hover:border-volt/50 px-2 py-1 text-[10px] text-zinc-300 hover:text-white transition-all cursor-pointer"
                >
                  $ {item.label}
                </button>
              ))}
            </div>

            {/* Prompt Input Pill matching Frame 01 */}
            <form onSubmit={handleQuery} className="relative z-10 mb-5 font-sans">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  placeholder="Try: open repurpose-ai, theme aurora..."
                  className="w-full rounded-2xl bg-black/50 border border-white/15 py-3 pl-4 pr-12 text-sm text-white placeholder-zinc-400 focus:outline-none focus:border-volt transition-colors font-mono"
                />
                <button
                  type="submit"
                  title="Run command"
                  className="absolute right-2 flex h-7 w-7 items-center justify-center rounded-xl bg-white text-black hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            {/* 4-Segment Progress Bar */}
            <div className="relative z-10 grid grid-cols-4 gap-1.5 mb-5">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    isAssembled ? 'bg-signal shadow-[0_0_8px_var(--color-signal)]' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>

            {/* Context Assembly Status */}
            <div className="relative z-10 border-t border-white/10 pt-4 flex items-center justify-between text-xs font-sans">
              <div>
                <span className="block font-semibold text-white">Pipeline Telemetry</span>
                <span className="block text-[11px] text-mercury/85 font-mono mt-0.5">
                  {isAssembled ? terminalLog : 'Executing command...'}
                </span>
              </div>
              <CheckCircle2 className="w-4 h-4 text-signal shrink-0" />
            </div>
          </motion.div>

          {/* Caption Below Card */}
          <p className="mt-4 max-w-[360px] text-right text-xs text-mercury/75 leading-relaxed font-sans font-normal">
            From GLSL shaders to MV3 service workers to FastAPI endpoints, I own the stack front to back.
          </p>
        </motion.div>
      </div>

      {/* Frame Bottom-Left Brand Stamp */}
      <div className="absolute bottom-6 left-8 flex items-center justify-center w-8 h-8 rounded-xl bg-black/40 border border-white/15 text-white text-xs font-mono">
        ✦
      </div>
    </section>
  );
};
