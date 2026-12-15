"use client";

import { useRef, useSyncExternalStore, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export interface ScrollDepthStageProps {
  children: ReactNode;
  className?: string;
}

const emptySubscribeStage = () => () => {};

export function ScrollDepthStage({ children, className = '' }: ScrollDepthStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    emptySubscribeStage,
    () => true,
    () => false
  );

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'center center'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [8, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.6, 0.9, 1]);

  if (isClient && shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={stageRef} style={{ perspective: 1200 }} className={`w-full ${className}`}>
      <motion.div
        style={{
          rotateX,
          scale,
          opacity,
          transformOrigin: '50% 80%',
        }}
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
