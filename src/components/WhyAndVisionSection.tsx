"use client";

import { useRef } from 'react';
import { DIFFERENTIATORS, VISION_MISSION } from '../data/abracoreContent';
import { useSectionReveal } from '../hooks/useSectionReveal';
import { SplitText } from './motion/SplitText';
import { SpotlightCard } from './motion/SpotlightCard';

export function WhyAndVisionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="why-abracore"
      className="border-b border-[#E5E2DC] bg-[#FAF8F5] py-20 text-[#3A3F4B] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <SplitText
            text="Built for Industrial Reliability, Governance & Scale"
            as="h2"
            splitBy="words"
            className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
          />
          <div className="reveal-rule mt-4 h-[2px] w-14 bg-[#C89D3C]" />
        </div>

        {/* 6-Differentiator Clean Architectural Grid */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-3">
          {DIFFERENTIATORS.map((item) => (
            <SpotlightCard
              key={item.title}
              radiusClassName="rounded-none"
              spotlightColor="rgba(200, 157, 60, 0.14)"
              className="reveal-item bg-white p-7 hover:bg-[#FAF8F5]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#181A1F] transition-colors duration-200 group-hover:text-[#0F233C]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3A3F4B]">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 h-[2px] w-10 bg-[#C89D3C] transition-[width] duration-300 group-hover:w-16" />
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Vision & Mission Executive Split Block */}
        <div className="reveal-item mt-14 grid grid-cols-1 overflow-hidden rounded-sm border border-[#0F233C]/15 border-t-2 border-t-[#C89D3C] lg:grid-cols-2">
          <div className="bg-[#0F233C] p-8 text-[#FAF8F5] sm:p-10">
            <h3 className="font-display text-2xl font-semibold text-[#FAF8F5]">
              {VISION_MISSION.vision.label}
            </h3>
            <div className="mt-3 h-[2px] w-10 bg-[#C89D3C]" />
            <p className="mt-5 text-base leading-relaxed text-[#D1D9E6] sm:text-lg">
              {VISION_MISSION.vision.statement}
            </p>
          </div>

          <div className="border-t border-white/10 bg-[#173152] p-8 text-[#FAF8F5] sm:p-10 lg:border-l lg:border-t-0">
            <h3 className="font-display text-2xl font-semibold text-[#FAF8F5]">
              {VISION_MISSION.mission.label}
            </h3>
            <div className="mt-3 h-[2px] w-10 bg-[#C89D3C]" />
            <p className="mt-5 text-base leading-relaxed text-[#D1D9E6] sm:text-lg">
              {VISION_MISSION.mission.statement}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
