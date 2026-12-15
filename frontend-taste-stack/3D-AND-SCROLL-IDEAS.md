# 3D and Scroll Choreography Ideation Engine

This guide extends `SKILL.md` and `MOTION-AND-WEBGL.md` so the agent invents **niche-specific 3D and scroll-driven experiences** instead of dropping generic glowing blobs or Vanta fog behind every hero.

Read the brief first (`SKILL.md` Section 0), pick the lightest 3D tier that delivers the concept, and build a 3-beat scroll storyboard before writing code.

---

## 1. Pick the Right 3D Tier (Lightest Viable Architecture)

Do not jump straight to heavy Three.js scenes when CSS 3D depth or a 5 KB WebGL globe solves the brief faster and hits 60fps on mobile.

| Tier | Stack | Bundle Impact | Best Used For | Mobile & Fallback |
|---|---|---|---|---|
| **Tier A: Spatial CSS 3D & Scroll Depth** | `motion/react` (`useScroll`, `useTransform`, `useSpring`) + CSS `perspective` | 0 KB extra | Tilting product/UI mockups, layered Z-depth hero cards, perspective stage unfolds on scroll | Collapse `rotateX`/`rotateY` tilt on `(pointer: coarse)` and `prefers-reduced-motion` |
| **Tier B: Lightweight Purpose-Built 3D** | `cobe` (< 5 KB WebGL globe) OR `ScrollFrameCanvas` (image sequence on `<canvas>`) | < 10 KB | Global networks, latency/edge maps, hardware/physical product 360 scroll-scrub | Static high-res poster frame under `prefers-reduced-motion` or WebGL failure |
| **Tier C: True Interactive 3D Scene** | `@react-three/fiber` + `@react-three/drei` (or `@splinetool/react-spline`) | 150 KB+ (lazy) | Real-time 3D geometry, PBR lighting, shader distortion, GSAP/scroll camera fly-throughs | Dynamic import (`ssr: false`), WebGL `ErrorBoundary`, `dpr={[1, 1.5]}`, static visual fallback |
| **Tier D: Ambient Shader Backdrop** | `vanta` (`three@0.134.2` pinned) | ~180 KB (lazy) | Atmospheric fog/waves/dots behind editorial or agency heroes (max 1 per page) | Static gradient/surface fallback; NEVER combine in the same project as Tier C (`@react-three/fiber`) |

**Critical Version Lock:**
- If using **Tier C** (`@react-three/fiber` + `@react-three/drei`):
  - **React 19** requires `@react-three/fiber@^9` and matching `@react-three/drei@^10` + modern `three` (`@types/three`).
  - **React 18** requires `@react-three/fiber@^8` and `@react-three/drei@^9`.
- **NEVER install `vanta` (`three@0.134.2`) and `@react-three/fiber` in the same `package.json`.** Their `three` version requirements conflict at runtime.

---

## 2. Niche-to-3D Concept Matrix (Think From the Domain)

Before designing, match the project's niche to a specific 3D + scroll concept:

| Niche / Domain | Recommended 3D + Scroll Concept | Suggested Tier | Avoid (Vibe-Coded Traps) |
|---|---|---|---|
| **Developer Tools / Infra / Cloud** | Interactive `cobe` global edge network OR scroll-driven exploded architecture stack (API -> Edge -> Storage layers separating along Z-axis) | Tier A or Tier B (`cobe`) | Random floating neon spheres or generic purple mesh waves |
| **AI / Data / Analytics SaaS** | Real-time shader field / wireframe terrain reacting subtly to cursor and scroll depth, transitioning into a sharp product workflow stage | Tier C (R3F shader plane) or Tier A | Matrix rain, glowing brains, purple-cyan neural net cliches |
| **Hardware / Physical Product / Consumer** | Apple-style scroll-scrubbed 3D product rotation/explode (R3F camera rig or `ScrollFrameCanvas` frame sequence) + `PerspectiveCard3D` specs | Tier B (Canvas) or Tier C (R3F) | Auto-spinning low-poly models that fight user scroll |
| **Fintech / Payments / Banking** | Metallic/glass `PerspectiveCard3D` card stack that fans out on scroll + `cobe` settlement globe with restrained accent arcs | Tier A + Tier B (`cobe`) | Neon crypto coins, dark-purple gradient grids |
| **Creative Studio / Portfolio / Architecture** | Kinetic typography depth planes + `HorizontalPan` showcase gallery with velocity-based skew + custom R3F/Spline centerpiece | Tier A + GSAP `HorizontalPan` or Tier C | 5 different scroll hijacks on one page |
| **E-commerce / Luxury / Artisan** | Tactile 3D hover tilt on hero lookbook, smooth `Lenis` scroll pacing, parallax depth crops on editorial photography | Tier A + `Lenis` | Heavy WebGL backdrops slowing LCP past 2.5s |
| **Healthcare / GovTech / Regulated** | **Zero 3D WebGL.** Use crisp spatial elevation, clean `motion/react` `whileInView` reveals, and calm pacing (`MOTION_INTENSITY <= 4`) | None / Minimal Tier A | Any decorative 3D canvas or scroll hijack |

---

## 3. The 3-Beat Scroll Storyboard (Required for `MOTION_INTENSITY >= 6`)

Every scroll-driven 3D or pinned section must follow a deliberate 3-beat narrative rather than random parallax:

1. **Beat 1: Hook (Above the Fold, `0%` scroll)**
   - The 3D centerpiece or spatial card is immediately legible inside `min-h-[100dvh]`, frames the headline (never covers it), and leaves the primary CTA clean and clickable.
2. **Beat 2: Spatial Transformation (`15% to 75%` scroll)**
   - As the user scrolls, ONE primary property evolves cleanly: camera angle orbits to reveal depth, stacked layers separate along Z/Y (`ScrollDepthStage`), or the product rotates to highlight 3 callout specs.
   - Keep text beats short (<= 20 words per step) and synchronized with visual progress.
3. **Beat 3: Resolution & Handoff (`75% to 100%` scroll)**
   - Motion settles cleanly into a crisp static layout or conversion block without snapping, overlapping, or leaving invisible (`opacity: 0`) sections behind.

---

## 4. Scroll-Linked 3D Performance Rules (Non-Negotiable)

1. **Zero `setState` inside `useFrame` or scroll callbacks:** Mutate Three.js object refs (`meshRef.current.rotation.y`, `camera.position.z`) or Motion `useMotionValue` directly inside `useFrame((state, delta) => ...)`. Never trigger React re-renders at 60/120fps.
2. **Cap Pixel Ratio:** Always pass `dpr={[1, 1.5]}` (or `[1, 2]` max) on R3F `<Canvas>`. Uncapped `devicePixelRatio` on Retina screens renders 9x more pixels and drops frame rate.
3. **Pause Off-Screen Canvases:** Use `IntersectionObserver` to toggle `frameloop="always"` vs `frameloop="never"` (or pause `cobe` animation) when the 3D section scrolls out of the viewport.
4. **Wrap Every WebGL Canvas in an `ErrorBoundary` + Static Fallback:** Laptops with disabled hardware acceleration or exhausted WebGL contexts must render a crisp static fallback instead of a white crash screen.
5. **Respect `prefers-reduced-motion`:** When reduced motion is active, disable auto-rotation, Lenis inertia, and scrubbed 3D camera movement; render the 3D scene in a clean static hero pose or swap to the fallback image.
6. **Never Mix GSAP and `motion/react` on the Same DOM Element:** If GSAP pins a wrapper (`StickyStack` / `HorizontalPan`), keep R3F `<Canvas>` or `motion` cards inside independent child containers.
