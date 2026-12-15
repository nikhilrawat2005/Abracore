# Frontend Taste Stack

A portable, drop-in frontend engineering system combining anti-slop art direction, brand `DESIGN.md` tokens, niche-aware 3D and scroll choreography ideation, React Three Fiber / `cobe` / Spline / Vanta WebGL, synchronized Lenis + GSAP + Motion physics, curated open-source primitives, Vercel Web Interface Guidelines auditing, and Playwright CLI browser QA.

---

## Directory Map

| File / Folder | Purpose |
|---|---|
| `SKILL.md` | Core TasteSkill (`design-taste-frontend`) rules: Brief Inference, Dials, Design System Map, anti-slop guardrails, zero em-dash ban, and Section 14 Pre-Flight Check. |
| `3D-AND-SCROLL-IDEAS.md` | Niche-to-3D concept engine, 4-tier 3D picker (CSS 3D, `cobe`/Canvas, React Three Fiber, Vanta), 3-beat scroll storyboard, and 60fps WebGL performance rules. |
| `DESIGN-MD-GUIDE.md` | How to combine TasteSkill modes with `VoltAgent/awesome-design-md` brand `DESIGN.md` token files. |
| `REPOS-AND-PRIMITIVES.md` | Curated registry of verified UI/3D/motion repos (`motion-primitives`, `react-bits`, `magicui`, `vaul`, `sonner`, `cobe`, `r3f`, `spline`) + anti-slop sanitization rules. |
| `MOTION-AND-WEBGL.md` | Implementation rulebook for `lenis`, `gsap` + `@gsap/react`, `motion/react`, Track 1 modern 3D (`@react-three/fiber` / `cobe` / `Spline`), and Track 2 legacy `vanta` (`three@0.134.2`). |
| `BOILERPLATES.md` | Production TypeScript/React templates: `SmoothScroll`, `VantaBackground`, `SplitText`, `SpotlightCard`, `MagneticButton`, `PerspectiveCard3D`, `ScrollDepthStage`, `Globe3D`, and `SceneCanvas`. |
| `blocks/` | Standalone canonical block recipes (`spatial-3d-hero.md`, `scroll-story-stage.md`, `asymmetric-bento.md`) matching `SKILL.md` Section 12. |
| `web-design-guidelines/` | Vercel Labs `web-design-guidelines` skill (`SKILL.md` + `references/command.md`) for `file:line` accessibility, focus, forms, hydration, i18n, and performance audits. |
| `scripts/apply-taste-stack.mjs` | Zero-dependency diagnostic & setup script (`--scaffold-rules` creates `.agents/rules/frontend-taste.md` for automatic agent discovery). |
| `scripts/audit-frontend.mjs` | Zero-dependency Node script scanning target project code for em-dashes, `h-screen`, scroll listeners, `transition-all`, missing `'use client'`, package conflicts, AI-purple defaults, and eyebrow count violations. |
| `PLAYWRIGHT-QA.md` | Machine-level setup and automated browser QA runbook using `@playwright/cli`. |
| `MASTER-PROMPT.md` | Quick-trigger and full execution prompts to run this entire stack in any new or existing React/Next.js project. |

---

## One-Time Machine Setup (Playwright CLI)

Everything inside this folder is portable markdown specs, scripts, and templates, except Playwright CLI which runs as a global terminal tool:

```bash
npm install -g @playwright/cli@latest
playwright-cli install-browser chromium
```

(Or invoke without global install via `npx @playwright/cli`.)

---

## Instant Drop-In Workflow for Any React / Next.js Project

1. Copy this `frontend-taste-stack` folder into the root of your target project.
2. Run the diagnostic (and optionally scaffold `.agents/rules/frontend-taste.md` so AI agents discover it automatically):
   ```bash
   node frontend-taste-stack/scripts/apply-taste-stack.mjs . --scaffold-rules
   ```
3. Optional: If targeting a specific brand aesthetic from `VoltAgent/awesome-design-md`, fetch its `DESIGN.md` into the project root (see `DESIGN-MD-GUIDE.md`).
4. Paste the prompt from `MASTER-PROMPT.md` into your AI coding agent and provide your project brief or target routes.
