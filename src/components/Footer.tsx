import React from 'react';
import { ArrowUp, ArrowRight, Zap } from 'lucide-react';
import { GithubIcon } from './icons/GithubIcon';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/audio';
import { triggerShockwave } from '../utils/shaderConfig';
import { GITHUB_PROFILE_URL, GITHUB_USERNAME } from '../data/projectsData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    soundFx.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfetti = (e: React.MouseEvent) => {
    soundFx.playLaunch();
    triggerShockwave(e.clientX, e.clientY, 1.8);
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.8 },
      colors: ['#c9cfd8', '#8b7cff', '#5be2ee', '#ff4fd8'],
    });
  };

  return (
    <footer
      id="contact"
      className="relative z-10 mt-4 overflow-hidden rounded-[32px] sm:rounded-[40px] border border-white/15 shadow-[0_20px_80px_rgba(0,0,0,0.8)]"
    >
      {/* 1. Upper Call-to-Action Surface matching Frame 11 */}
      <div className="relative bg-gradient-to-br from-[#1a1e2c]/65 via-carbon/55 to-ink/65 px-8 sm:px-14 lg:px-20 py-24 text-left">
        <div className="max-w-4xl">
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight leading-[0.95]">
            Every limit <br />
            <span className="text-spectrum">dissolves.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base sm:text-lg text-mercury/85 font-sans leading-relaxed font-normal">
            Open to full-stack and creative-engineering roles. If it needs WebGL, a browser extension or a Python backend, let&apos;s talk.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 font-sans">
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundFx.playHover()}
              onClick={handleConfetti}
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-zinc-100 px-7 py-3.5 text-sm font-semibold text-black transition-all shadow-[0_4px_30px_rgba(255,255,255,0.3)] active:scale-95 cursor-pointer"
            >
              <span>Say hello on GitHub</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={handleConfetti}
              onMouseEnter={() => soundFx.playHover()}
              className="inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/15 hover:bg-volt/25 px-6 py-3.5 text-xs font-mono uppercase tracking-wider text-white transition-all active:scale-95 cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-signal" />
              <span>Pulse Universe</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              onMouseEnter={() => soundFx.playHover()}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3.5 text-xs font-mono uppercase tracking-wider text-white transition-all active:scale-95 cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5 text-mercury" />
              <span>Scroll to Top</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Lower Architectural Surface matching Frame 11 */}
      <div className="bg-ink/65 border-t border-white/10 px-8 sm:px-14 lg:px-20 py-16">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 font-display text-4xl sm:text-5xl font-black text-white tracking-tight">
              <span className="text-volt">✦</span>
              <span>Nithin Kumar U</span>
            </div>
            <p className="mt-2 font-sans text-xs text-zinc-400">
              Full-stack engineer • WebGL • Chrome MV3 • FastAPI
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-8 font-mono text-xs text-zinc-400">
            <a href="#hero" className="hover:text-white transition-colors">
              Home
            </a>
            <a href="#beyond" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#selected-work" className="hover:text-white transition-colors">
              Work
            </a>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white hover:text-signal transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>@{GITHUB_USERNAME}</span>
            </a>
          </div>
        </div>

        {/* Bottom Metadata bar matching Frame 11 */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-zinc-500">
          <p>&copy; {new Date().getFullYear()} Nithin Kumar U. All rights reserved.</p>
          <p className="uppercase tracking-widest text-zinc-400">
            Built with React, Three.js GLSL &amp; Motion
          </p>
        </div>
      </div>
    </footer>
  );
};
