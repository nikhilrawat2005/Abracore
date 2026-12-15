"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { BUSINESS_VERTICALS } from '../data/abracoreContent';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useSectionReveal } from '../hooks/useSectionReveal';
import { prefersReducedMotion } from '../utils/motion';
import { PerimeterFillButton } from './PerimeterFillButton';
import { SplitText } from './motion/SplitText';

gsap.registerPlugin(ScrollTrigger);

interface VerticalsSectionProps {
  onNavigate: (href: string, offset?: number) => void;
}

export function VerticalsSection({ onNavigate }: VerticalsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRailRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  useSectionReveal(sectionRef);

  useEffect(() => {
    if (!isDesktop || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (!trackRef.current) return;

      const firstCard = document.getElementById(BUSINESS_VERTICALS[0].id);
      const lastCard = document.getElementById(
        BUSINESS_VERTICALS[BUSINESS_VERTICALS.length - 1].id
      );

      const targetFocusViewport = () =>
        `top ${((258 / window.innerHeight) * 100).toFixed(2)}%`;

      if (progressRailRef.current && firstCard && lastCard) {
        gsap.fromTo(
          progressRailRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: firstCard,
              start: targetFocusViewport,
              endTrigger: lastCard,
              end: targetFocusViewport,
              scrub: 0.2,
            },
          }
        );
      }

      BUSINESS_VERTICALS.forEach((vertical, idx) => {
        const cardEl = document.getElementById(vertical.id);
        if (!cardEl) return;

        // 1:1 stationary curtain clip-path wipe as each card enters focus beside the sticky visual stage
        const layerEl = layerRefs.current[idx];
        if (idx > 0 && layerEl) {
          gsap.fromTo(
            layerEl,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: cardEl,
                start: 'top 76%',
                end: targetFocusViewport,
                scrub: true,
              },
            }
          );
        }

        ScrollTrigger.create({
          trigger: cardEl,
          start: 'top 52%',
          end: 'bottom 42%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef.current || undefined);

    return () => ctx.revert();
  }, [isDesktop]);

  const handleSelectVertical = (idx: number) => {
    setActiveIndex(idx);
    onNavigate(`#${BUSINESS_VERTICALS[idx].id}`, isDesktop ? -244 : -84);
  };

  return (
    <section
      ref={sectionRef}
      id="solutions"
      className="relative z-10 scroll-mt-16 border-t border-[#E5E2DC] bg-[#FAF8F5] pb-20 text-[#181A1F] sm:pb-28"
    >
      {/* Sticky Desktop Header Lock: Single-line Heading + Centered Pills stay pinned below Fixed Navbar */}
      <div className="border-b border-[#E5E2DC] bg-[#FAF8F5] pt-10 pb-6 lg:sticky lg:top-[64px] lg:z-20 lg:pt-5 lg:pb-4">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex w-full flex-col items-center text-center">
            <SplitText
              text="Our Four Integrated Engineering & Safety Verticals"
              as="h2"
              splitBy="words"
              align="center"
              className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-4xl lg:text-[clamp(1.75rem,2.4vw,2.45rem)] lg:leading-[1.12]"
            />
            <div className="reveal-rule mx-auto mt-3 h-[2px] w-14 bg-[#C89D3C]" />

            <div className="reveal-item mx-auto mt-4 flex flex-wrap justify-center gap-2.5">
              {BUSINESS_VERTICALS.map((v, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <PerimeterFillButton
                    key={v.id}
                    active={isSelected}
                    onClick={() => handleSelectVertical(idx)}
                    ariaPressed={isSelected}
                    radius={4}
                    className="min-h-[40px] px-4 py-2 text-xs font-medium sm:text-sm"
                    inactiveClassName="border border-[#E5E2DC] bg-white hover:border-[#0F233C]/40"
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <span className="perimeter-subtext tabular-nums">{v.index}</span>
                      <span>{v.shortLabel}</span>
                    </span>
                  </PerimeterFillButton>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Desktop Asymmetric Sticky Split-Screen | Mobile Clean Stacked Cards */}
        <div
          ref={trackRef}
          className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left Column: Scrollable Vertical Chapters with Smooth Scrubbed Gold Rail */}
          <div className="relative lg:col-span-6 lg:pl-8">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-0 top-4 hidden w-[2px] bg-[#E5E2DC] lg:block"
            >
              <div
                ref={progressRailRef}
                className="h-full w-full origin-top bg-[#C89D3C]"
                style={{ transform: 'scaleY(0)' }}
              />
            </div>

            <div className="space-y-8 lg:space-y-24">
              {BUSINESS_VERTICALS.map((vertical, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={vertical.id}
                    id={vertical.id}
                    onMouseEnter={() => {
                      if (isDesktop) setActiveIndex(idx);
                    }}
                    className={`scroll-mt-20 rounded-sm border bg-white p-6 transition-colors duration-200 sm:p-8 lg:scroll-mt-[248px] ${
                      isActive
                        ? 'border-[#E5E2DC] border-l-2 border-l-[#C89D3C]'
                        : 'border-[#E5E2DC] hover:border-[#0F233C]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-4">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-lg font-semibold tabular-nums text-[#0F233C]">
                          {vertical.index}
                        </span>
                        <span className="text-sm font-medium text-[#3A3F4B]">
                          Business Vertical {vertical.letter}
                        </span>
                      </div>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isActive ? 'bg-[#C89D3C]' : 'bg-[#E5E2DC]'
                        }`}
                      />
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-3xl">
                      {vertical.letter}. {vertical.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-[#3A3F4B]">
                      {vertical.summary}
                    </p>

                    {/* Mobile Inline Photography with Architectural Bottom Caption Overlay */}
                    <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-sm border border-[#E5E2DC] bg-[#0F233C] lg:hidden">
                      <img
                        src={vertical.image}
                        alt={vertical.imageAlt}
                        className="h-full w-full object-cover object-center"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(15, 35, 60, 0.9) 0%, rgba(15, 35, 60, 0.28) 48%, transparent 100%)',
                        }}
                      />
                      <div className="pointer-events-none absolute inset-x-4 bottom-4 text-[#FAF8F5]">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#D1D9E6]">
                          <span className="tabular-nums">{vertical.index}</span>
                          <span className="h-[2px] w-4 bg-[#C89D3C]" />
                          <span>{vertical.standardFocus}</span>
                        </div>
                        <div className="mt-1 font-display text-base font-semibold text-[#FAF8F5]">
                          {vertical.letter}. {vertical.title}
                        </div>
                      </div>
                    </div>

                    <div className="mt-7 border-t border-[#E5E2DC] pt-5">
                      <div className="mb-3.5 text-xs font-semibold text-[#181A1F]">
                        Key Capabilities &amp; Scope
                      </div>
                      <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                        {vertical.services.map((service) => (
                          <li
                            key={service}
                            className="flex items-start gap-2 text-sm leading-snug text-[#3A3F4B]"
                          >
                            <ArrowRight
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#C89D3C]"
                              aria-hidden="true"
                            />
                            <span>{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Sticky Visual Stage: Stationary Curtain Wipe (clip-path) Synchronized 1:1 with Left Cards */}
          {isDesktop && (
            <div className="hidden lg:col-span-6 lg:block">
              <div className="sticky top-[224px] pb-6">
                <div className="reveal-media relative h-[min(460px,calc(100dvh-256px))] min-h-[340px] overflow-hidden rounded-sm border border-[#0F233C]/15 bg-[#0F233C] xl:h-[min(510px,calc(100dvh-264px))]">
                  {BUSINESS_VERTICALS.map((vertical, idx) => (
                    <div
                      key={vertical.id}
                      ref={(el) => {
                        layerRefs.current[idx] = el;
                      }}
                      className="absolute inset-0 overflow-hidden"
                      style={{
                        zIndex: idx + 1,
                        clipPath: idx === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
                      }}
                    >
                      <img
                        src={vertical.image}
                        alt={vertical.imageAlt}
                        className="h-full w-full object-cover object-center"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(15, 35, 60, 0.92) 0%, rgba(15, 35, 60, 0.28) 46%, rgba(15, 35, 60, 0.14) 100%)',
                        }}
                      />
                      <div className="pointer-events-none absolute inset-x-6 bottom-6 z-10">
                        <div className="inline-block rounded-sm border border-white/15 bg-[#0F233C]/90 px-5 py-4 text-[#FAF8F5]">
                          <div className="flex items-center gap-2.5">
                            <span className="font-display text-xs font-semibold tabular-nums text-[#D1D9E6]">
                              {vertical.index}
                            </span>
                            <span className="h-[2px] w-6 bg-[#C89D3C]" />
                            <span className="text-xs font-medium text-[#D1D9E6]">
                              {vertical.standardFocus}
                            </span>
                          </div>
                          <div className="mt-1.5 font-display text-lg font-semibold text-[#FAF8F5]">
                            {vertical.letter}. {vertical.title}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
