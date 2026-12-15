---
name: spatial-3d-hero
category: hero
dial_compatibility:
  variance: [7, 10]
  motion: [5, 10]
  density: [2, 4]
when_to_use: "Product launches, developer platforms, fintech, or hardware sites where a spatial 3D centerpiece reinforces the core product metaphor above the fold."
not_for: "Public-sector, healthcare compliance, or editorial manifesto pages where heavy WebGL distracts from trust."
stack: ["react", "next", "tailwind", "motion", "r3f-or-cobe-or-css3d"]
---

# Spatial 3D Hero

## 1. Visual Sketch
```
+-------------------------------------------------------------------+
|  [Brand]                     Nav Links (1 line)       [Action CTA]|
+-------------------------------------------------------------------+
|                                  |                                |
|  Eyebrow (optional, <=1)         |    [ 3D Scene / Globe /        |
|  Bold 2-Line Headline            |      PerspectiveCard3D ]       |
|  Sharp <=20-word subtext         |    (frames right column cleanly|
|  [Primary CTA]  [Secondary CTA]  |     with static fallback)      |
|                                  |                                |
+-------------------------------------------------------------------+
```

## 2. Props API
```ts
export interface SpatialHeroProps {
  eyebrow?: string;
  headline: string;
  subtext: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  visualSlot: React.ReactNode;
}
```

## 3. Code Sketch
```tsx
// app/components/SpatialHero.tsx (Server Component shell; visualSlot is a 'use client' leaf)
import { MagneticButton } from "@/components/react-bits/MagneticButton";
import { SplitText } from "@/components/react-bits/SplitText";

export function SpatialHero({
  eyebrow,
  headline,
  subtext,
  primaryCta,
  secondaryCta,
  visualSlot,
}: SpatialHeroProps) {
  return (
    <section className="relative min-h-[100dvh] pt-24 pb-16 flex items-center">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-6">
          {eyebrow && (
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-400">
              {eyebrow}
            </p>
          )}
          <SplitText
            as="h1"
            text={headline}
            trigger="mount"
            className="text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-6xl"
          />
          <p className="max-w-lg text-base text-zinc-600 dark:text-zinc-400">
            {subtext}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton href={primaryCta.href} variant="primary">
              {primaryCta.label}
            </MagneticButton>
            {secondaryCta && (
              <MagneticButton href={secondaryCta.href} variant="secondary">
                {secondaryCta.label}
              </MagneticButton>
            )}
          </div>
        </div>
        <div className="lg:col-span-6 flex items-center justify-center">
          {visualSlot}
        </div>
      </div>
    </section>
  );
}
```

## 4. Mobile Fallback
- Below `lg` (`< 1024px`), grid collapses to 1 column with copy stacked cleanly above `visualSlot`.
- Cap `visualSlot` height on `< 768px` (`max-h-[340px]`) so primary CTA remains visible without awkward scrolling.

## 5. Motion Variants
- **Band 1-3:** Replace `SplitText` and `MagneticButton` with static semantic tags; pass a static high-resolution image or `PerspectiveCard3D` without tilt.
- **Band 4-7:** Use `SplitText` on mount + `Globe3D` or `PerspectiveCard3D` with subtle hover depth.
- **Band 8-10:** Use `SceneCanvas` (R3F) or `Spline` via `next/dynamic(..., { ssr: false })` paired with `SmoothScroll`.
- **Reduced motion:** `SplitText`, `MagneticButton`, `Globe3D`, and `SceneCanvas` all honor `useReducedMotion()`.

## 6. Dark-Mode Notes
- Match `SceneCanvas` / `Globe3D` base and accent RGB values to the active theme or locked `DESIGN.md` accent. Never leave pure `#000000` or `#ffffff` backgrounds.

## 7. Anti-Patterns
- Putting the 3D `<canvas>` behind centered text with low contrast (`< 4.5:1`).
- Exceeding 4 text elements in the hero stack or adding a `Scroll down` cue at the bottom.
- Rendering logo walls inside the hero instead of placing them below the fold.

## 8. References
- `BOILERPLATES.md` (`SceneCanvas.tsx`, `Globe3D.tsx`, `PerspectiveCard3D.tsx`, `SplitText.tsx`, `MagneticButton.tsx`)
- `3D-AND-SCROLL-IDEAS.md` (Section 2 Niche Matrix and Section 3 Storyboard)
