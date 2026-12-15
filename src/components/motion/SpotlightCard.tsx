"use client";

import type { PointerEvent, ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';

export interface SpotlightCardProps {
  children: ReactNode;
  spotlightColor?: string;
  radiusClassName?: string;
  className?: string;
}

export function SpotlightCard({
  children,
  spotlightColor = 'rgba(200, 157, 60, 0.14)',
  radiusClassName = 'rounded-sm',
  className = '',
}: SpotlightCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const spotlightOpacity = useMotionValue(0);

  const background = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 74%)`;

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
    spotlightOpacity.set(1);
  };

  const handlePointerLeave = () => {
    spotlightOpacity.set(0);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative overflow-hidden transition-colors duration-300 ${radiusClassName} ${className}`}
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-px transition-opacity duration-300 ${radiusClassName}`}
          style={{
            background,
            opacity: spotlightOpacity,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
