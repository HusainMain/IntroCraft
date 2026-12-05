#!/usr/bin/env node
/**
 * inspect-project.js — read-only inspection of a website project.
 * Reports stack, motion libraries, design tokens, existing motion and any
 * pre-existing intro/loader, so the intro is built with the grain of the site.
 *
 * Usage:  node inspect-project.js [dir] [--json] [--max-files 4000]
 * No dependencies. Node 16+.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set([
  'node_modules', '.git', '.next', 'dist', 'build', 'out', 'coverage',
  '.vercel', '.netlify', '.cache', '.turbo', '.svelte-kit', '.nuxt',
  'vendor', 'bower_components', '.idea', '.vscode', '__pycache__'
]);

const CODE_EXT = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.vue', '.svelte', '.astro']);
const STYLE_EXT = new Set(['.css', '.scss', '.sass', '.less']);
const MARKUP_EXT = new Set(['.html', '.htm', '.twig', '.hbs', '.liquid', '.php']);

const FRAMEWORKS = [
  ['next', 'Next.js'], ['nuxt', 'Nuxt'], ['@remix-run/react', 'Remix'],
  ['astro', 'Astro'], ['svelte', 'Svelte'], ['@sveltejs/kit', 'SvelteKit'],
  ['vue', 'Vue'], ['react', 'React'], ['gatsby', 'Gatsby'],
  ['@angular/core', 'Angular'], ['solid-js', 'Solid'], ['lit', 'Lit'],
  ['express', 'Express (server)'], ['fastify', 'Fastify (server)']
];

const BUNDLERS = [
  ['vite', 'Vite'], ['webpack', 'Webpack'], ['rollup', 'Rollup'],
  ['parcel', 'Parcel'], ['esbuild', 'esbuild'], ['turbo', 'Turbopack']
];


const MOTION = [
  ['gsap', 'GSAP'], ['framer-motion', 'Framer Motion'], ['motion', 'Motion'],
  ['animejs', 'Anime.js'], ['@react-spring/web', 'React Spring'],
  ['three', 'Three.js'], ['@react-three/fiber', 'React Three Fiber'],
  ['lottie-web', 'Lottie'], ['@lottiefiles/lottie-player', 'Lottie Player'],
  ['lenis', '@studio-freight/lenis (smooth scroll)'], ['locomotive-scroll', 'Locomotive'],
  ['aos', 'AOS'], ['scrollreveal', 'ScrollReveal'], ['split-type', 'SplitType'],
  ['split.js', 'Split.js'], ['@formkit/auto-animate', 'AutoAnimate'],
  ['popmotion', 'Popmotion'], ['velocity-animate', 'Velocity']
];

const CSS_STRATEGY = [
  ['tailwindcss', 'Tailwind'], ['styled-components', 'styled-components'],
  ['@emotion/react', 'Emotion'], ['sass', 'Sass'], ['less', 'Less'],
  ['postcss', 'PostCSS']
];

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : fallback;
}
const hasFlag = (f) => process.argv.includes(f);

const root = path.resolve(process.argv[2] && !process.argv[2].startsWith('--')
  ? process.argv[2] : '.');
const maxFiles = Number(arg('--max-files', 4000));

if (!fs.existsSync(root)) {
  console.error('No such directory: ' + root);
  process.exit(2);
}

function walk(dir, depth, out) {
  if (depth > 12 || out.length >= maxFiles) return;
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (out.length >= maxFiles) return;
    if (e.isSymbolicLink()) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (SKIP_DIRS.has(e.name) || e.name.startsWith('.')) continue;
      walk(full, depth + 1, out);
    } else {
      out.push(full);
    }
  }
}

const files = [];
walk(root, 0, files);

const rel = (f) => path.relative(root, f).replace(/\\/g, '/');
const read = (f, limit = 400_000) => {
  try {
    const st = fs.statSync(f);
    if (st.size > limit) return '';
    return fs.readFileSync(f, 'utf8');
  } catch { return ''; }
};

// ---------- package.json ----------
let pkg = null;
try { pkg = JSON.parse(read(path.join(root, 'package.json')) || 'null'); } catch { /* ignore */ }
const deps = pkg
  ? { ...(pkg.peerDependencies || {}), ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) }
  : {};

const found = (list) => list.filter(([k]) => deps[k]).map(([k, n]) => ({ name: n, version: deps[k] }));

const report = {
  root,
  fileCount: files.length,
  package: pkg ? { name: pkg.name, version: pkg.version, scripts: pkg.scripts || {} } : null,
  stack: {
    frameworks: found(FRAMEWORKS),
    bundlers: found(BUNDLERS),
    motion: found(MOTION),
    css: found(CSS_STRATEGY),
    typescript: !!deps.typescript || files.some(f => /\.tsx?$/.test(f))
  },
  files: { code: 0, style: 0, markup: 0, images: 0, fonts: 0, media: 0, other: 0 },
  tokens: { customProperties: [], fontFamilies: [], cubicBeziers: [], radii: [], keyframeNames: [] },
  motion: { keyframeBlocks: 0, transitions: 0, animations: 0, reducedMotionQueries: 0, willChange: 0, utilityMotion: 0, utilitySamples: [] },
  existingIntro: [],
  hero: { h1Count: 0, heroHints: [] },
  notes: []
};

const tokenSet = (arr) => [...new Set(arr)].slice(0, 80);
const cssText = [];

for (const f of files) {
  const ext = path.extname(f).toLowerCase();
  if (CODE_EXT.has(ext)) report.files.code++;
  else if (STYLE_EXT.has(ext)) report.files.style++;
  else if (MARKUP_EXT.has(ext)) report.files.markup++;
  else if (/\.(png|jpe?g|webp|avif|gif|svg|ico)$/.test(ext)) report.files.images++;
  else if (/\.(woff2?|ttf|otf|eot)$/.test(ext)) report.files.fonts++;
  else if (/\.(mp4|webm|mov|lottie|json)$/.test(ext)) report.files.media++;
  else report.files.other++;

  const base = path.basename(f).toLowerCase();
  if (/^(preloader|loader|splash|intro|splash-screen)/.test(base)) {
    report.existingIntro.push(rel(f));
  }

  if (STYLE_EXT.has(ext)) {
    const css = read(f);
    if (css) cssText.push(css);
  }

  if (CODE_EXT.has(ext) || MARKUP_EXT.has(ext)) {
    const src = read(f);
    if (!src) continue;
    const h1 = (src.match(/<h1[\s>]/g) || []).length;
    report.hero.h1Count += h1;
    const hints = src.match(/\b(hero|masthead|banner|above-?the-?fold)\b/gi);
    if (hints && hints.length) {
      report.hero.heroHints.push({ file: rel(f), hits: hints.length });
    }
    if (/\b(preloader|splash|intro-?screen|loader)\b/i.test(src)) {
      if (!report.existingIntro.includes(rel(f))) report.existingIntro.push(rel(f));
    }
    // Tailwind / utility-class motion never appears in a .css file
    const tw = src.match(/(?:^|[\s"'`])(transition(?:-[a-z]+)?|duration-\d+|ease-[a-z-]+|animate-[a-z-]+)(?=[\s"'`}])/g);
    if (tw) {
      report.motion.utilityMotion += tw.length;
      report.motion.utilitySamples.push(...tw.map(s => s.trim().replace(/^["'`\s]+/, '')));
    }
  }
}

const css = cssText.join('\n');
if (css) {
  report.tokens.customProperties = tokenSet(
    (css.match(/--[a-zA-Z0-9_-]+\s*:/g) || []).map(s => s.replace(/\s*:$/, ''))
  );
  report.tokens.fontFamilies = tokenSet(
    (css.match(/font-family\s*:\s*([^;}]+)/gi) || [])
      .map(s => s.replace(/font-family\s*:\s*/i, '').trim().split(',')[0].replace(/["']/g, ''))
  );
  report.tokens.cubicBeziers = tokenSet(css.match(/cubic-bezier\([^)]*\)/g) || []);
  report.tokens.radii = tokenSet((css.match(/border-radius\s*:\s*([^;}]+)/gi) || []).map(s => s.split(':')[1].trim()));
  report.tokens.keyframeNames = tokenSet((css.match(/@keyframes\s+([A-Za-z0-9_-]+)/g) || []).map(s => s.split(/\s+/)[1]));
  report.motion.keyframeBlocks = (css.match(/@keyframes/g) || []).length;
  report.motion.transitions = (css.match(/transition\s*:/g) || []).length;
  report.motion.animations = (css.match(/animation\s*:/g) || []).length;
  report.motion.reducedMotionQueries = (css.match(/prefers-reduced-motion/g) || []).length;
  report.motion.willChange = (css.match(/will-change/g) || []).length;
  report.existingIntro = [...new Set(report.existingIntro)].slice(0, 40);
}

report.motion.utilitySamples = [...new Set(report.motion.utilitySamples)].slice(0, 25);

// ---------- guidance ----------
const n = report.notes;
if (!report.stack.frameworks.length) n.push('No known framework detected — treat as static/markup; verify how HTML is produced.');
if (!report.stack.motion.length && report.motion.utilityMotion === 0) n.push('No motion library. Timeline must be CSS or Web Animations API — do not add one.');
if (!report.stack.motion.length && report.motion.utilityMotion > 0) n.push(`No motion library, but ${report.motion.utilityMotion} utility-class motion hints found. The intro must reuse those same easings and durations, and the timeline is CSS/WAAPI.`);
if (report.motion.reducedMotionQueries === 0) n.push('No prefers-reduced-motion rule exists anywhere. The intro must introduce one, and it will be the site\'s first.');
if (report.tokens.cubicBeziers.length) n.push(`Existing easing found (${report.tokens.cubicBeziers.length} curves) — the intro should reuse one, not invent a new feel.`);
else n.push('No cubic-bezier easing found — sample hover transitions before choosing an ease.');
if (report.existingIntro.length) n.push('An existing loader/intro may already exist. Read it before adding another.');
if (report.motion.willChange > 6) n.push(`will-change appears ${report.motion.willChange}× — check for permanent layer promotion.`);
if (report.hero.h1Count !== 1) n.push(`Found ${report.hero.h1Count} <h1> elements across code/markup — confirm the real hero headline before measuring.`);
if (report.tokens.customProperties.length) n.push(`${report.tokens.customProperties.length} CSS custom properties — the intro must consume these rather than hard-code values.`);

if (hasFlag('--json')) {
  console.log(JSON.stringify(report, null, 2));
  process.exit(0);
}

const line = (s = '') => console.log(s);
const head = (s) => { line(); line(s); line('-'.repeat(s.length)); };

line(`IntroCraft · project inspection`);
line(root);
line(`${report.fileCount} files scanned`);

head('Stack');
line(`Framework : ${report.stack.frameworks.map(f => `${f.name} ${f.version}`).join(', ') || 'none detected'}`);
line(`Bundler   : ${report.stack.bundlers.map(f => `${f.name} ${f.version}`).join(', ') || 'not detected'}`);
line(`CSS       : ${report.stack.css.map(f => f.name).join(', ') || 'plain / not detected'}`);
line(`TypeScript: ${report.stack.typescript ? 'yes' : 'no'}`);
line(`Motion    : ${report.stack.motion.map(f => `${f.name} ${f.version}`).join(', ') || 'none — CSS or WAAPI only'}`);

head('Files');
line(Object.entries(report.files).map(([k, v]) => `${k}: ${v}`).join('  ·  '));

head('Identity tokens available to the intro');
line(`Custom properties : ${report.tokens.customProperties.length}`);
if (report.tokens.customProperties.length) line('  ' + report.tokens.customProperties.slice(0, 14).join(' '));
line(`Font families     : ${report.tokens.fontFamilies.join(', ') || 'none in CSS'}`);
line(`Radii             : ${report.tokens.radii.slice(0, 10).join(' · ') || 'none'}`);
line(`Easing curves     : ${report.tokens.cubicBeziers.length ? report.tokens.cubicBeziers.join(' ') : 'none'}`);

head('Existing motion');
line(`@keyframes ${report.motion.keyframeBlocks}  ·  transitions ${report.motion.transitions}  ·  animations ${report.motion.animations}`);
line(`prefers-reduced-motion rules: ${report.motion.reducedMotionQueries}`);
line(`will-change declarations: ${report.motion.willChange}`);
if (report.motion.utilityMotion) {
  line(`utility-class motion hints: ${report.motion.utilityMotion}`);
  line('  ' + report.motion.utilitySamples.slice(0, 16).join(' · '));
}
if (report.tokens.keyframeNames.length) line(`named keyframes: ${report.tokens.keyframeNames.slice(0, 20).join(', ')}`);

head('Hero');
line(`<h1> occurrences: ${report.hero.h1Count}`);
if (report.hero.heroHints.length) {
  line(report.hero.heroHints.sort((a, b) => b.hits - a.hits).slice(0, 6).map(h => `${h.file} (${h.hits})`).join('\n'));
}

if (report.existingIntro.length) {
  head('Possible existing intro / loader');
  report.existingIntro.slice(0, 20).forEach(f => line('  ' + f));
}

head('Notes');
n.forEach(s => line('  · ' + s));
line();
