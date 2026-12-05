#!/usr/bin/env node
/**
 * performance-check.js — budget report for a build output, optionally merged with
 * a Lighthouse JSON report.
 *
 * Usage:
 *   node performance-check.js [buildDir] [--json] [--js 200] [--css 50]
 *   node performance-check.js dist --lighthouse ./lighthouse.json
 *
 * Gzip sizes are computed locally with zlib, so the numbers are real rather than
 * estimates. Node 16+.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const SKIP = new Set(['.map', '.DS_Store']);

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : fallback;
}
const hasFlag = (f) => process.argv.includes(f);

const explicit = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : null;
const candidates = ['dist', '.next', 'out', 'build', 'public'];
const root = explicit
  ? path.resolve(explicit)
  : (candidates.map(c => path.resolve(c)).find(p => fs.existsSync(p)) || null);

if (!root || !fs.existsSync(root)) {
  console.error('No build directory found. Pass one explicitly: node performance-check.js dist');
  process.exit(2);
}

const JS_BUDGET = Number(arg('--js', 200));   // KB gzipped
const CSS_BUDGET = Number(arg('--css', 50));  // KB gzipped

function walk(dir, depth, out) {
  if (depth > 12) return;
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (e.isSymbolicLink()) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name.startsWith('.')) continue;
      walk(full, depth + 1, out);
    } else out.push(full);
  }
}
const files = [];
walk(root, 0, files);

const TEXT = new Set(['.js', '.mjs', '.cjs', '.css', '.html', '.svg', '.json', '.txt', '.xml', '.woff', '.woff2']);
const TYPE = (ext) => {
  if (['.js', '.mjs', '.cjs'].includes(ext)) return 'js';
  if (ext === '.css') return 'css';
  if (['.html', '.xml'].includes(ext)) return 'html';
  if (['.woff', '.woff2', '.ttf', '.otf'].includes(ext)) return 'font';
  if (['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.svg', '.ico'].includes(ext)) return 'image';
  if (['.mp4', '.webm', '.mov'].includes(ext)) return 'media';
  if (['.json', '.map'].includes(ext)) return 'data';
  return 'other';
};

const items = [];
const totals = { js: 0, css: 0, html: 0, font: 0, image: 0, media: 0, data: 0, other: 0 };
const rawTotals = { ...totals };
let maps = 0, mapsBytes = 0;

for (const f of files) {
  const ext = path.extname(f).toLowerCase();
  if (SKIP.has(ext)) { try { maps += 1; mapsBytes += fs.statSync(f).size; } catch {} continue; }
  let st; try { st = fs.statSync(f); } catch { continue; }
  if (ext === '.map') { maps += 1; mapsBytes += st.size; continue; }

  const kind = TYPE(ext);
  let transfer = st.size;
  if (TEXT.has(ext) && st.size < 6 * 1048576) {
    try { transfer = zlib.gzipSync(fs.readFileSync(f), { level: 9 }).length; } catch { /* keep raw */ }
  }

  totals[kind] += transfer;
  rawTotals[kind] += st.size;
  items.push({
    path: path.relative(root, f).replace(/\\/g, '/'),
    kind, ext,
    raw: st.size,
    transfer
  });
}

const kb = (b) => b / 1024;
const fmt = (b) => kb(b) >= 1024 ? (kb(b) / 1024).toFixed(2) + ' MB' : kb(b).toFixed(1) + ' KB';

const totalTransfer = Object.values(totals).reduce((a, b) => a + b, 0);
const totalRaw = Object.values(rawTotals).reduce((a, b) => a + b, 0);

// ---------- budget checks ----------
const checks = [];
const jsKb = kb(totals.js);
const cssKb = kb(totals.css);

checks.push({
  name: 'JavaScript (gzip)',
  value: fmt(totals.js),
  budget: `${JS_BUDGET} KB`,
  pass: jsKb <= JS_BUDGET
});
checks.push({
  name: 'CSS (gzip)',
  value: fmt(totals.css),
  budget: `${CSS_BUDGET} KB`,
  pass: cssKb <= CSS_BUDGET
});
checks.push({
  name: 'Images',
  value: fmt(totals.image),
  budget: '2500 KB',
  pass: kb(totals.image) <= 2500
});
checks.push({
  name: 'Fonts',
  value: fmt(totals.font),
  budget: '300 KB',
  pass: kb(totals.font) <= 300
});
const bigChunks = items.filter(i => i.kind === 'js' && kb(i.transfer) > 100);
checks.push({
  name: 'JS chunks over 100 KB',
  value: String(bigChunks.length),
  budget: '0',
  pass: bigChunks.length === 0
});

// ---------- lighthouse ----------
const lhPath = arg('--lighthouse', null);
let lighthouse = null;
if (lhPath) {
  try {
    const data = JSON.parse(fs.readFileSync(path.resolve(lhPath), 'utf8'));
    const a = data.audits || {};
    const num = (k) => (a[k] && typeof a[k].numericValue === 'number') ? a[k].numericValue : null;
    lighthouse = {
      performance: data.categories?.performance?.score ?? null,
      lcp: num('largest-contentful-paint'),
      fcp: num('first-contentful-paint'),
      cls: num('cumulative-layout-shift'),
      tbt: num('total-blocking-time'),
      speedIndex: num('speed-index')
    };
    if (lighthouse.lcp != null) checks.push({ name: 'LCP', value: Math.round(lighthouse.lcp) + ' ms', budget: '2500 ms', pass: lighthouse.lcp <= 2500 });
    if (lighthouse.cls != null) checks.push({ name: 'CLS', value: lighthouse.cls.toFixed(3), budget: '0.1', pass: lighthouse.cls <= 0.1 });
    if (lighthouse.tbt != null) checks.push({ name: 'TBT', value: Math.round(lighthouse.tbt) + ' ms', budget: '200 ms', pass: lighthouse.tbt <= 200 });
  } catch (e) {
    console.error('Could not read Lighthouse report: ' + e.message);
  }
}

// ---------- output ----------
if (hasFlag('--json')) {
  console.log(JSON.stringify({
    root, totalTransfer, totalRaw, totals, rawTotals,
    sourcemaps: { count: maps, bytes: mapsBytes },
    items: items.sort((a, b) => b.transfer - a.transfer).slice(0, 60),
    checks, lighthouse
  }, null, 2));
  process.exit(0);
}

const line = (s = '') => console.log(s);
line('IntroCraft · build budget');
line(root);
line();
line(`transfer total ${fmt(totalTransfer)}   ·   raw ${fmt(totalRaw)}   ·   sourcemaps ${maps} (${fmt(mapsBytes)}, not served)`);
line();
line('By type (gzip for text)');
line('-'.repeat(52));
for (const k of ['js', 'css', 'html', 'image', 'font', 'media', 'data', 'other']) {
  if (totals[k] === 0) continue;
  line(`  ${k.padEnd(8)} ${fmt(totals[k]).padStart(10)}   raw ${fmt(rawTotals[k])}`);
}
line();
line('Budget');
line('-'.repeat(52));
for (const c of checks) {
  line(`  ${c.pass ? 'PASS' : 'FAIL'}  ${c.name.padEnd(22)} ${c.value.padStart(10)}  (budget ${c.budget})`);
}
line();
line('Largest assets');
line('-'.repeat(52));
items.sort((a, b) => b.transfer - a.transfer).slice(0, 12).forEach(i => {
  line(`  ${fmt(i.transfer).padStart(10)}  ${i.kind.padEnd(6)} ${i.path}`);
});
line();
const failed = checks.filter(c => !c.pass);
if (failed.length) {
  line(`${failed.length} budget${failed.length > 1 ? 's' : ''} exceeded. The intro must not add to any of these.`);
  line('If JS or CSS is already over, the correct intro is the one that adds zero bytes — reuse existing CSS and inline SVG.');
} else {
  line('All budgets within range. The intro still must not add dependencies or assets.');
}
