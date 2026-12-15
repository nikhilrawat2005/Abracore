import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/motion';

gsap.registerPlugin(ScrollTrigger);

function visibleOnly(nodeList: NodeListOf<Element>): HTMLElement[] {
  return Array.from(nodeList).filter(
    (node): node is HTMLElement => node instanceof HTMLElement && node.getClientRects().length > 0
  );
}

/**
 * Wires cohesive ScrollTrigger transitions inside a section:
 * - `.reveal-heading`: staggered upward reveal (y: 24 -> 0, opacity: 0 -> 1, power3.out)
 * - `.reveal-rule`: brushed-gold horizontal divider expand (scaleX: 0 -> 1, origin left)
 * - `.reveal-item`: row-batched staggered card / block entrance as each item enters viewport
 * - `.reveal-media`: subtle scale settle (scale: 1.04 -> 1) when entering viewport
 */
export function useSectionReveal(sectionRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const el = sectionRef.current;
    const ctx = gsap.context(() => {
      const headings = visibleOnly(el.querySelectorAll('.reveal-heading'));
      if (headings.length > 0) {
        gsap.fromTo(
          headings,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      const rules = visibleOnly(el.querySelectorAll('.reveal-rule'));
      if (rules.length > 0) {
        gsap.fromTo(
          rules,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      const items = visibleOnly(el.querySelectorAll('.reveal-item'));
      if (items.length > 0) {
        gsap.set(items, { y: 24, opacity: 0 });
        ScrollTrigger.batch(items, {
          start: 'top 96%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.06,
              ease: 'power3.out',
              overwrite: true,
            });
          },
        });
      }

      const media = visibleOnly(el.querySelectorAll('.reveal-media'));
      media.forEach((m) => {
        gsap.fromTo(
          m,
          { scale: 1.04 },
          {
            scale: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: m,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [sectionRef]);
}
