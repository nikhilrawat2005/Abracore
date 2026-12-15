import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TRACKED_ZONES: Array<{ triggerSelector: string; navHref: string | null }> = [
  { triggerSelector: '#home', navHref: null },
  { triggerSelector: '#about', navHref: '#about' },
  { triggerSelector: '#solutions', navHref: '#solutions' },
  { triggerSelector: '#facility-blueprint', navHref: '#solutions' },
  { triggerSelector: '#industries', navHref: '#industries' },
  { triggerSelector: 'section[aria-label="Business Philosophy"]', navHref: '#industries' },
  { triggerSelector: '#approach', navHref: '#approach' },
  { triggerSelector: '#partnerships', navHref: '#partnerships' },
  { triggerSelector: '#why-abracore', navHref: null },
  { triggerSelector: '#configurator', navHref: null },
  { triggerSelector: '#contact', navHref: '#contact' },
  { triggerSelector: 'footer', navHref: '#contact' },
];

/**
 * Continuously tracks the currently visible primary section via GSAP ScrollTrigger
 * while holding a brief programmatic lock when navigating via Navbar click to avoid
 * intermediate section flicker during Lenis smooth scrolling.
 */
export function useActiveSection() {
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const clickLockUntilRef = useRef<number>(0);

  const lockActiveSection = useCallback((href: string) => {
    const resolvedHref = href.startsWith('#vertical-') ? '#solutions' : href;
    const isNavItem = [
      '#about',
      '#solutions',
      '#industries',
      '#approach',
      '#partnerships',
      '#contact',
    ].includes(resolvedHref);
    clickLockUntilRef.current = performance.now() + 1150;
    setActiveHref(isNavItem ? resolvedHref : null);
  }, []);

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    TRACKED_ZONES.forEach(({ triggerSelector, navHref }) => {
      const el = document.querySelector(triggerSelector);
      if (!el) return;

      const updateIfUnlocked = () => {
        if (performance.now() < clickLockUntilRef.current) return;
        setActiveHref(navHref);
      };

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: updateIfUnlocked,
        onEnterBack: updateIfUnlocked,
      });
      triggers.push(st);
    });

    return () => {
      triggers.forEach((st) => st.kill());
    };
  }, []);

  return { activeHref, lockActiveSection };
}
