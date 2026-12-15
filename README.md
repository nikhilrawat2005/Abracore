# ABRACORE GLOBAL PRIVATE LIMITED

Official corporate engineering and industrial solutions website for **ABRACORE GLOBAL PRIVATE LIMITED** (`https://kai-kodes.github.io/Abracore/`).

Designed for procurement leaders, plant engineers, EPC contractors, and PSU stakeholders across heavy industry, the site pairs high-contrast editorial typography with 2D architectural vector schematics, interactive solution tooling, and restrained GSAP ScrollTrigger choreography.

## Live Deployment

- **GitHub Pages:** https://kai-kodes.github.io/Abracore/
- **Repository:** https://github.com/Kai-Kodes/Abracore

## Key Architectural Modules

- **`src/components/PerimeterFillButton.tsx`**: Responsive `ResizeObserver`-backed button/anchor wrapper rendering a bottom-left origin `1.5px` Navy (`#0F233C`) SVG perimeter trace (`0.38s`, `ease-in-out`) followed simultaneously by an interior `#0F233C` fill and `#FAF8F5` text/icon inversion (`0.25s`, `ease-in-out`). Applied consistently across the standardized-width desktop `Navbar`, `VerticalsSection` directory pills, `FacilityBlueprint` zone selector tabs, and `IndustriesSection` 9-sector cards.
- **`src/components/VerticalsSection.tsx`**: Asymmetric desktop sticky split-screen showcase for the four business verticals (HSE & Safety Consulting, Engineering & EPC Solutions, Safety Technology & Digitalisation, and Industrial Products & Technology Representation). Features tabular numeric indexing (`01` through `04`), selector pills stacked cleanly below the heading, a ScrollTrigger-scrubbed brushed gold vertical progress rail (`scaleY`), continuous vertical `yPercent` parallax image stack (`scrub: 0.3`), and stacked responsive cards on mobile via `src/hooks/useMediaQuery.ts`.
- **`src/components/FacilityBlueprint.tsx`**: Custom orthographic SVG industrial process plant schematic rendered in `1.5px` Navy (`#0F233C`) and Gold (`#C89D3C`) vector lines with animated circuit signal pulses and four interactive zones (Process & Containment Perimeter, Structural & Piping Infrastructure, Aerial & Control Telemetry Network, and Gas & Fire Detection Manifold) that update an adjacent specification panel and pre-fill the inquiry form.
- **`src/components/SolutionConfigurator.tsx`**: Three-step interactive engagement configurator (Sector selection across 9 industrial domains, Operational Priority multi-select, and Facility Scale) that synthesizes a Recommended Engagement Blueprint with matched Abracore verticals and applicable standards (OISD, DGFASLI, PESO, ISO 45001, Process Safety Management), wiring directly into `#contact`.
- **`src/components/GlobalCorridorMap.tsx` & `src/components/PartnershipsSection.tsx`**: Lightweight SVG dot-matrix world map layered over a dark `#0F233C` maritime logistics backdrop (`partnerships-logistics.webp`), with interactive technology corridor hubs (Europe / DACH, North America, East Asia, Middle East), quadratic Bezier flow arcs terminating in India, and synced transfer-focus cards.
- **`src/components/IndustryIcons.tsx` & `src/components/IndustriesSection.tsx`**: Bespoke `1.5px`-stroke architectural SVG icons tailored to each of the 9 target industrial sectors with CSS stroke-draw hover feedback, paired with an interactive visual preview panel cross-fading across curated sector photography.
- **`src/components/ContactAndFooter.tsx`**: Validated enterprise inquiry form accepting pre-filled scope payloads (`InquiryPrefill`) from both the Facility Blueprint and the Solution Configurator, paired with corporate contact details and legal documentation modals.
- **`src/data/abracoreContent.ts`**: Single structured source of truth for corporate copy, vertical deliverables, industry metadata, methodology steps, corridor coordinates, and asset path resolution (`import.meta.env.BASE_URL`).

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 6
- **Styling & Typography:** Tailwind CSS v4 (`@tailwindcss/vite`), Plus Jakarta Sans (`@fontsource/plus-jakarta-sans`), IBM Plex Sans (`@fontsource/ibm-plex-sans`), and Lucide icons (`lucide-react`)
- **Motion & Smooth Scrolling:** GSAP + ScrollTrigger (`gsap`) paired with Lenis (`lenis`) and reduced-motion guards (`src/utils/motion.ts`)
- **CI/CD:** Automated build and deployment via `.github/workflows/deploy.yml` to GitHub Pages

## Design System

- **Navy Blue:** `#0F233C` (primary dark anchor sections, footer) and `#173152` (elevated dark cards)
- **Brushed Gold:** `#C89D3C` (hover `#B0862B` with metallic diagonal `.btn-gold-sheen` hover sweep, structural accents, active progress indicators, and SVG vector highlights)
- **Off-White & Surface:** `#FAF8F5` (primary editorial background), `#FFFFFF` (elevated light cards), and `#E5E2DC` (hairline borders)
- **Off-Black & Charcoal:** `#181A1F` (primary headings) and `#3A3F4B` (body text on light surfaces)

## Local Development & Build

```bash
# Install dependencies
npm ci

# Start local development server (base path: /)
npm run dev

# Type-check and build production bundle
npm run build

# Build with GitHub Pages base path (/Abracore/)
GITHUB_ACTIONS=true npm run build

# Preview production build locally
npm run preview
```

## Curated Visual & Motion Assets (`public/images/curated/` & `public/videos/`)

Ambient motion video loops are compressed with `ffmpeg` (`-crf 26 -an -movflags +faststart`) for rapid first-frame playback with `hero-refinery.webp` fallback on reduced-motion preferences or failed media load:

- `public/videos/hero-refinery-loop.mp4` (`1920x1080`, `5.0 MB`, `17.3s`): Viewport-stationary seamless forward-reverse boomerang night industrial complex loop clipped to `#home` (Mixkit Stock Video Free License)
- `public/videos/about-engineering-loop.mp4` (`1920x1080`, `6.6 MB`, `15.2s`): Seamless forward-reverse boomerang industrial plant engineering loop for About Us (Mixkit Stock Video Free License)
- `public/videos/plant-infrastructure-loop.mp4` (`1920x1080`, `4.4 MB`): Heavy refinery and power tower atmospheric loop (Mixkit Stock Video Free License)
- `public/videos/logistics-night-loop.mp4` (`1280x720`, `3.0 MB`): Night maritime container terminal operations loop (Mixkit Stock Video Free License)

All raster imagery is optimized to progressive `.webp` (`<= 1920px` wide, `82` quality) and resolved via `import.meta.env.BASE_URL` for GitHub Pages compatibility (`public/images/curated/MANIFEST.md`):

- `hero-refinery.webp` (Hero Backdrop & Refineries Preview): *Godorf Station at Dusk* by Martin Falbisoner (Wikimedia Commons, CC BY-SA 4.0)
- `about-engineering.webp` (About Us): *Cologne Petrochemical Distillation Tower* by CEphoto, Uwe Aranas (Wikimedia Commons, CC BY-SA 3.0)
- `vertical-hse.webp` (Business Vertical A: HSE & Safety Consulting): Fire-protection manifold & safety lockout systems by PEO ACWA (Wikimedia Commons, CC BY 2.0)
- `vertical-epc.webp` (Business Vertical B: Engineering & EPC Solutions): Night structural EPC erection works by PEO ACWA (Wikimedia Commons / Openverse, CC BY 2.0)
- `vertical-tech.webp` (Business Vertical C: Safety Technology & Digitalisation): Automated robotic plasma cell by Afiklmem (Wikimedia Commons, CC0)
- `vertical-products.webp` (Business Vertical D: Industrial Products & Technology Representation): Macro pressure gauge inspection by Mike Peel (Wikimedia Commons, CC BY-SA 4.0)
- `banner-infrastructure.webp` (Mid-Page Statement Band): *Vantaa Länsisalmi Substation Portal at Night* by Ragnar Ljusström (Wikimedia Commons / Openverse, CC BY-SA 4.0)
- `partnerships-logistics.webp` (Global Partnerships Backdrop): *Colombo Express Terminal Cranes at Night* by Martin Damboldt (Wikimedia Commons / Openverse, CC0 1.0)
- `sector-extras/offshore-platform.webp` (Oil & Gas / Offshore Preview): *Seajacks Zaratan Jack-Up Rig* by 掬茶 (Wikimedia Commons, CC BY-SA 4.0)
- `sector-extras/chemical-plant.webp` (Petrochemicals & Fertilisers Preview): *Kashima-Oil Complex Night View* by MaedaAkihiko (Wikimedia Commons / Openverse, CC BY-SA 4.0)
- `sector-extras/steel-manufacturing.webp` (Steel & Manufacturing Preview): Molten steel foundry operations by U.S. Navy / Dean Dunwody (Wikimedia Commons, Public Domain)
- `sector-extras/gas-pipeline.webp` (Power & EPC Pipeline Preview): *Mainline Valve Assembly* by Glen Dillon (Wikimedia Commons, CC BY 3.0)

