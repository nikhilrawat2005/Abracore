#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const scaffoldRules = args.includes("--scaffold-rules");
const force = args.includes("--force");
const positional = args.filter((a) => !a.startsWith("--"));
const targetDir = positional[0] ? path.resolve(positional[0]) : process.cwd();

if (!fs.existsSync(targetDir)) {
  console.error(`Target directory does not exist: ${targetDir}`);
  process.exit(1);
}

const pkgPath = path.join(targetDir, "package.json");
if (!fs.existsSync(pkgPath)) {
  console.log(`No package.json found at ${targetDir}.`);
  console.log("Drop frontend-taste-stack into a React or Next.js project root and re-run.");
  process.exit(0);
}

const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
const deps = { ...pkg.dependencies, ...pkg.devDependencies };

const reactVer = deps.react || "unknown";
const isReact19 = /19/.test(reactVer);
const nextVer = deps.next || null;
const tailwindVer = deps.tailwindcss || deps["@tailwindcss/postcss"] || null;
const hasDesignMd = fs.existsSync(path.join(targetDir, "DESIGN.md"));
const hasTsConfig = fs.existsSync(path.join(targetDir, "tsconfig.json"));

const existingIcons = [
  "@phosphor-icons/react",
  "hugeicons-react",
  "@radix-ui/react-icons",
  "@tabler/icons-react",
  "lucide-react",
].filter((k) => Boolean(deps[k]));

const existingMotion = ["motion", "framer-motion", "gsap", "@gsap/react", "lenis"].filter((k) =>
  Boolean(deps[k])
);
const existing3D = [
  "@react-three/fiber",
  "@react-three/drei",
  "three",
  "cobe",
  "@splinetool/react-spline",
  "vanta",
].filter((k) => Boolean(deps[k]));

console.log("=== Frontend Taste Stack Project Diagnostic ===");
console.log(`Project:      ${pkg.name || path.basename(targetDir)} (${targetDir})`);
console.log(`Framework:    ${nextVer ? `Next.js ${nextVer}` : "React / Custom"} | React ${reactVer}`);
console.log(`TypeScript:   ${hasTsConfig ? "Yes" : "No"} | Tailwind: ${tailwindVer || "Not detected"}`);
console.log(`DESIGN.md:    ${hasDesignMd ? "Found in project root" : "Not found (optional: see DESIGN-MD-GUIDE.md)"}`);
console.log(`Icons:        ${existingIcons.length ? existingIcons.join(", ") : "None detected"}`);
console.log(`Motion/Scroll:${existingMotion.length ? " " + existingMotion.join(", ") : " None detected"}`);
console.log(`3D/WebGL:     ${existing3D.length ? " " + existing3D.join(", ") : " None detected"}`);

if (deps.vanta && (deps["@react-three/fiber"] || deps["@react-three/drei"])) {
  console.log("\n[WARN] Both vanta and @react-three/fiber detected! Remove one to avoid Three.js version mismatch.");
}

if (existingIcons.includes("lucide-react") && existingIcons.length === 1) {
  console.log("\n[NOTE] Project already uses lucide-react; keep lucide-react consistently rather than mixing icon sets.");
} else if (existingIcons.length === 0) {
  console.log("\n[REC] Install one preferred icon family: npm install @phosphor-icons/react");
}

console.log("\n=== Recommended Install Commands (Pick Only What Your Dials Need) ===");
console.log("1. Smooth scroll + scroll choreography (MOTION_INTENSITY >= 4):");
console.log("   npm install lenis gsap @gsap/react motion");
console.log("2. Lightweight 3D Globe (< 5 KB, Tier B):");
console.log("   npm install cobe");
console.log(
  `3. Full Interactive 3D Scene (Tier C, matched to React ${isReact19 ? "19" : "18"}):`
);
if (isReact19) {
  console.log("   npm install three @react-three/fiber@^9 @react-three/drei@^10 && npm install -D @types/three");
} else {
  console.log("   npm install three @react-three/fiber@^8 @react-three/drei@^9 && npm install -D @types/three");
}

if (scaffoldRules) {
  const rulesDir = path.join(targetDir, ".agents", "rules");
  const ruleFile = path.join(rulesDir, "frontend-taste.md");
  if (fs.existsSync(ruleFile) && !force) {
    console.log(`\n[SKIP] ${ruleFile} already exists (pass --force to overwrite).`);
  } else {
    fs.mkdirSync(rulesDir, { recursive: true });
    const ruleContent = `---
trigger: always_on
---

# Frontend Taste Stack Rule

Before editing or building any frontend UI, read and apply the local \`frontend-taste-stack/\` kit in full:
1. Declare your one-line Design Read and explicit dials (\`DESIGN_VARIANCE\`, \`MOTION_INTENSITY\`, \`VISUAL_DENSITY\`) from \`frontend-taste-stack/SKILL.md\`.
2. Check \`DESIGN.md\` if present (\`frontend-taste-stack/DESIGN-MD-GUIDE.md\`).
3. Choose a niche-matched 3D and scroll choreography plan from \`frontend-taste-stack/3D-AND-SCROLL-IDEAS.md\`.
4. Follow \`frontend-taste-stack/MOTION-AND-WEBGL.md\`, \`frontend-taste-stack/BOILERPLATES.md\`, and \`frontend-taste-stack/REPOS-AND-PRIMITIVES.md\`.
5. Never ship em-dashes, en-dashes, AI-purple defaults, \`h-screen\`, \`transition-all\`, or \`window.addEventListener("scroll")\`.
6. Run \`node frontend-taste-stack/scripts/audit-frontend.mjs\` and \`frontend-taste-stack/PLAYWRIGHT-QA.md\` before finishing.
`;
    fs.writeFileSync(ruleFile, ruleContent, "utf8");
    console.log(`\n[CREATED] Auto-discovery agent rule at ${ruleFile}`);
  }
} else {
  console.log("\nTip: Run with --scaffold-rules to auto-create .agents/rules/frontend-taste.md in this project.");
}
