import React, { useState } from 'react';
import { Volume2, VolumeX, Palette, Command } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { GITHUB_PROFILE_URL } from '../data/projectsData';
import { getTheme, setTheme, THEMES } from '../utils/theme';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onOpenCommandPalette?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette }) => {
  const [isMuted, setIsMuted] = useState(soundFx.getMuted());
  const [theme, setLocalTheme] = useState(getTheme);

  const handleToggleSound = () => {
    const nextState = soundFx.toggleMute();
    setIsMuted(nextState);
    if (!nextState) soundFx.playClick();
  };

  const handleCycleTheme = () => {
    soundFx.playClick();
    const nextIdx = (THEMES.indexOf(theme) + 1) % THEMES.length;
    const nextTheme = THEMES[nextIdx];
    setTheme(nextTheme);
    setLocalTheme(nextTheme);
  };

  return (
    <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav className="pointer-events-auto flex items-center justify-between gap-4 sm:gap-6 rounded-full px-5 sm:px-6 py-2 bg-black/60 backdrop-blur-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.6)] max-w-2xl w-full">
        {/* Left Sparkle Icon matching Synapse */}
        <a
          href="#hero"
          onMouseEnter={() => soundFx.playHover()}
          onClick={() => soundFx.playClick()}
          className="flex items-center text-white text-base hover:scale-110 transition-transform"
          title="Nithin Kumar U"
        >
          <span className="text-white text-lg leading-none">✦</span>
        </a>

        {/* Center Nav Links */}
        <div className="hidden md:flex items-center gap-5 text-[13px] font-sans font-normal text-zinc-300">
          <a
            href="#hero"
            onMouseEnter={() => soundFx.playHover()}
            onClick={() => soundFx.playClick()}
            className="hover:text-white transition-colors"
          >
            Home
          </a>
          <a
            href="#selected-work"
            onMouseEnter={() => soundFx.playHover()}
            onClick={() => soundFx.playClick()}
            className="hover:text-white transition-colors"
          >
            CoverFlow
          </a>
          <a
            href="#beyond"
            onMouseEnter={() => soundFx.playHover()}
            onClick={() => soundFx.playClick()}
            className="hover:text-white transition-colors"
          >
            Beyond
          </a>
          <a
            href="#showcase"
            onMouseEnter={() => soundFx.playHover()}
            onClick={() => soundFx.playClick()}
            className="hover:text-white transition-colors"
          >
            3D Star
          </a>
          <a
            href="#constellation"
            onMouseEnter={() => soundFx.playHover()}
            onClick={() => soundFx.playClick()}
            className="hover:text-white transition-colors"
          >
            Matrix
          </a>
          <a
            href="#gallery"
            onMouseEnter={() => soundFx.playHover()}
            onClick={() => soundFx.playClick()}
            className="hover:text-white transition-colors"
          >
            Archive
          </a>
        </div>

        {/* Right Action: Command Palette (⌘K) + Palette Switcher + Mute Toggle + Magnetic Button */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onOpenCommandPalette();
              }}
              title="Command Palette (Ctrl+K / ⌘K)"
              aria-label="Open Command Palette"
              className="flex items-center gap-1 h-7 px-2.5 rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:text-white hover:border-volt/50 transition-colors cursor-pointer font-mono text-[11px]"
            >
              <Command className="w-3 h-3 text-volt" />
              <span>K</span>
            </button>
          )}

          <button
            onClick={handleCycleTheme}
            title={`Theme: ${theme}`}
            aria-label={`Switch color theme (current: ${theme})`}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-volt hover:text-flare transition-colors cursor-pointer"
          >
            <Palette className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleToggleSound}
            title={isMuted ? 'Enable Audio' : 'Mute Audio'}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-signal animate-pulse" />
            )}
          </button>

          <MagneticButton
            onClick={() => {
              soundFx.playLaunch();
              window.open(GITHUB_PROFILE_URL, '_blank', 'noopener,noreferrer');
            }}
            onMouseEnter={() => soundFx.playHover()}
            strength={0.4}
            className="rounded-full bg-white px-4 py-1.5 text-xs font-sans font-semibold text-black hover:bg-zinc-100 transition-all active:scale-95 shadow-sm whitespace-nowrap cursor-pointer"
          >
            Hire me
          </MagneticButton>
        </div>
      </nav>
    </header>
  );
};
