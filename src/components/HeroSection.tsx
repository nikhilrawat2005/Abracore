"use client";

import { useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY, HERO_CONTENT } from '../data/abracoreContent';
import { prefersReducedMotion } from '../utils/motion';
import { MagneticButton } from './motion/MagneticButton';

interface HeroSectionProps {
  onNavigate: (href: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const reducedMotion = prefersReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-x-clip bg-[#0F233C] text-[#FAF8F5] [clip-path:inset(0)]"
    >
      {/* Fixed Viewport-Stationary Ambient Industrial Video (clipped inside #home) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {!reducedMotion && !videoFailed ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={HERO_CONTENT.image}
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
          >
            <source src={HERO_CONTENT.video} type="video/mp4" />
          </video>
        ) : (
          <img
            src={HERO_CONTENT.image}
            alt={HERO_CONTENT.imageAlt}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(15, 35, 60, 0.94) 0%, rgba(15, 35, 60, 0.76) 50%, rgba(15, 35, 60, 0.45) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background: 'linear-gradient(to top, rgba(15, 35, 60, 0.96) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Foreground Content (Choreographed via App Intro Timeline) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pb-6 pt-20 sm:px-6 sm:pb-8 sm:pt-24 lg:px-10 lg:pb-10 lg:pt-24">
        <div className="my-auto max-w-3xl py-2 sm:py-3">
          <h1
            data-hero-enter-left
            className="font-display text-[1.875rem] font-semibold leading-[1.08] tracking-[-0.025em] text-[#FAF8F5] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]"
          >
            {HERO_CONTENT.headline}
          </h1>

          <p
            data-hero-enter-left
            className="mt-4 max-w-2xl border-l-2 border-[#C89D3C] pl-4 text-sm font-medium leading-relaxed text-[#FAF8F5] sm:mt-6 sm:text-lg"
          >
            {COMPANY.tagline}
          </p>

          <p
            data-hero-enter-left
            className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#D1D9E6] sm:mt-5 sm:text-base"
          >
            {HERO_CONTENT.description}
          </p>
          <p
            data-hero-enter-left
            className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#D1D9E6]/90 sm:mt-3 sm:text-base"
          >
            {HERO_CONTENT.subDescription}
          </p>

          <div data-hero-fade className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7 sm:gap-4">
            <MagneticButton
              href="#solutions"
              variant="gold"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#solutions');
              }}
            >
              <span>Explore Our Solutions</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </MagneticButton>
            <MagneticButton
              href="#contact"
              variant="navyOutline"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#contact');
              }}
            >
              <span>Contact Us</span>
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Commitment Strip */}
        <div data-hero-fade className="mt-6 border-t border-white/15 pt-5 sm:pt-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <span className="font-display text-sm font-semibold text-[#FAF8F5]">
              Our Commitment
            </span>
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {HERO_CONTENT.commitments.map((item) => (
                <motion.li
                  key={item}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="flex items-center gap-2 text-xs text-[#D1D9E6] transition-colors duration-200 hover:text-[#FAF8F5] sm:text-sm"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#C89D3C]" aria-hidden="true" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
