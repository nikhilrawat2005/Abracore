#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const TARGET_EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".css", ".mdx"]);
const IGNORE_DIRS = new Set([
  "node_modules",
  ".next",
  ".git",
  "dist",
  "build",
  "out",
  "frontend-taste-stack",
]);

const rootDir = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
const candidateDirs = ["app", "src", "components", "pages"]
  .map((dir) => path.join(rootDir, dir))
  .filter((dir) => fs.existsSync(dir));

const scanRoots = candidateDirs.length > 0 ? candidateDirs : [rootDir];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, files);
    } else if (TARGET_EXTS.has(path.extname(entry.name))) {
      files.push(fullPath);
    }
  }
  return files;
}

const files = Array.from(new Set(scanRoots.flatMap((dir) => walk(dir))));
const findings = [];
const warnings = [];
let eyebrowCount = 0;
let sectionCount = 0;
let canvasCount = 0;

// Package-level checks
const pkgPath = path.join(rootDir, "package.json");
if (fs.existsSync(pkgPath)) {
  try {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    if (deps["vanta"] && (deps["@react-three/fiber"] || deps["@react-three/drei"])) {
      findings.push(
        "package.json - conflict: vanta (requires three@0.134.2) and @react-three/fiber cannot share the same package.json"
      );
    }
    const iconLibs = [
      "lucide-react",
      "@phosphor-icons/react",
      "hugeicons-react",
      "@radix-ui/react-icons",
      "@tabler/icons-react",
    ].filter((lib) => Boolean(deps[lib]));
    if (iconLibs.length > 1) {
      warnings.push(
        `package.json - multiple icon families installed (${iconLibs.join(", ")}); stick to one family per project`
      );
    }
  } catch {
    warnings.push("package.json - could not parse JSON for dependency checks");
  }
}

const CLIENT_APIS_RE =
  /from\s+["'](?:motion\/react|framer-motion|gsap|@gsap\/react|lenis|@react-three\/fiber|@react-three\/drei|cobe|@splinetool\/react-spline)["']/;

for (const file of files) {
  const rel = path.relative(rootDir, file).replace(/\\/g, "/");
  const content = fs.readFileSync(file, "utf8");
  const lines = content.split(/\r?\n/);
  const ext = path.extname(file);

  const isReactComponent = ext === ".tsx" || ext === ".jsx";
  const hasUseClient = /^\s*["']use client["'];?/.test(content);

  if (isReactComponent && CLIENT_APIS_RE.test(content) && !hasUseClient) {
    findings.push(
      `${rel}:1 - client motion/3D runtime imported without "use client" directive at top of file`
    );
  }

  const importsGsap = /from\s+["']gsap["']/.test(content);
  const importsMotion = /from\s+["'](?:motion\/react|framer-motion)["']/.test(content);
  if (importsGsap && importsMotion && !/useReducedMotion/.test(content)) {
    warnings.push(
      `${rel} - imports both gsap and motion/react; ensure they never animate the same DOM node`
    );
  }

  lines.forEach((line, idx) => {
    const lineNum = idx + 1;
    if (/[\u2013\u2014]/.test(line)) {
      findings.push(`${rel}:${lineNum} - forbidden em-dash or en-dash found`);
    }
    if (/\bh-screen\b/.test(line)) {
      findings.push(`${rel}:${lineNum} - replace h-screen with min-h-[100dvh]`);
    }
    if (/addEventListener\(\s*["']scroll["']/.test(line)) {
      findings.push(`${rel}:${lineNum} - forbidden window/element scroll listener`);
    }
    if (/\btransition-all\b|transition\s*:\s*all\b/.test(line)) {
      findings.push(`${rel}:${lineNum} - avoid transition: all; list properties explicitly`);
    }
    if (/#(?:7c3aed|8b5cf6|a855f7|6366f1|9333ea)\b/i.test(line)) {
      warnings.push(
        `${rel}:${lineNum} - AI-purple hex detected; verify this is an explicit locked brand accent`
      );
    }
    if (/\b(?:bg|text|from|via|to)-(?:purple|violet|indigo)-[456]00\b/.test(line)) {
      warnings.push(
        `${rel}:${lineNum} - default purple/violet/indigo utility detected; verify intentional brand alignment`
      );
    }
    if (/<Canvas\b/.test(line)) {
      canvasCount += 1;
    }
    if (/<section\b/.test(line)) {
      sectionCount += 1;
    }
    if (/uppercase/.test(line) && /tracking-/.test(line)) {
      eyebrowCount += 1;
    }
  });
}

const maxEyebrows = sectionCount > 0 ? Math.ceil(sectionCount / 3) : 3;

console.log(`Scanned ${files.length} source files under ${rootDir}`);
console.log(
  `Sections detected: ${sectionCount}, Eyebrow-like uppercase+tracking lines: ${eyebrowCount} (max recommended: ${maxEyebrows})`
);
if (canvasCount > 0) {
  console.log(`R3F <Canvas> mounts detected: ${canvasCount}`);
}
if (canvasCount > 2) {
  warnings.push(
    `GLOBAL - ${canvasCount} <Canvas> mounts detected; limit active WebGL contexts to 1 per page`
  );
}

if (eyebrowCount > maxEyebrows && sectionCount > 0) {
  findings.push(
    `GLOBAL - eyebrow count (${eyebrowCount}) exceeds ceil(sections / 3) (${maxEyebrows})`
  );
}

if (warnings.length > 0) {
  console.warn("\nAudit warnings (review intentionally):");
  for (const item of warnings) {
    console.warn(`  ! ${item}`);
  }
}

if (findings.length > 0) {
  console.error("\nAudit findings (must fix):");
  for (const item of findings) {
    console.error(`  - ${item}`);
  }
  process.exit(1);
}

console.log("Audit passed: zero mechanical violations found.");
