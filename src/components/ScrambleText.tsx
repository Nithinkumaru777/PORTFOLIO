import React, { useEffect, useRef } from 'react';
import { useInView, frame, cancelFrame } from 'motion/react';

const GLYPHS = '01XYZ_#*+=/<>[]{}!—~';

interface ScrambleTextProps {
  text: string;
  className?: string;
  speed?: number; // duration in ms
  delay?: number;
}

export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className = '',
  speed = 1200,
  delay = 0,
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const overlayRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  useEffect(() => {
    if (!isInView || !overlayRef.current) return;

    let startTime = 0;
    let isRunning = false;

    const step = ({ timestamp }: { timestamp: number }) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / speed);

      // Calculate how many characters are resolved
      const resolvedLength = Math.floor(progress * text.length);

      let output = '';
      for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ') {
          output += ' ';
        } else if (i < resolvedLength) {
          output += text[i];
        } else {
          output += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }

      if (overlayRef.current) {
        overlayRef.current.textContent = output;
      }

      if (progress < 1) {
        // Continue on next frame of shared Motion frame loop
      } else {
        if (overlayRef.current) {
          overlayRef.current.textContent = text;
        }
        cancelFrame(step);
        isRunning = false;
      }
    };

    const timeoutId = setTimeout(() => {
      isRunning = true;
      frame.update(step, true);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (isRunning) {
        cancelFrame(step);
      }
    };
  }, [isInView, text, speed, delay]);

  return (
    <span ref={containerRef} className={`relative inline-block ${className}`}>
      {/* Invisible anchor maintaining exact layout geometry */}
      <span className="invisible select-none" aria-hidden="true">
        {text}
      </span>
      {/* Visible scramble layer */}
      <span
        ref={overlayRef}
        className="absolute inset-0 select-none will-change-contents"
        aria-hidden="true"
      >
        {text}
      </span>
      {/* Accessible text for screen readers */}
      <span className="sr-only">{text}</span>
    </span>
  );
};
