"use client";

import { useRef, useState } from 'react';
import { Globe2 } from 'lucide-react';
import { motion } from 'motion/react';
import { PARTNERSHIPS_CONTENT } from '../data/abracoreContent';
import { useSectionReveal } from '../hooks/useSectionReveal';
import { GlobalCorridorMap } from './GlobalCorridorMap';
import { SplitText } from './motion/SplitText';
import { ScrollDepthStage } from './motion/ScrollDepthStage';

export function PartnershipsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCorridorId, setActiveCorridorId] = useState<string>(
    PARTNERSHIPS_CONTENT.corridors[0].id
  );

  useSectionReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="partnerships"
      className="bg-[#0F233C] py-20 text-[#FAF8F5] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Narrative & Interactive Strategic Corridor Cards */}
          <div className="lg:col-span-5">
            <SplitText
              text={PARTNERSHIPS_CONTENT.heading}
              as="h2"
              splitBy="words"
              className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#FAF8F5] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
            />
            <div className="reveal-rule mt-4 h-[2px] w-14 bg-[#C89D3C]" />

            <div className="reveal-item mt-6 space-y-4 text-base leading-relaxed text-[#D1D9E6]">
              {PARTNERSHIPS_CONTENT.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PARTNERSHIPS_CONTENT.corridors.map((corridor) => {
                const isSelected = corridor.id === activeCorridorId;
                return (
                  <motion.button
                    key={corridor.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    onClick={() => setActiveCorridorId(corridor.id)}
                    onMouseEnter={() => setActiveCorridorId(corridor.id)}
                    className={`reveal-item rounded-sm border p-4 text-left transition-colors duration-200 ${
                      isSelected
                        ? 'border-[#C89D3C] bg-[#173152] shadow-[0_12px_28px_-14px_rgba(200,157,60,0.4)]'
                        : 'border-white/10 bg-[#173152]/60 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-semibold text-[#FAF8F5]">
                        {corridor.region}
                      </span>
                      <Globe2 className="h-4 w-4 text-[#C89D3C]" aria-hidden="true" />
                    </div>
                    <p className="mt-1.5 text-xs text-[#D1D9E6]">{corridor.focus}</p>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Interactive Vector Dot-Matrix Global Technology Corridors Map */}
          <div className="lg:col-span-7">
            <ScrollDepthStage>
              <GlobalCorridorMap
                corridors={PARTNERSHIPS_CONTENT.corridors}
                activeCorridorId={activeCorridorId}
                onSelectCorridor={setActiveCorridorId}
                backdropImage={PARTNERSHIPS_CONTENT.backdropImage}
                backdropAlt={PARTNERSHIPS_CONTENT.backdropAlt}
              />
            </ScrollDepthStage>
          </div>
        </div>
      </div>
    </section>
  );
}
