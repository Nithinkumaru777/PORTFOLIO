import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, X, ShieldAlert } from 'lucide-react';
import { shaderConfig, setMatrixMode } from '../utils/shaderConfig';
import { soundFx } from '../utils/audio';

export const TerminalOverlay: React.FC = () => {
  const [isActive, setIsActive] = useState(shaderConfig.matrixMode);

  useEffect(() => {
    const onToggle = () => {
      setIsActive(shaderConfig.matrixMode);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      // Ctrl+Shift+M or Cmd+Shift+M toggles Matrix / CRT Terminal mode
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        soundFx.playClick();
        setMatrixMode(!shaderConfig.matrixMode);
      }
    };

    window.addEventListener('synapse:toggle-matrix', onToggle);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('synapse:toggle-matrix', onToggle);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  if (!isActive) return null;

  return (
    <AnimatePresence>
      <div
        className="pointer-events-none fixed inset-0 z-[70] overflow-hidden select-none"
        aria-hidden="true"
      >
        {/* 1. CRT Scanlines (Zero-cost CSS repeating linear gradient) */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.22)_0px,rgba(0,0,0,0.22)_1px,transparent_1px,transparent_2px)] opacity-60" />

        {/* 2. CRT Vignette & Curvature Shadow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,35,12,0.85)_100%)]" />

        {/* 3. Subtle Phosphor CRT Glow Border */}
        <div className="absolute inset-2 sm:inset-4 rounded-[36px] border border-emerald-500/35 shadow-[inset_0_0_80px_rgba(34,197,94,0.18)]" />

        {/* 4. Top Telemetry Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="pointer-events-auto absolute top-2 left-1/2 -translate-x-1/2 flex items-center gap-3 rounded-full border border-emerald-500/50 bg-black/90 px-4 py-1.5 font-mono text-[11px] text-emerald-400 shadow-[0_0_30px_rgba(34,197,94,0.35)]"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <Terminal className="w-3.5 h-3.5" />
          <span className="font-bold tracking-wider">
            SYNAPSE MATRIX PROTOCOL // CRT EMULATOR ACTIVE
          </span>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              setMatrixMode(false);
            }}
            className="ml-2 flex items-center gap-1 rounded-full bg-emerald-950/80 hover:bg-emerald-800/80 border border-emerald-500/40 px-2 py-0.5 text-[10px] text-emerald-200 transition-colors cursor-pointer"
          >
            <X className="w-3 h-3" />
            <span>EXIT</span>
          </button>
        </motion.div>

        {/* 5. Bottom HUD Watermark */}
        <div className="absolute bottom-3 left-6 flex items-center gap-2 font-mono text-[10px] text-emerald-500/70">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>CYBER_KERNEL_V4.2 // PHOSPHOR_P22_DISPLAY</span>
        </div>
      </div>
    </AnimatePresence>
  );
};
