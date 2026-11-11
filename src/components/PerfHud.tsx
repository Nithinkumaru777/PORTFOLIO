import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, X, Gauge, Shield, Cpu, Volume2 } from 'lucide-react';
import { shaderConfig } from '../utils/shaderConfig';
import { soundFx } from '../utils/audio';

export const PerfHud: React.FC = () => {
  const [isOpen, setIsOpen] = useState(shaderConfig.perfHudOpen);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // References for live DOM updates without triggering React re-renders
  const fpsTextRef = useRef<HTMLSpanElement>(null);
  const msTextRef = useRef<HTMLSpanElement>(null);
  const tierTextRef = useRef<HTMLSpanElement>(null);
  const callsTextRef = useRef<HTMLSpanElement>(null);
  const trisTextRef = useRef<HTMLSpanElement>(null);
  const gpuTextRef = useRef<HTMLSpanElement>(null);
  const lowBarRef = useRef<HTMLDivElement>(null);
  const midBarRef = useRef<HTMLDivElement>(null);
  const highBarRef = useRef<HTMLDivElement>(null);

  // Listen for backtick toggle and custom event
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // Backtick / tilde key toggles telemetry HUD
      if (e.key === '`' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault();
        soundFx.playClick();
        shaderConfig.perfHudOpen = !shaderConfig.perfHudOpen;
        setIsOpen(shaderConfig.perfHudOpen);
      }
    };

    const onToggleEvent = () => {
      setIsOpen(shaderConfig.perfHudOpen);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('synapse:toggle-perf', onToggleEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('synapse:toggle-perf', onToggleEvent);
    };
  }, []);

  // Frame history ring buffer for sparkline canvas
  useEffect(() => {
    if (!isOpen) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const history: number[] = Array.from({ length: 48 }, () => 16.6);

    // Query GPU info once
    try {
      const gl = document.createElement('canvas').getContext('webgl');
      if (gl) {
        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
        if (debugInfo && gpuTextRef.current) {
          const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
          gpuTextRef.current.textContent = String(renderer).replace(/Direct3D.*vs_\d+_\d+/, '').trim();
        }
      }
    } catch {
      // ignore
    }

    // 4Hz lightweight DOM telemetry updater (zero React re-render cost)
    const intervalId = setInterval(() => {
      const fps = Math.round(shaderConfig.fps);
      const ms = shaderConfig.frameTimeMs.toFixed(1);
      history.push(shaderConfig.frameTimeMs);
      if (history.length > 48) history.shift();

      if (fpsTextRef.current) fpsTextRef.current.textContent = String(fps);
      if (msTextRef.current) msTextRef.current.textContent = `${ms} ms`;
      if (tierTextRef.current) tierTextRef.current.textContent = shaderConfig.tier.toUpperCase();
      if (callsTextRef.current) callsTextRef.current.textContent = String(shaderConfig.drawCalls);
      if (trisTextRef.current) trisTextRef.current.textContent = `${(shaderConfig.triangles / 1000).toFixed(1)}k`;

      // Audio bands
      const { low, mid, high } = shaderConfig.audioReactive;
      if (lowBarRef.current) lowBarRef.current.style.width = `${Math.round(low * 100)}%`;
      if (midBarRef.current) midBarRef.current.style.width = `${Math.round(mid * 100)}%`;
      if (highBarRef.current) highBarRef.current.style.width = `${Math.round(high * 100)}%`;

      // Draw sparkline
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#5be2ee';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        const maxMs = 33.3; // 30fps line
        history.forEach((val, idx) => {
          const x = (idx / (history.length - 1)) * canvas.width;
          const y = canvas.height - Math.min(val / maxMs, 1.0) * canvas.height;
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // 16.6ms (60fps) target guide
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(0, canvas.height * 0.5);
        ctx.lineTo(canvas.width, canvas.height * 0.5);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }, 220);

    return () => clearInterval(intervalId);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: -20, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed top-20 left-5 z-[88] w-72 rounded-[24px] border border-signal/40 bg-black/85 p-4 text-white backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.85)] font-mono text-[11px] select-none"
        >
          {/* CRT scanline overlay inside HUD */}
          <div className="pointer-events-none absolute inset-0 rounded-[24px] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.35)_50%)] bg-[size:100%_4px] opacity-25" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <div className="flex items-center gap-1.5 text-signal font-bold tracking-wider">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>SYNAPSE TELEMETRY</span>
            </div>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                shaderConfig.perfHudOpen = false;
                setIsOpen(false);
              }}
              className="p-1 rounded-md text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Live Metrics Grid */}
          <div className="relative z-10 grid grid-cols-2 gap-2 mb-3">
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
              <span className="block text-[10px] text-zinc-400">FPS / TARGET</span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span ref={fpsTextRef} className="text-xl font-bold text-signal">
                  60
                </span>
                <span className="text-zinc-500 text-[10px]">/ 60</span>
              </div>
            </div>

            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
              <span className="block text-[10px] text-zinc-400">FRAME TIME</span>
              <div className="mt-0.5">
                <span ref={msTextRef} className="text-xl font-bold text-white">
                  16.6 ms
                </span>
              </div>
            </div>
          </div>

          {/* Sparkline Canvas */}
          <div className="relative z-10 mb-3">
            <div className="flex justify-between text-[10px] text-zinc-400 mb-1">
              <span>FRAME TIME SPARKLINE</span>
              <span className="text-volt">TARGET: 16.6ms</span>
            </div>
            <div className="rounded-lg bg-black/60 border border-white/10 p-1.5">
              <canvas ref={canvasRef} width={250} height={42} className="w-full h-[42px]" />
            </div>
          </div>

          {/* Governor Quality Tier & GPU Details */}
          <div className="relative z-10 space-y-1.5 border-t border-white/10 pt-2.5 text-[10px]">
            <div className="flex justify-between items-center">
              <span className="text-zinc-400 flex items-center gap-1">
                <Shield className="w-3 h-3 text-signal" />
                <span>DYNAMIC TIER:</span>
              </span>
              <span ref={tierTextRef} className="text-volt font-bold">
                ULTRA
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-zinc-400 flex items-center gap-1">
                <Gauge className="w-3 h-3 text-zinc-400" />
                <span>DRAW CALLS / TRIS:</span>
              </span>
              <span className="text-white">
                <span ref={callsTextRef}>4</span> &bull; <span ref={trisTextRef}>12k</span>
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-zinc-400 flex items-center gap-1">
                <Cpu className="w-3 h-3 text-zinc-400" />
                <span>GPU HARDWARE:</span>
              </span>
              <span ref={gpuTextRef} className="text-zinc-300 max-w-[130px] truncate text-right">
                WebGL 2.0 ACES
              </span>
            </div>
          </div>

          {/* Audio Band Visualizer Meters */}
          <div className="relative z-10 border-t border-white/10 pt-2.5 mt-2.5 space-y-1.5">
            <div className="flex justify-between text-[10px] text-zinc-400 items-center">
              <span className="flex items-center gap-1">
                <Volume2 className="w-3 h-3 text-flare" />
                <span>AUDIO SPECTRUM</span>
              </span>
              <span className="text-[9px] text-zinc-500">LOW &bull; MID &bull; HIGH</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div ref={lowBarRef} className="h-full bg-volt transition-all duration-75 w-0" />
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div ref={midBarRef} className="h-full bg-signal transition-all duration-75 w-0" />
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div ref={highBarRef} className="h-full bg-flare transition-all duration-75 w-0" />
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-3 text-center text-[9px] text-zinc-500">
            PRESS [`] KEY OR USE CMD+K TO TOGGLE
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
