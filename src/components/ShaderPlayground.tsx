import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sliders, Zap, X, Sparkles, RotateCcw } from 'lucide-react';
import {
  shaderConfig,
  triggerShockwave,
  type StarShapeId,
} from '../utils/shaderConfig';
import { getTheme, setTheme, THEMES, type Theme } from '../utils/theme';
import { soundFx } from '../utils/audio';
import confetti from 'canvas-confetti';

const THEME_SWATCHES: Record<Theme, { label: string; colors: string[] }> = {
  synapse: { label: 'Synapse', colors: ['#8b7cff', '#5be2ee', '#ff4fd8'] },
  aurora: { label: 'Aurora', colors: ['#34d399', '#38bdf8', '#c084fc'] },
  cyberpunk: { label: 'Cyber', colors: ['#facc15', '#22d3ee', '#fb7185'] },
  sunset: { label: 'Sunset', colors: ['#fb923c', '#f43f5e', '#c084fc'] },
};

const SHAPES: { id: StarShapeId; label: string }[] = [
  { id: 0, label: 'Star' },
  { id: 1, label: 'Torus' },
  { id: 2, label: 'Crystal' },
];

export const ShaderPlayground: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [speed, setSpeed] = useState(shaderConfig.particleSpeed);
  const [vortex, setVortex] = useState(shaderConfig.vortexStrength);
  const [glow, setGlow] = useState(shaderConfig.constellationGlow);
  const [warp, setWarp] = useState(shaderConfig.warpMultiplier);
  const [gridOpacity, setGridOpacity] = useState(shaderConfig.horizonGridOpacity);
  const [starShape, setStarShape] = useState<StarShapeId>(shaderConfig.starShape);
  const [activeTheme, setActiveTheme] = useState<Theme>(getTheme);

  const handleReset = () => {
    soundFx.playClick();
    shaderConfig.particleSpeed = 1.0;
    shaderConfig.vortexStrength = 1.2;
    shaderConfig.constellationGlow = 1.15;
    shaderConfig.warpMultiplier = 1.5;
    shaderConfig.horizonGridOpacity = 0.55;
    shaderConfig.starShape = 0;
    setSpeed(1.0);
    setVortex(1.2);
    setGlow(1.15);
    setWarp(1.5);
    setGridOpacity(0.55);
    setStarShape(0);
  };

  const handleSupernova = (e: React.MouseEvent) => {
    soundFx.playLaunch();
    triggerShockwave(e.clientX, e.clientY, 2.2);
    setTimeout(() => {
      triggerShockwave(window.innerWidth * 0.35, window.innerHeight * 0.45, 1.8);
    }, 180);
    setTimeout(() => {
      triggerShockwave(window.innerWidth * 0.65, window.innerHeight * 0.55, 1.8);
    }, 360);
    confetti({
      particleCount: 85,
      spread: 110,
      origin: { x: 0.5, y: 0.5 },
      colors: THEME_SWATCHES[activeTheme].colors,
    });
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-80 rounded-[28px] border border-white/20 bg-[#0b0d14]/92 p-5 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.92)] text-white font-sans"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3.5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-volt" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  WebGL Physics Lab
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset shader parameters"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setIsOpen(false);
                  }}
                  title="Close WebGL Lab"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Black Hole Tip Pill */}
            <div className="mb-3.5 rounded-xl bg-volt/10 border border-volt/25 px-3 py-2 font-mono text-[10px] text-zinc-300">
              <strong className="text-signal">PRO TIP:</strong> Hold left-click on any open space to form a <strong className="text-white">Black Hole Accretion Disk</strong>, release to supernova!
            </div>

            {/* Sliders */}
            <div className="space-y-3 font-mono text-[11px]">
              <div>
                <div className="flex justify-between text-zinc-300 mb-1">
                  <span>Particle Velocity</span>
                  <span className="text-volt font-bold">{speed.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="3.0"
                  step="0.1"
                  value={speed}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    shaderConfig.particleSpeed = v;
                    setSpeed(v);
                  }}
                  className="w-full accent-volt cursor-pointer h-1.5 bg-white/10 rounded-lg"
                />
              </div>

              <div>
                <div className="flex justify-between text-zinc-300 mb-1">
                  <span>Cursor Vortex Gravity</span>
                  <span className="text-signal font-bold">{vortex.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="2.5"
                  step="0.1"
                  value={vortex}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    shaderConfig.vortexStrength = v;
                    setVortex(v);
                  }}
                  className="w-full accent-signal cursor-pointer h-1.5 bg-white/10 rounded-lg"
                />
              </div>

              <div>
                <div className="flex justify-between text-zinc-300 mb-1">
                  <span>Neural Synapse Glow</span>
                  <span className="text-flare font-bold">{glow.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="2.5"
                  step="0.1"
                  value={glow}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    shaderConfig.constellationGlow = v;
                    setGlow(v);
                  }}
                  className="w-full accent-flare cursor-pointer h-1.5 bg-white/10 rounded-lg"
                />
              </div>

              <div>
                <div className="flex justify-between text-zinc-300 mb-1">
                  <span>3D Cyber Horizon Grid</span>
                  <span className="text-mercury font-bold">
                    {Math.round(gridOpacity * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1.2"
                  step="0.05"
                  value={gridOpacity}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    shaderConfig.horizonGridOpacity = v;
                    setGridOpacity(v);
                  }}
                  className="w-full accent-white cursor-pointer h-1.5 bg-white/10 rounded-lg"
                />
              </div>

              <div>
                <div className="flex justify-between text-zinc-300 mb-1">
                  <span>Scroll Hyperspace Warp</span>
                  <span className="text-mercury font-bold">{warp.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="3.0"
                  step="0.1"
                  value={warp}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    shaderConfig.warpMultiplier = v;
                    setWarp(v);
                  }}
                  className="w-full accent-white cursor-pointer h-1.5 bg-white/10 rounded-lg"
                />
              </div>
            </div>

            {/* Cyber Systems Quick Toggles */}
            <div className="mt-3.5 pt-3 border-t border-white/10">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                Cyber Systems &amp; HUD
              </span>
              <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
                <button
                  type="button"
                  onClick={() => {
                    soundFx.toggleDrone();
                    soundFx.playClick();
                    // trigger re-render
                    setGridOpacity((v) => v);
                  }}
                  className={`rounded-xl border py-1.5 transition-all cursor-pointer ${
                    soundFx.isDroneActive()
                      ? 'border-volt bg-volt/20 text-white font-bold'
                      : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                  }`}
                  title="Toggle Procedural Cyber Synth Drone"
                >
                  {soundFx.isDroneActive() ? 'Drone: ON' : 'Drone: OFF'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    shaderConfig.perfHudOpen = !shaderConfig.perfHudOpen;
                    window.dispatchEvent(new CustomEvent('synapse:toggle-perf'));
                  }}
                  className={`rounded-xl border py-1.5 transition-all cursor-pointer ${
                    shaderConfig.perfHudOpen
                      ? 'border-signal bg-signal/20 text-white font-bold'
                      : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                  }`}
                  title="Toggle Real-Time Telemetry HUD"
                >
                  Stats HUD
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    shaderConfig.matrixMode = !shaderConfig.matrixMode;
                    window.dispatchEvent(new CustomEvent('synapse:toggle-matrix'));
                  }}
                  className={`rounded-xl border py-1.5 transition-all cursor-pointer ${
                    shaderConfig.matrixMode
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300 font-bold'
                      : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                  }`}
                  title="Toggle Matrix CRT Scanlines"
                >
                  Matrix CRT
                </button>
              </div>
            </div>

            {/* 3D Sculpture Morph Selector */}
            <div className="mt-3.5 pt-3 border-t border-white/10">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                3D Sculpture Morph Target
              </span>
              <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
                {SHAPES.map((s) => {
                  const active = starShape === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={(e) => {
                        soundFx.playClick();
                        shaderConfig.starShape = s.id;
                        setStarShape(s.id);
                        triggerShockwave(e.clientX, e.clientY, 1.1);
                      }}
                      className={`rounded-xl border py-1.5 transition-all cursor-pointer ${
                        active
                          ? 'border-signal bg-signal/20 text-white font-bold'
                          : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Theme Swatches */}
            <div className="mt-3.5 pt-3 border-t border-white/10">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                Live Spectrum Palette
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {THEMES.map((t) => {
                  const info = THEME_SWATCHES[t];
                  const selected = activeTheme === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setTheme(t);
                        setActiveTheme(t);
                      }}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 transition-all cursor-pointer ${
                        selected
                          ? 'border-volt bg-white/10 shadow-[0_0_15px_rgba(139,124,255,0.25)]'
                          : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                      }`}
                    >
                      <div className="flex -space-x-1">
                        {info.colors.map((hex) => (
                          <span
                            key={hex}
                            className="w-3 h-3 rounded-full border border-black/50"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[9px] text-zinc-300">
                        {info.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Supernova Button */}
            <button
              type="button"
              onClick={handleSupernova}
              className="mt-4 w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-volt via-signal to-flare py-2.5 text-xs font-mono font-bold text-black shadow-[0_0_25px_rgba(91,226,238,0.35)] hover:opacity-95 active:scale-95 transition-all cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 fill-black" />
              <span>FIRE QUANTUM SUPERNOVA</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Pill Trigger */}
      <button
        type="button"
        onClick={() => {
          soundFx.playClick();
          setIsOpen((prev) => !prev);
        }}
        onMouseEnter={() => soundFx.playHover()}
        data-cursor="TUNE ✦"
        className="group flex items-center gap-2.5 rounded-full border border-white/20 bg-black/75 hover:bg-black/90 px-4 py-2.5 text-xs font-mono text-white backdrop-blur-2xl shadow-[0_10px_35px_rgba(0,0,0,0.8)] hover:border-volt/60 transition-all cursor-pointer active:scale-95"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
        </span>
        <Sliders className="w-3.5 h-3.5 text-volt group-hover:rotate-90 transition-transform duration-300" />
        <span className="font-semibold">WebGL Lab</span>
      </button>
    </div>
  );
};
