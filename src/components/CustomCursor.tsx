import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, frame, cancelFrame } from 'motion/react';
import { themeColor, onThemeChange } from '../utils/theme';

interface TrailPoint {
  x: number;
  y: number;
}

export const CustomCursor: React.FC = () => {
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Raw instantaneous position - 0ms delay
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Smooth spring ring
  const springX = useSpring(mouseX, { damping: 28, stiffness: 280, mass: 0.4 });
  const springY = useSpring(mouseY, { damping: 28, stiffness: 280, mass: 0.4 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setHasFinePointer(mediaQuery.matches);

    let targetX = -200;
    let targetY = -200;
    let isIdle = true;

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      isIdle = false;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const onPointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest('[data-cursor]');
      if (interactiveEl) {
        setIsHovered(true);
        setCursorText(interactiveEl.getAttribute('data-cursor') || '');
      } else if (target?.closest('a, button, [role="button"], [role="link"]')) {
        setIsHovered(true);
        setCursorText('');
      }
    };

    const onPointerOut = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const related = e.relatedTarget as HTMLElement | null;
      const currentInteractive = target?.closest(
        '[data-cursor], a, button, [role="button"], [role="link"]'
      );
      if (currentInteractive) {
        if (related && currentInteractive.contains(related)) return;
        setIsHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerover', onPointerOver, { passive: true });
    window.addEventListener('pointerout', onPointerOut, { passive: true });

    // Setup Canvas 2D Tapered Neon Comet Trail on Motion's shared frame loop
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const TRAIL_LEN = 20;
    const points: TrailPoint[] = Array.from({ length: TRAIL_LEN }, () => ({
      x: -200,
      y: -200,
    }));

    let voltHex = '#8b7cff';
    let signalHex = '#5be2ee';

    const syncColors = () => {
      voltHex = '#' + themeColor('volt').getHexString();
      signalHex = '#' + themeColor('signal').getHexString();
    };
    syncColors();
    const offTheme = onThemeChange(syncColors);

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const renderTrail = () => {
      if (!ctx || !canvas || reduceQuery.matches || isIdle) return;

      // Advance head toward cursor and pull each trailing node
      points[0].x += (targetX - points[0].x) * 0.55;
      points[0].y += (targetY - points[0].y) * 0.55;

      let totalSpread = 0;
      for (let i = 1; i < TRAIL_LEN; i++) {
        const dx = points[i - 1].x - points[i].x;
        const dy = points[i - 1].y - points[i].y;
        points[i].x += dx * 0.42;
        points[i].y += dy * 0.42;
        totalSpread += Math.abs(dx) + Math.abs(dy);
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Sleep when trail has converged at rest
      if (totalSpread < 0.6) {
        isIdle = true;
        return;
      }

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 0; i < TRAIL_LEN - 1; i++) {
        const ratio = 1 - i / (TRAIL_LEN - 1);
        ctx.beginPath();
        ctx.moveTo(points[i].x, points[i].y);
        ctx.lineTo(points[i + 1].x, points[i + 1].y);
        ctx.strokeStyle = i < TRAIL_LEN / 2 ? signalHex : voltHex;
        ctx.globalAlpha = ratio * 0.42;
        ctx.lineWidth = ratio * 6.5;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    frame.render(renderTrail, true);

    return () => {
      cancelFrame(renderTrail);
      offTheme();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerover', onPointerOver);
      window.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [mouseX, mouseY]);

  if (!hasFinePointer) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
      aria-hidden="true"
    >
      {/* 1. Zero-Re-Render Canvas 2D Tapered Neon Comet Trail */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 w-full h-full"
      />

      {/* 2. Precision Ring & Floating HUD Badge with Smooth Morphing */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className={`fixed top-0 left-0 rounded-full border flex items-center justify-center will-change-transform transition-[width,height,background-color,border-color,box-shadow] duration-200 ease-out ${
          cursorText
            ? 'w-24 h-24 bg-carbon/85 border-volt shadow-[0_0_24px_rgba(139,124,255,0.45)] backdrop-blur-md'
            : isHovered
            ? 'w-12 h-12 bg-white/10 border-signal/70 shadow-[0_0_16px_rgba(91,226,238,0.3)]'
            : 'w-8 h-8 border-mercury/35 bg-transparent'
        }`}
      >
        {cursorText && (
          <span className="text-[9px] font-mono font-bold tracking-widest text-white uppercase px-2 text-center select-none">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* 3. True 0ms Precision Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_#ffffff] will-change-transform"
      />
    </div>
  );
};
