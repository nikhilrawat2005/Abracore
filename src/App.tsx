import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PhilosophyBanner } from './components/PhilosophyBanner';
import { VerticalsSection } from './components/VerticalsSection';
import { FacilityBlueprint } from './components/FacilityBlueprint';
import { IndustriesSection } from './components/IndustriesSection';
import { ApproachSection } from './components/ApproachSection';
import { PartnershipsSection } from './components/PartnershipsSection';
import { WhyAndVisionSection } from './components/WhyAndVisionSection';
import { SolutionConfigurator } from './components/SolutionConfigurator';
import { ContactAndFooter } from './components/ContactAndFooter';
import { ScrollProgressRail } from './components/motion/ScrollProgressRail';
import { useActiveSection } from './hooks/useActiveSection';
import type { InquiryPrefill, InquiryType } from './data/abracoreContent';
import { prefersReducedMotion } from './utils/motion';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | null>(null);
  const { activeHref, lockActiveSection } = useActiveSection();

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Hold scroll briefly during the 1.4s opening intro beat, then resume smoothly
    lenis.stop();
    const resumeTimer = window.setTimeout(() => {
      lenis.start();
    }, 1450);

    lenis.on('scroll', ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const onFontsOrLoad = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(onFontsOrLoad);
    window.addEventListener('load', onFontsOrLoad);

    return () => {
      window.clearTimeout(resumeTimer);
      window.removeEventListener('load', onFontsOrLoad);
      gsap.ticker.remove(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Opening choreographed intro timeline (runs synchronously before first paint via useLayoutEffect)
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const navEl = rootRef.current?.querySelector('[data-intro-nav]');
      const leftEls = rootRef.current?.querySelectorAll('[data-hero-enter-left]');
      const fadeEls = rootRef.current?.querySelectorAll('[data-hero-fade]');

      if (navEl) gsap.set(navEl, { yPercent: -100, opacity: 0 });
      if (leftEls?.length) gsap.set(leftEls, { x: -64, opacity: 0 });
      if (fadeEls?.length) gsap.set(fadeEls, { opacity: 0 });

      const tl = gsap.timeline();

      // Beat 1 (0.55s): Navbar drops cleanly from top edge
      if (navEl) {
        tl.to(navEl, { yPercent: 0, opacity: 1, duration: 0.75, ease: 'power3.out' }, 0.55);
      }

      // Beat 2 (0.70s): Hero headline, tagline, and body paragraphs glide in from left
      if (leftEls?.length) {
        tl.to(
          leftEls,
          { x: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: 'power3.out' },
          0.7
        );
      }

      // Beat 3 (1.05s): CTA buttons and commitment strip cleanly fade in
      if (fadeEls?.length) {
        tl.to(fadeEls, { opacity: 1, duration: 0.65, ease: 'power2.inOut' }, 1.05);
      }
    }, rootRef.current);

    return () => ctx.revert();
  }, []);

  const handleNavigate = useCallback(
    (href: string, offset = -64) => {
      const target = document.querySelector(href);
      if (!target) return;

      lockActiveSection(href);

      if (lenisRef.current) {
        lenisRef.current.start();
        const scrollMargin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
        lenisRef.current.scrollTo(target as HTMLElement, { offset: scrollMargin ? 0 : offset });
      } else {
        target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    },
    [lockActiveSection],
  );

  const handlePrefillInquiry = useCallback(
    (inquiryType: InquiryType, message: string) => {
      setInquiryPrefill({
        inquiryType,
        message,
        nonce: Date.now(),
      });
      handleNavigate('#contact');
    },
    [handleNavigate],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef} className="min-h-screen overflow-x-clip bg-[#FAF8F5] text-[#181A1F]">
        <ScrollProgressRail />
        <Navbar activeSection={activeHref} onNavigate={handleNavigate} />
      <main>
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection />
        <VerticalsSection onNavigate={handleNavigate} />
        <FacilityBlueprint onSelectZoneForInquiry={handlePrefillInquiry} />
        <IndustriesSection />
        <PhilosophyBanner />
        <ApproachSection />
        <PartnershipsSection />
        <WhyAndVisionSection />
        <SolutionConfigurator onApplyBlueprint={handlePrefillInquiry} />
        <ContactAndFooter onNavigate={handleNavigate} prefill={inquiryPrefill} />
      </main>
    </div>
    </MotionConfig>
  );
}

export default App;
