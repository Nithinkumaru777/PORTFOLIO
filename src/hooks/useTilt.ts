import { useRef } from 'react';
import { useMotionValue, useSpring, useMotionTemplate } from 'motion/react';

export const useTilt = (maxTilt = 10, accentColor = 'var(--color-volt)') => {
  const ref = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const springConfig = { stiffness: 300, damping: 24, mass: 0.3 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 260, damping: 28 });

  const glareBackground = useMotionTemplate`radial-gradient(480px circle at ${glareX}% ${glareY}%, color-mix(in oklab, ${accentColor} 28%, rgba(255,255,255,0.18)), transparent 65%)`;

  const onPointerEnter = () => {
    if (ref.current) {
      rectRef.current = ref.current.getBoundingClientRect();
    }
    glareOpacity.set(1);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const rect = rectRef.current || ref.current?.getBoundingClientRect();
    if (!rect) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateX.set((0.5 - py) * maxTilt * 2);
    rawRotateY.set((px - 0.5) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const onPointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glareOpacity.set(0);
    rectRef.current = null;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    const rect = rectRef.current || ref.current?.getBoundingClientRect();
    if (!rect) return;
    rectRef.current = rect;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateX.set((0.5 - py) * maxTilt * 2);
    rawRotateY.set((px - 0.5) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const onMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glareOpacity.set(0);
    rectRef.current = null;
  };

  return {
    ref,
    rotateX,
    rotateY,
    glareBackground,
    glareOpacity: smoothGlareOpacity,
    onMouseMove,
    onMouseLeave,
    bind: {
      onPointerEnter,
      onPointerMove,
      onPointerLeave,
    },
  };
};
