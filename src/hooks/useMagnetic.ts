import { useRef } from 'react';
import { useMotionValue, useSpring, useTransform } from 'motion/react';

export const useMagnetic = (strength = 0.35) => {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 280, damping: 22, mass: 0.2 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  // Parallax shift for inner text/icon (1.4x further than container)
  const labelX = useTransform(x, (v) => v * 1.4);
  const labelY = useTransform(y, (v) => v * 1.4);

  const rectRef = useRef<DOMRect | null>(null);

  const onPointerEnter = () => {
    if (ref.current) {
      rectRef.current = ref.current.getBoundingClientRect();
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const rect = rectRef.current;
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rectRef.current = null;
  };

  return {
    ref,
    x,
    y,
    labelX,
    labelY,
    bind: {
      onPointerEnter,
      onPointerMove,
      onPointerLeave,
    },
  };
};
