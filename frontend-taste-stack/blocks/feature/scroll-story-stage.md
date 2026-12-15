---
name: scroll-story-stage
category: feature
dial_compatibility:
  variance: [6, 10]
  motion: [5, 10]
  density: [2, 4]
when_to_use: "Product architecture walkthroughs, hardware reveals, or multi-step workflow demos that unfold as the visitor scrolls."
not_for: "Dense pricing matrices or long documentation lists."
stack: ["react", "next", "tailwind", "motion", "gsap"]
---

# Scroll Story Stage

## 1. Visual Sketch
```
+-------------------------------------------------------------------+
|  Section Heading (Vertical Stack)                                 |
|  Short 1-sentence intro (<= 20 words)                             |
+-------------------------------------------------------------------+
|        /-------------------------------------------------\        |
|       /   [ ScrollDepthStage: rotates flat from 14deg -> 0deg     |
|      /      and scales 0.92 -> 1.0 as user scrolls into view ]    |
|     \-------------------------------------------------------/     |
+-------------------------------------------------------------------+
```

## 2. Props API
```ts
export interface ScrollStoryStageProps {
  heading: string;
  summary: string;
  children: React.ReactNode;
}
```

## 3. Code Sketch
```tsx
// components/sections/ScrollStorySection.tsx
import { ScrollDepthStage } from "@/components/motion/ScrollDepthStage";

export function ScrollStorySection({
  heading,
  summary,
  children,
}: ScrollStoryStageProps) {
  return (
    <section className="py-24 px-4">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            {heading}
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            {summary}
          </p>
        </div>
        <ScrollDepthStage>
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
            {children}
          </div>
        </ScrollDepthStage>
      </div>
    </section>
  );
}
```

## 4. Mobile Fallback
- `ScrollDepthStage` scales proportionally (`w-full`); ensure inner media uses responsive aspect ratio (`aspect-video` or `aspect-[16/10]`) so no horizontal overflow occurs at `375px`.

## 5. Motion Variants
- **Band 1-3:** Omit `ScrollDepthStage` and render the framed container flat.
- **Band 4-7:** Use `ScrollDepthStage` (`useScroll` + `useTransform` on `rotateX`, `scale`, `opacity`, `y`).
- **Band 8-10:** Combine `ScrollDepthStage` or swap with `StickyStack` (`SKILL.md` Section 5.A) for multi-beat spatial card transitions.
- **Reduced motion:** `ScrollDepthStage` renders children flat with zero transform when `useReducedMotion()` is true.

## 6. Dark-Mode Notes
- Keep `border-zinc-200 dark:border-zinc-800` hairline crisp; avoid neon outer drop-shadows.

## 7. Anti-Patterns
- Using `div`-based fake UI screenshots inside the stage instead of a real screenshot, live interactive preview, or real 3D canvas.
- Using `window.addEventListener("scroll")` instead of `motion/react` `useScroll()`.
- Mixing GSAP `ScrollTrigger` on the same DOM node as `ScrollDepthStage`.

## 8. References
- `BOILERPLATES.md` (`ScrollDepthStage.tsx`)
- `SKILL.md` (Sections 4.8 and 5.D)
