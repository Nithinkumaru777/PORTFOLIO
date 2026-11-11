import React, { useEffect, useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Terminal, ExternalLink, Compass, Palette, Sparkles, CornerDownLeft, X, Activity, AudioWaveform, Binary } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PROJECTS, GITHUB_PROFILE_URL } from '../data/projectsData';
import { setTheme, THEMES, type Theme } from '../utils/theme';
import { soundFx } from '../utils/audio';
import { shaderConfig, setMatrixMode } from '../utils/shaderConfig';

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Repositories' | 'Navigation' | 'Themes' | 'System';
  icon: React.ReactNode;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [terminalMsg, setTerminalMsg] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: CommandItem[] = useMemo(() => {
    const scrollTo = (id: string) => {
      soundFx.playClick();
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const applyPalette = (t: Theme, label: string) => {
      soundFx.playClick();
      setTheme(t);
      setTerminalMsg(`Switched active theme to ${label}`);
      setTimeout(() => {
        setTerminalMsg(null);
        onClose();
      }, 450);
    };

    const repoCommands: CommandItem[] = PROJECTS.map((p) => ({
      id: `repo-${p.id}`,
      title: `open ${p.title}`,
      subtitle: `${p.primaryLanguage} — ${p.tagline}`,
      category: 'Repositories',
      icon: <ExternalLink className="w-4 h-4 text-signal" />,
      action: () => {
        soundFx.playLaunch();
        confetti({
          particleCount: 65,
          spread: 70,
          colors: ['#c9cfd8', '#8b7cff', '#5be2ee'],
        });
        window.open(p.githubUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    const navCommands: CommandItem[] = [
      {
        id: 'nav-hero',
        title: 'goto Hero // Live Session',
        subtitle: 'Scroll to top ambient hero stage',
        category: 'Navigation',
        icon: <Compass className="w-4 h-4 text-volt" />,
        action: () => scrollTo('hero'),
      },
      {
        id: 'nav-coverflow',
        title: 'goto 3D CoverFlow // Selected Work',
        subtitle: 'Interactive 3D cylindrical carousel',
        category: 'Navigation',
        icon: <Compass className="w-4 h-4 text-volt" />,
        action: () => scrollTo('selected-work'),
      },
      {
        id: 'nav-beyond',
        title: 'goto Beyond Every Limit',
        subtitle: 'Manifesto & performance metrics',
        category: 'Navigation',
        icon: <Compass className="w-4 h-4 text-volt" />,
        action: () => scrollTo('beyond'),
      },
      {
        id: 'nav-showcase',
        title: 'goto 3D Liquid Chrome Star',
        subtitle: 'Interactive WebGL aerodynamic star sculpture',
        category: 'Navigation',
        icon: <Compass className="w-4 h-4 text-volt" />,
        action: () => scrollTo('showcase'),
      },
      {
        id: 'nav-matrix',
        title: 'goto Neural Architecture // Skill Matrix',
        subtitle: 'Interactive system graph & domain pathways',
        category: 'Navigation',
        icon: <Compass className="w-4 h-4 text-signal" />,
        action: () => scrollTo('constellation'),
      },
      {
        id: 'nav-gallery',
        title: 'goto Studio Archive Gallery',
        subtitle: '3D tilt cards with holographic glare',
        category: 'Navigation',
        icon: <Compass className="w-4 h-4 text-volt" />,
        action: () => scrollTo('gallery'),
      },
      {
        id: 'nav-github',
        title: 'goto GitHub Telemetry HUD',
        subtitle: 'Commit pulse matrix & profile stats',
        category: 'Navigation',
        icon: <Compass className="w-4 h-4 text-volt" />,
        action: () => scrollTo('github-hud'),
      },
    ];

    const themeCommands: CommandItem[] = THEMES.map((t) => ({
      id: `theme-${t}`,
      title: `theme --set ${t}`,
      subtitle: `Activate the ${t.toUpperCase()} chromatic color system`,
      category: 'Themes',
      icon: <Palette className="w-4 h-4 text-flare" />,
      action: () => applyPalette(t, t.toUpperCase()),
    }));

    const flash = (msg: string) => {
      setTerminalMsg(msg);
      setTimeout(() => {
        setTerminalMsg(null);
        onClose();
      }, 450);
    };

    const sysCommands: CommandItem[] = [
      {
        id: 'sys-matrix',
        title: 'matrix --toggle',
        subtitle: 'Terminal mode: phosphor glow, CRT scanlines & green-rain shaders',
        category: 'System',
        icon: <Binary className="w-4 h-4 text-signal" />,
        action: () => {
          soundFx.playBoot();
          setMatrixMode(!shaderConfig.matrixMode);
          flash(`MATRIX MODE ${shaderConfig.matrixMode ? 'ENGAGED' : 'OFFLINE'}`);
        },
      },
      {
        id: 'sys-synth',
        title: 'synapse --drone',
        subtitle: 'Toggle the generative WebAudio drone that drives the audio-reactive shaders',
        category: 'System',
        icon: <AudioWaveform className="w-4 h-4 text-flare" />,
        action: () => {
          soundFx.playClick();
          flash(soundFx.toggleDrone() ? 'SYNAPSE DRONE ONLINE' : 'SYNAPSE DRONE FADING OUT');
        },
      },
      {
        id: 'sys-telemetry',
        title: 'telemetry --hud',
        subtitle: 'Frame-rate governor, draw calls & audio spectrum HUD  [ ` ]',
        category: 'System',
        icon: <Activity className="w-4 h-4 text-volt" />,
        action: () => {
          soundFx.playClick();
          shaderConfig.perfHudOpen = !shaderConfig.perfHudOpen;
          window.dispatchEvent(new Event('synapse:toggle-perf'));
          onClose();
        },
      },
      {
        id: 'sys-hire',
        title: 'sudo hire nithin-kumar-u',
        subtitle: 'Execute instant hire protocol & open GitHub profile',
        category: 'System',
        icon: <Sparkles className="w-4 h-4 text-signal" />,
        action: () => {
          soundFx.playBoot();
          confetti({
            particleCount: 120,
            spread: 110,
            origin: { y: 0.5 },
            colors: ['#c9cfd8', '#8b7cff', '#5be2ee', '#ff4fd8'],
          });
          setTerminalMsg('ACCESS GRANTED // Opening @Nithinkumaru777 on GitHub...');
          setTimeout(() => {
            window.open(GITHUB_PROFILE_URL, '_blank', 'noopener,noreferrer');
            setTerminalMsg(null);
            onClose();
          }, 650);
        },
      },
      {
        id: 'sys-telemetry',
        title: 'toggle telemetry-hud [` key]',
        subtitle: 'Real-time FPS, frame-time sparkline & GPU draw calls',
        category: 'System',
        icon: <Terminal className="w-4 h-4 text-signal" />,
        action: () => {
          soundFx.playClick();
          shaderConfig.perfHudOpen = !shaderConfig.perfHudOpen;
          window.dispatchEvent(new CustomEvent('synapse:toggle-perf'));
          onClose();
        },
      },
      {
        id: 'sys-drone',
        title: 'toggle ambient cyber-drone',
        subtitle: 'Procedural WebAudio synth pad & arpeggiator',
        category: 'System',
        icon: <Terminal className="w-4 h-4 text-volt" />,
        action: () => {
          const active = soundFx.toggleDrone();
          setTerminalMsg(active ? 'SYNAPSE DRONE ONLINE' : 'SYNAPSE DRONE MUTED');
          setTimeout(() => {
            setTerminalMsg(null);
            onClose();
          }, 500);
        },
      },
      {
        id: 'sys-matrix',
        title: 'exec matrix-mode [Ctrl+Shift+M]',
        subtitle: 'Toggle CRT scanlines, vignette & phosphor green particles',
        category: 'System',
        icon: <Terminal className="w-4 h-4 text-emerald-400" />,
        action: () => {
          soundFx.playBoot();
          shaderConfig.matrixMode = !shaderConfig.matrixMode;
          window.dispatchEvent(new CustomEvent('synapse:toggle-matrix'));
          onClose();
        },
      },
      {
        id: 'sys-party',
        title: 'exec quantum-burst',
        subtitle: 'Trigger multi-spectrum confetti & synth chord',
        category: 'System',
        icon: <Terminal className="w-4 h-4 text-volt" />,
        action: () => {
          soundFx.playBoot();
          confetti({
            particleCount: 140,
            spread: 130,
            origin: { y: 0.6 },
          });
          onClose();
        },
      },
    ];

    return [...sysCommands, ...repoCommands, ...navCommands, ...themeCommands];
  }, [onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
      setTerminalMsg(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        soundFx.playHover();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        soundFx.playHover();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/75 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -15 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-[#0a0c12]/95 shadow-[0_30px_100px_rgba(0,0,0,0.9),0_0_50px_rgba(139,124,255,0.2)] overflow-hidden"
          >
            {/* Top Search Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <Search className="w-4 h-4 text-volt shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search repos (e.g. 'sudo hire', 'repurpose', 'theme', 'goto')..."
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 font-mono focus:outline-none"
              />
              <button
                onClick={onClose}
                className="flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {terminalMsg && (
              <div className="px-5 py-3 bg-signal/10 border-b border-signal/30 text-xs font-mono text-signal flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5" />
                <span>{terminalMsg}</span>
              </div>
            )}

            {/* Command List */}
            <div className="max-h-[380px] overflow-y-auto p-2.5 divide-y divide-white/5">
              {filtered.length === 0 ? (
                <div className="py-12 text-center font-mono text-xs text-zinc-500">
                  No matching commands for "{query}". Try <span className="text-volt">sudo hire</span> or <span className="text-signal">open</span>.
                </div>
              ) : (
                <div className="space-y-1">
                  {filtered.map((item, idx) => {
                    const active = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        onClick={item.action}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-center justify-between gap-4 rounded-2xl px-4 py-3 text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-volt/15 border border-volt/40 text-white'
                            : 'border border-transparent text-zinc-300 hover:bg-white/5'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                            {item.icon}
                          </div>
                          <div className="min-w-0">
                            <div className="font-mono text-xs sm:text-sm font-semibold text-white truncate">
                              {item.title}
                            </div>
                            <div className="font-sans text-[11px] text-zinc-400 truncate">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="hidden sm:inline-block rounded-md bg-white/5 border border-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-400 uppercase">
                            {item.category}
                          </span>
                          {active && <CornerDownLeft className="w-3.5 h-3.5 text-volt" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between px-5 py-3 border-t border-white/10 bg-black/40 font-mono text-[10px] text-zinc-500">
              <div className="flex items-center gap-3">
                <span>&uarr;&darr; NAVIGATE</span>
                <span>&crarr; EXECUTE</span>
                <span>ESC CLOSE</span>
              </div>
              <span className="text-volt">SYNAPSE COMMAND TERMINAL</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
