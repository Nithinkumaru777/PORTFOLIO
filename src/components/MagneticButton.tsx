import React from 'react';
import { motion } from 'motion/react';
import { useMagnetic } from '../hooks/useMagnetic';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 0.35,
  onClick,
  onMouseEnter,
  ...props
}) => {
  const { ref, x, y, labelX, labelY, bind } = useMagnetic(strength);

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      {...bind}
      className="inline-block relative"
    >
      <button
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        className={className}
        {...props}
      >
        <motion.span
          style={{ x: labelX, y: labelY }}
          className="inline-flex items-center gap-2 will-change-transform"
        >
          {children}
        </motion.span>
      </button>
    </motion.div>
  );
};
