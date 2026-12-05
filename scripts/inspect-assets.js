#!/usr/bin/env node
/**
 * inspect-assets.js — inventory of the site's visual assets.
 * Reads image dimensions without dependencies, totals weight by type, and flags
 * anything that would blow the intro's budget or the hero's first paint.
 *
 * Usage:  node inspect-assets.js [dir] [--json] [--limit 60]
 * Node 16+.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const SKIP_DIRS = new Set([
  'node_modules', '.git', '.next', 'dist', 'build', 'out', 'coverage',
  '.vercel', '.netlify', '.cache', '.turbo', '.svelte-kit', '.nuxt'
]);

const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.svg', '.ico', '.bmp']);
const FONT_EXT = new Set(['.woff2', '.woff', '.ttf', '.otf', '.eot']);
const MEDIA_EXT = new Set(['.mp4', '.webm', '.mov', '.m4v']);
const CODE_EXT = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.vue', '.svelte', '.astro', '.css', '.scss', '.html']);

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : fallback;
}
const hasFlag = (f) => process.argv.includes(f);

const root = path.resolve(process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : '.');
const limit = Number(arg('--limit', 60));

if (!fs.existsSync(root)) { console.error('No such directory: ' + root); process.exit(2); }

function walk(dir, depth, out) {
  if (depth > 14 || out.length > 20000) return;
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (e.isSymbolicLink()) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (SKIP_DIRS.has(e.name) || e.name.startsWith('.')) continue;
      walk(full, depth + 1, out);
    } else out.push(full);
  }
}
const files = [];
walk(root, 0, files);

const head = (file, bytes = 524288) => {
  try {
    const fd = fs.openSync(file, 'r');
    const buf = Buffer.alloc(bytes);
    const read = fs.readSync(fd, buf, 0, bytes, 0);
    fs.closeSync(fd);
    return buf.subarray(0, read);
  } catch { return Buffer.alloc(0); }
};

function pngSize(b) {
  if (b.length < 24 || b.toString('ascii', 1, 4) !== 'PNG') return null;
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}

function jpegSize(b) {
  if (b.length < 4 || b[0] !== 0xff || b[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const marker = b[i + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
    const len = b.readUInt16BE(i + 2);
    const isSOF = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isSOF) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    if (len < 2) return null;
    i += 2 + len;
  }
  return null;
}

function gifSize(b) {
  if (b.length < 10 || b.toString('ascii', 0, 3) !== 'GIF') return null;
  return { w: b.readUInt16LE(6), h: b.readUInt16LE(8) };
}

function webpSize(b) {
  if (b.length < 30 || b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') return null;
  const fourcc = b.toString('ascii', 12, 16);
  if (fourcc === 'VP8 ') {
    if (b[23] !== 0x9d || b[24] !== 0x01 || b[25] !== 0x2a) return null;
    return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  }
  if (fourcc === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (fourcc === 'VP8X') {
    const w = 1 + (b[24] | (b[25] << 8) | (b[26] << 16));
    const h = 1 + (b[27] | (b[28] << 8) | (b[29] << 16));
    return { w, h };
  }
  return null;
}

function svgSize(file) {
  try {
    const txt = fs.readFileSync(file, 'utf8').slice(0, 4000);
    const vb = txt.match(/viewBox\s*=\s*["']\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)/i);
    if (vb) return { w: Math.round(parseFloat(vb[3])), h: Math.round(parseFloat(vb[4])), viewBox: true };
    const w = txt.match(/\bwidth\s*=\s*["']([\d.]+)/i);
    const h = txt.match(/\bheight\s*=\s*["']([\d.]+)/i);
    if (w && h) return { w: Math.round(parseFloat(w[1])), h: Math.round(parseFloat(h[1])) };
    return { w: null, h: null, viewBox: false };
  } catch { return null; }
}

const items = [];
const totals = { image: 0, font: 0, media: 0, code: 0, other: 0 };
const byExt = {};

for (const f of files) {
  const ext = path.extname(f).toLowerCase();
  let st; try { st = fs.statSync(f); } catch { continue; }
  const size = st.size;

  let kind = 'other';
  if (IMAGE_EXT.has(ext)) kind = 'image';
  else if (FONT_EXT.has(ext)) kind = 'font';
  else if (MEDIA_EXT.has(ext)) kind = 'media';
  else if (CODE_EXT.has(ext)) kind = 'code';

  totals[kind] += size;
  byExt[ext] = (byExt[ext] || 0) + size;

  if (!IMAGE_EXT.has(ext)) continue;

  let dim = null;
  if (ext === '.svg') dim = svgSize(f);
  else {
    const b = head(f, ext === '.jpg' || ext === '.jpeg' ? 524288 : 64);
    if (ext === '.png') dim = pngSize(b);
    else if (ext === '.jpg' || ext === '.jpeg') dim = jpegSize(b);
    else if (ext === '.gif') dim = gifSize(b);
    else if (ext === '.webp') dim = webpSize(b);
  }

  items.push({
    path: path.relative(root, f).replace(/\\/g, '/'),
    ext, size,
    width: dim ? dim.w : null,
    height: dim ? dim.h : null,
    megapixels: dim && dim.w && dim.h ? +(dim.w * dim.h / 1e6).toFixed(2) : null
  });
}

const kb = (b) => (b / 1024).toFixed(1) + ' KB';
const mb = (b) => (b / 1048576).toFixed(2) + ' MB';

// ---------- flags ----------
const flags = [];
const heavy = items.filter(i => i.size > 300 * 1024);
if (heavy.length) flags.push(`${heavy.length} images over 300KB — candidates for the hero's first paint to wait on.`);
const hugeMp = items.filter(i => i.megapixels && i.megapixels > 4);
if (hugeMp.length) flags.push(`${hugeMp.length} images over 4MP — decode cost is the risk, not bytes.`);
const svgNoViewBox = items.filter(i => i.ext === '.svg' && i.width == null);
if (svgNoViewBox.length) flags.push(`${svgNoViewBox.length} SVGs without viewBox or width/height — cannot be scaled reliably.`);
if (totals.image > 3 * 1048576) flags.push(`Total image weight ${mb(totals.image)} — check what the hero loads before first paint.`);
const woff1 = byExt['.woff'] || 0, ttf = byExt['.ttf'] || 0;
if (woff1 + ttf > 0) flags.push('Legacy font formats present (.woff/.ttf) — woff2 only if adding weights.');

// ---------- output ----------
if (hasFlag('--json')) {
  console.log(JSON.stringify({ root, totals, byExt, items, flags }, null, 2));
  process.exit(0);
}

const line = (s = '') => console.log(s);
line('IntroCraft · asset inspection');
line(root);
line();
line(`images ${mb(totals.image)}  ·  fonts ${kb(totals.font)}  ·  media ${mb(totals.media)}  ·  code ${mb(totals.code)}`);
line();
line(`Top ${Math.min(limit, items.length)} images by weight`);
line('-'.repeat(60));
const sorted = items.slice().sort((a, b) => b.size - a.size).slice(0, limit);
for (const i of sorted) {
  const dims = i.width ? `${i.width}×${i.height}` : 'dimensions unknown';
  line(`${kb(i.size).padStart(10)}  ${dims.padEnd(14)}  ${i.path}`);
}
line();
if (flags.length) {
  line('Flags');
  line('-'.repeat(60));
  flags.forEach(f => line('  · ' + f));
  line();
}
line('Reminder: the intro may not add new assets. This inventory is for choosing what already exists.');
