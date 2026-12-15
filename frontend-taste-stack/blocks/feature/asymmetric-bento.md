---
name: asymmetric-bento
category: feature
dial_compatibility:
  variance: [6, 9]
  motion: [3, 8]
  density: [3, 5]
when_to_use: "Showcasing 4 to 6 distinct product capabilities with varied visual weight instead of three generic equal cards."
not_for: "Long comparison tables or equal-weight pricing tiers."
stack: ["react", "next", "tailwind", "motion"]
---

# Asymmetric Bento Grid

## 1. Visual Sketch
```
+---------------------------------------+---------------------------+
|  Featured Cell (col-span-2)           |  Secondary Cell           |
|  Visual asset / mini chart / 3D card  |  Metric or focused visual |
+-------------------+-------------------+---------------------------+
|  Compact Cell     |  Featured Horizontal Cell (col-span-2)        |
|  Tight copy       |  Visual + short caption                       |
+-------------------+-----------------------------------------------+
```

## 2. Props API
```ts
export interface BentoItem {
  id: string;
  title: string;
  description: string;
  span?: "wide" | "compact";
  visual?: React.ReactNode;
}
```

## 3. Code Sketch
```tsx
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";

export function AsymmetricBento({ items }: { items: BentoItem[] }) {
  return (
    <section className="py-24 px-4">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-6">
        {items.map((item) => {
          const spanClass =
            item.span === "wide" ? "md:col-span-4" : "md:col-span-2";
          return (
            <SpotlightCard key={item.id} className={spanClass}>
              {item.visual && <div className="mb-5">{item.visual}</div>}
              <h3 className="text-lg font-medium text-zinc-950 dark:text-zinc-50">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {item.description}
              </p>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
```

## 4. Mobile Fallback
- Collapses cleanly to `grid-cols-1` below `md` (`< 768px`), preserving reading order and full card width.

## 5. Motion Variants
- **Band 1-3:** Replace `SpotlightCard` with static bordered containers (`border-zinc-200 dark:border-zinc-800`).
- **Band 4-7:** Use `SpotlightCard` calibrated to the locked single accent color at `<= 0.14` opacity.
- **Band 8-10:** Pair primary featured cell with `PerspectiveCard3D` or `Globe3D` while keeping other cells calm.
- **Reduced motion:** `SpotlightCard` disables radial pointer glow automatically under `useReducedMotion()`.

## 6. Dark-Mode Notes
- Maintain at least 2 to 3 cells with genuine visual variation (photography, diagram, live preview) so the grid does not become a wall of monochrome text cards.

## 7. Anti-Patterns
- Making every cell the same 3-column uniform card (`md:grid-cols-3` identical boxes).
- Leaving trailing empty grid gaps (`N` items must sum to full rows: e.g. `4+2` and `2+4` on 6-column grid).
- Using `transition-all` or layout-shifting hover scales.

## 8. References
- `BOILERPLATES.md` (`SpotlightCard.tsx`, `PerspectiveCard3D.tsx`)
- `SKILL.md` (Sections 4.3, 4.4, and 14)
