"use client";

import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ABOUT_CONTENT } from '../data/abracoreContent';
import { useSectionReveal } from '../hooks/useSectionReveal';
import { prefersReducedMotion } from '../utils/motion';
import { SplitText } from './motion/SplitText';
import { ScrollDepthStage } from './motion/ScrollDepthStage';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const reducedMotion = prefersReducedMotion();

  useSectionReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-10 bg-[#FAF8F5] py-20 text-[#181A1F] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy & Three Core Pillars */}
          <div className="lg:col-span-6">
            <SplitText
              text={ABOUT_CONTENT.heading}
              as="h2"
              splitBy="words"
              className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
            />
            <div className="reveal-rule mt-4 h-[2px] w-14 bg-[#C89D3C]" />

            <p className="reveal-heading mt-6 font-display text-lg font-medium leading-relaxed text-[#0F233C] sm:text-xl">
              {ABOUT_CONTENT.leadStatement}
            </p>

            <div className="reveal-item mt-6 space-y-4 text-base leading-relaxed text-[#3A3F4B]">
              {ABOUT_CONTENT.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E5E2DC] pt-6">
              {ABOUT_CONTENT.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="reveal-item border-l-2 border-[#C89D3C] pl-3 transition-colors duration-200 hover:border-[#0F233C]"
                >
                  <span className="block text-xs font-medium tabular-nums text-[#3A3F4B]">
                    0{idx + 1}
                  </span>
                  <span className="mt-0.5 block font-display text-base font-semibold text-[#181A1F] sm:text-lg">
                    {pillar}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Seamless Continuous Ping-Pong Industrial Engineering Video */}
          <div className="lg:col-span-6">
            <ScrollDepthStage>
              <div className="relative h-[360px] overflow-hidden rounded-sm border border-[#E5E2DC] bg-[#0F233C] shadow-[0_24px_60px_-24px_rgba(15,35,60,0.35)] sm:h-[460px]">
              {!reducedMotion && !videoFailed ? (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  poster={ABOUT_CONTENT.image}
                  onError={() => setVideoFailed(true)}
                  aria-label={ABOUT_CONTENT.imageAlt}
                  className="h-full w-full object-cover object-center"
                >
                  <source src={ABOUT_CONTENT.video} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={ABOUT_CONTENT.image}
                  alt={ABOUT_CONTENT.imageAlt}
                  className="h-full w-full object-cover object-center"
                />
              )}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(15, 35, 60, 0.45) 0%, rgba(15, 35, 60, 0.08) 55%, rgba(15, 35, 60, 0.14) 100%)',
                }}
              />
              </div>
            </ScrollDepthStage>
          </div>
        </div>
      </div>
    </section>
  );
}
