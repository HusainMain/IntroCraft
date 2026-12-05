# Animation Techniques

Implementation rules that keep a good concept from becoming a bad 60fps experience. Framework
agnostic on purpose: the mechanism decides the code, not the stack.

---

## 1. Pick the timeline before writing keyframes

| Situation | Use | Why |
|---|---|---|
| Site already ships a motion library | **that library** | consistency with existing easing; no new dependency |
| ≤ 3 animated elements, single beat | **CSS** `@keyframes` + `animation` | declarative, no JS on the main thread |
| Needs sequencing, interruption, or JS-computed endpoints | **Web Animations API** (`element.animate`) | timeline control without a dependency |
| Complex choreography, scroll-linked, or dozens of elements | **GSAP, only if already installed** | the one case where a library earns its bytes |

Do not add a library for an intro. A 40KB dependency for a 1.4s animation is a bad trade on every
site that is not already paying for it.

## 2. Animate compositor properties only

**Safe:** `transform` (translate, scale, rotate), `opacity`, `filter` (with care), `clip-path`
(with care).

**Never animate:** `width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, `padding`,
`font-size`, `letter-spacing`, `line-height`, `box-shadow`, `background-color` on large areas,
`color` on many nodes.

The classic mistake: animating `letter-spacing` to get a tracking collapse. Every frame relayouts
the line and the whole page below it. Instead, split the text into per-glyph spans and animate each
glyph's `transform: translateX()` — the glyph positions are fixed, only their painted offsets move.
If the site uses a variable font with a tracking axis, animate the axis instead; it is one paint,
not a relayout.

## 3. Splitting text without breaking accessibility

```html
<h1 class="hero-title" data-split>
  <span class="sr-only">Clarity at scale</span>
  <span aria-hidden="true" class="glyphs">
    <span class="g">C</span><span class="g">l</span>…
  </span>
</h1>
```

```css
.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}
.glyphs { display: inline-block; }
.g { display: inline-block; will-change: transform, opacity; }
```

Rules:

- The screen-reader copy is the **real** text and stays in the accessibility tree. The glyph
  spans are `aria-hidden`.
- Preserve spaces: a space glyph needs `white-space: pre`.
- Do not split if the headline is under ~4 characters, or if the site localises text at runtime.
- Remove `will-change` when the animation finishes — leaving it promotes layers permanently.

## 4. The four implementations worth memorising

### Per-glyph stagger (C10, C11, C13)

```js
const glyphs = [...root.querySelectorAll('.g')];
glyphs.forEach((g, i) => {
  g.animate(
    [{ opacity: 0, transform: 'translateY(0.35em)' }, { opacity: 1, transform: 'none' }],
    { duration: 520, delay: i * 32, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' }
  );
});
```

For a tracking collapse, replace `translateY` with a per-glyph `translateX` computed from the
difference between loose and final positions — or animate the variable font's tracking axis.

### Outline trace (C08)

```html
<svg viewBox="0 0 200 200" aria-hidden="true">
  <path d="…" pathLength="1" />
</svg>
```
```css
path { stroke-dasharray: 1; stroke-dashoffset: 1; }
```
```js
path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
  { duration: 800, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
```

`pathLength="1"` normalises every path so one keyframe pair works for all of them.

### Flood into the hero (C05, C15, S4)

```js
const circle = document.getElementById('flood'); // position: fixed; border-radius: 50%
circle.animate(
  [{ transform: 'scale(.02)' }, { transform: `scale(${Math.hypot(innerWidth, innerHeight) / 40})` }],
  { duration: 900, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }
);
```

Set the flood's `background` to **exactly** the hero's computed background before animating. Sample
it from `landing-state.json`; never eyeball it. A one-step colour difference at the seam is the most
common failure in this whole skill.

### Shared element into the nav (C02, S2)

```js
const target = document.querySelector('nav .logo svg');
const from = introMark.getBoundingClientRect();
const to   = target.getBoundingClientRect();
const dx = to.left - from.left + (to.width  - from.width)  / 2;
const dy = to.top  - from.top  + (to.height - from.height) / 2;
const sx = to.width / from.width;
introMark.animate(
  [{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${sx})` }],
  { duration: 620, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' }
);
```

Measure the target **on the real page**, after fonts load, at the current viewport. Hand-tuned end
coordinates are the second most common seam bug.

## 5. Readiness gates

Start the intro only when these resolve — or start it without them and delay only the reveal:

```js
const ready = Promise.all([
  document.fonts.ready,
  ...heroImages.map(img => img.decode().catch(() => {})),
  new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
]);
```

- `document.fonts.ready` — prevents the intro rendering in a fallback face and swapping mid-move.
- `img.decode()` — prevents the reveal exposing an undecoded rectangle.
- Double `requestAnimationFrame` — ensures the first painted frame exists before measuring geometry.

If `ready` takes longer than ~600ms, start the visual intro anyway and hold the reveal until it
resolves. Users tolerate a slow site; they do not tolerate a blank one.

## 6. Interruption

Any input ends the intro immediately and lands on the final state:

```js
const cancel = () => {
  document.documentElement.classList.add('intro-done');
  overlay?.remove();
};
addEventListener('keydown', cancel, { once: true });
addEventListener('wheel', cancel, { once: true, passive: true });
addEventListener('touchstart', cancel, { once: true, passive: true });
addEventListener('click', cancel, { once: true });
```

Cancel means *jump to the endpoint*, not *fade out*. A fade-out on interrupt adds a second, slower
transition on top of the one being escaped.

## 7. SSR and hydration

- Render the overlay's markup in the server HTML.
- Render it in its **initial** state via CSS, so the first paint is correct without JS.
- Start the animation only after hydration, gated on a `data-hydrated` attribute.
- If JS fails, the overlay must not block the page: `[data-intro]:not([data-hydrated]) { display: none }`
  or an equivalent no-JS fallback that removes it.

## 8. Replay policy

```js
const KEY = 'introcraft:seen';
const seen = sessionStorage.getItem(KEY);
const skip = seen ||
  location.hash ||
  performance.getEntriesByType('navigation')[0]?.type !== 'navigate' ||
  matchMedia('(prefers-reduced-motion: reduce)').matches;
```

- `sessionStorage`, not `localStorage` — once per session, not forever.
- Never on a hash anchor (the visitor asked for a specific section).
- Never on reloads triggered by back/forward (`navigation.type === 'back_forward'`).
- Never on internal route changes.

## 9. Cleanup

- Remove the overlay node, not just `display: none`.
- Cancel all `Animation` objects: `animations.forEach(a => a.cancel())`.
- Remove `will-change`.
- Disconnect any `ResizeObserver`.
- Drop the `sessionStorage` flag only if the intro should replay on the next visit — usually not.

## 10. Quick regression harness

```js
// paste into the console after a build; fails loudly on the usual suspects
const fails = [];
if (document.documentElement.scrollWidth > innerWidth + 1) fails.push('horizontal overflow');
if (document.querySelector('[data-intro]')?.getBoundingClientRect().height > 0 &&
    performance.now() > 1200) fails.push('intro still present after 1.2s');
if ([...document.querySelectorAll('h1 .g')].length &&
    !document.querySelector('h1 .sr-only')) fails.push('split text has no SR copy');
fails.length ? console.error(fails) : console.log('ok');
```

## 11. On `filter: blur()`

Blur is the most expensive property that looks cheap. On 100px type it can cost 4–8ms per frame on
mid-range mobile. Prefer:

- a pre-blurred duplicate of the text crossfading in, with the sharp copy at `opacity: 0 → 1`
- blur only during the move, removed on the settling frame
- no blur at all on the reduced-motion path
