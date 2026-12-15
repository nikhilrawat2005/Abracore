"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'gold' | 'navyOutline' | 'navySolid';
  radiusClassName?: string;
  maxOffset?: number;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
  gold: 'btn-gold-sheen text-[#0F233C] font-semibold',
  navyOutline:
    'border border-white/25 bg-[#173152]/90 text-[#FAF8F5] font-semibold hover:border-[#C89D3C] hover:bg-[#173152]',
  navySolid:
    'bg-[#0F233C] text-[#FAF8F5] font-semibold hover:bg-[#173152] border border-[#0F233C]',
};

export function MagneticButton({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'gold',
  radiusClassName = 'rounded-sm',
  maxOffset = 6,
  disabled = false,
  ariaLabel,
  className = '',
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(pointer: coarse)');
    const syncPointer = () => setIsCoarsePointer(mediaQuery.matches);
    syncPointer();
    mediaQuery.addEventListener('change', syncPointer);
    return () => mediaQuery.removeEventListener('change', syncPointer);
  }, []);

  const magnetDisabled = Boolean(shouldReduceMotion) || isCoarsePointer || disabled;

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (magnetDisabled || event.pointerType !== 'mouse' || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    rawX.set(Math.max(-1, Math.min(1, relX)) * maxOffset);
    rawY.set(Math.max(-1, Math.min(1, relY)) * maxOffset);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const sharedClasses = `inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap px-6 py-3 text-sm cursor-pointer select-none transition-[transform,background-color,border-color,color,opacity] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${radiusClassName} ${className}`;

  return (
    <motion.div
      ref={buttonRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={magnetDisabled ? undefined : { x: springX, y: springY }}
      className="inline-block"
    >
      {href ? (
        <a href={href} onClick={onClick} aria-label={ariaLabel} className={sharedClasses}>
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
