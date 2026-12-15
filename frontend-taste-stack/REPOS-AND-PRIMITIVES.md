# Curated Repositories and Component Registries

Use this registry to pull proven, production-grade primitives on demand instead of reinventing wheels or copying bloated "AI template" code.

Every imported component MUST be sanitized against `SKILL.md` (locked palette, locked corner radius, single icon family, `'use client'` leaf isolation, `prefers-reduced-motion`, and zero em-dashes or en-dashes).

---

## 1. Design Memory & Brand Tokens

### `VoltAgent/awesome-design-md`
- **What it gives you:** Reverse-engineered `DESIGN.md` token files from real products (Vercel, Linear, Stripe, Apple, Notion, Claude, Supabase, Raycast, Airbnb, and more).
- **Fetch command (run in target project root):**
  ```bash
  curl -fsSL https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/<brand>/DESIGN.md -o DESIGN.md
  ```
- **Rule:** See `DESIGN-MD-GUIDE.md` for precedence between `DESIGN.md` and `SKILL.md`.

---

## 2. Owned UI & Tactile Physics Primitives

### `shadcn/ui` (Base Component Ownership)
- **Install:** `npx shadcn@latest init` then `npx shadcn@latest add <component>`
- **Sanitization rule:** Never ship raw default shadcn styling on marketing pages. Align radius, surface contrast, and borders to your declared `DESIGN.md` or locked token system.

### `emilkowalski/vaul` & `emilkowalski/sonner` (Drawers & Toasts)
- **What it gives you:** Native-feeling spring drawer sheets (`vaul`) and stacked notifications (`sonner`).
- **Install:**
  ```bash
  npm install vaul sonner
  ```
- **When to use:** Mobile bottom sheets, slide-over filter/cart drawers, and crisp non-blocking feedback toasts.

---

## 3. Refined Motion & Interactive Component Registries

### `ibelick/motion-primitives` (Clean, Restrained Motion Components)
- **Best for:** Subtle text reveals, sliding tabs, morphing dialogs, border trails, and editorial micro-interactions that feel crafted rather than flashy.
- **Add command:**
  ```bash
  npx shadcn@latest add @motion-primitives/<component-name>
  ```
  (Example: `npx shadcn@latest add @motion-primitives/text-effect`)

### `DavidHDev/react-bits` (Creative Interactive Primitives)
- **Best for:** `SplitText`, `SpotlightCard`, `MagneticButton`, interactive grids, and spatial showcases (`-TS-TW` TypeScript + Tailwind variants).
- **Add command:**
  ```bash
  npx shadcn@latest add @react-bits/<ComponentName>-TS-TW
  ```
  (Or `npx jsrepo@latest add https://reactbits.dev/r/<ComponentName>-TS-TW`)

### `magicuidesign/magicui` (Landing & Showcase Patterns)
- **Best for:** Asymmetric bento grids, single-page marquee strips (max 1 per page), animated beams, and globe/orbit visuals.
- **Add command:**
  ```bash
  npx shadcn@latest add @magicui/<component-name>
  ```
- **Strict Sanitization Rule for MagicUI / React Bits:**
  1. Strip any default `#8b5cf6` / `#a855f7` / `#ec4899` AI-purple or rainbow gradients immediately. Replace with your single locked accent or neutral alpha.
  2. Enforce `prefers-reduced-motion` (`useReducedMotion()`).
  3. Never mount more than 1 marquee or 1 animated beam cluster on a single page.
  4. Replace any bundled Lucide icons if your project uses Phosphor, Tabler, HugeIcons, or Radix Icons.

---

## 4. 3D, WebGL & Scroll Choreography

### `pmndrs/react-three-fiber` + `pmndrs/drei` (True Interactive 3D)
- **Best for:** Custom 3D product scenes, PBR shaders, scroll-linked camera rigs, interactive 3D geometry.
- **Install (check React version first!):**
  - **React 19:** `npm install three @types/three @react-three/fiber@^9 @react-three/drei@^10`
  - **React 18:** `npm install three @types/three @react-three/fiber@^8 @react-three/drei@^9`
- **Boilerplate:** See `SceneCanvas.tsx` in `BOILERPLATES.md`.

### `shuding/cobe` (< 5 KB Interactive 3D Globe)
- **Best for:** Global SaaS, edge infrastructure, fintech settlements, and logistics hero/region sections without heavy Three.js bundles.
- **Install:** `npm install cobe`
- **Boilerplate:** See `Globe3D.tsx` in `BOILERPLATES.md`.

### `@splinetool/react-spline` (Designer-Built 3D Scenes)
- **Best for:** Custom sculpted 3D scenes exported from Spline.
- **Install:** `npm install @splinetool/react-spline`
- **SSR Rule:** Always load via `next/dynamic(..., { ssr: false })` with a dimensioned loading skeleton and `prefers-reduced-motion` fallback.

### `darkroomengineering/lenis` + `greensock/GSAP` + `motiondivision/motion`
- **Best for:** Synchronized inertial scrolling (`lenis` with `autoRaf: false` driven by `gsap.ticker`), pinned scroll narratives (`ScrollTrigger`), and zero-re-render pointer physics (`useMotionValue`, `useSpring`, `useScroll`).
- **Install:** `npm install lenis gsap @gsap/react motion`

### `tengbao/vanta` (Legacy Ambient Shaders Only)
- **Install:** `npm install vanta three@0.134.2 && npm install -D @types/three@0.134.2`
- **Compatibility Warning:** NEVER install alongside `@react-three/fiber`. Vanta requires `three@0.134.2`.
