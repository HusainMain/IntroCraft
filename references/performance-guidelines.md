# Performance Guidelines

The intro's cost is not its file size. It is **the delay before the visitor can read the page**,
plus the frames it steals while they wait. Both must be budgeted before the mechanism is chosen.

---

## 1. The budget envelope (set at step 4, before ideation)

Four ceilings. Write them down; do not adjust them to fit a mechanism you liked.

### Duration

The preferred range is 3–6s total. Motion resolves by ~70–75% of runtime; the hold is ≥25% of
total and ≥0.8s. Content must be present underneath from first paint.

Shorter durations are acceptable when the concept communicates effectively (e.g., a 2.5s identity
transformation). Longer durations require explicit justification.

An overlay intro **will** push LCP by roughly its duration. A hero-integrated intro usually
preserves LCP. The agent must evaluate both approaches (see §7) and report the trade-off. If the
owner has not accepted a multi-second delay and an overlay is the only viable approach, refuse or
recommend hero-integrated.

### Contextual evaluation (replaces category-based refusals)

Before setting the duration budget, evaluate:

| Factor | Questions |
|---|---|
| **Page purpose** | Marketing, product presentation, portfolio, dashboard, transactional, docs, utility? |
| **Visitor intent** | Explore visual experience, immediate info, complete task, campaign arrival, repeat visit? |
| **Business/usability impact** | Strengthen brand? Improve product presentation? Delay important content? Interrupt journey? Friction vs value? |
| **Recommendation** | Full intro / Subtle intro / Hero-integrated / None — with reasoning |

Do not refuse based on category alone. A SaaS marketing homepage may justify a full intro. A
dashboard should generally get "none." Explain the reasoning.

### Bytes

- **Target: +0.** The intro should reuse existing CSS, fonts and vectors.
- **Ceiling: +20KB** compressed, for the intro's own CSS/JS/SVG, excluding assets already loaded.
- **Never** a video file, a Lottie JSON over 100KB, or a new font weight family.

### Main thread

- **Target: ≤ 4ms** of scripting per frame on a mid-tier Android (Snapdragon 6-series class).
- **Ceiling: no frame over 16.7ms** during the intro at 4× CPU throttle.
- No layout thrash: do not read `getBoundingClientRect()` inside the animation loop.

### Device floor

Name the slowest device that must hold 60fps. If unspecified, assume a 2019 mid-range Android on a
throttled connection. Test there, not on the dev laptop.

---

## 2. What actually costs money

| Cost | Why | Mitigation |
|---|---|---|
| `letter-spacing` animation | relayouts the line every frame | per-glyph transforms, or a variable tracking axis |
| `filter: blur()` on large type | 4–8ms/frame on mid-range mobile | pre-blurred duplicate, or blur only during travel |
| `clip-path` animation | not composited in most engines | animate `transform` on a masking element instead where possible |
| `background-color` on full-screen | full-area repaint | pre-paint both states, crossfade two layers |
| Many `box-shadow`s | expensive paint | bake the shadow into an image, or use a border |
| `will-change` left on | permanent layer promotion, memory | remove on completion |
| Layout reads in a loop | forced synchronous layout | measure once, before animating |
| A new motion library | 20–60KB + parse + init | use what the site already has |

## 3. The LCP question

The intro usually does **not** change LCP if the hero is rendered underneath and the intro is an
overlay that never covers the LCP element's paint... except it does, because LCP is about *visible*
content, and an opaque overlay makes the hero not count.

So: an overlay intro **will** push LCP by roughly the intro's duration. That is a real, measurable
regression. Decide it consciously:

- Hero-internal intros (no overlay) usually preserve LCP, because the hero's first paint is the
  headline or image that then animates.
- Overlay intros should be reserved for pages where the brand moment outweighs the metric — and
  where the overlay is dismissed by first interaction.
- Never delay the hero's network requests behind the intro.

Measure both ways: with the intro enabled and disabled, on the same build, throttled. Report the
delta in milliseconds. "It feels fast" is not a measurement.

---

## 4. Implementation strategy comparison

Before implementing, evaluate both approaches and document the trade-off:

### Approach A: Overlay-based introduction

An introduction appears over the website and reveals the hero after the animation finishes.

**Considerations:**
- Does the overlay delay access to actual content?
- Does an opaque overlay interfere with perceived loading?
- Is the underlying hero loaded before the introduction completes?
- Does the overlay cause additional rendering work?
- Is the transition seamless?
- Can the visitor interrupt or skip the introduction?
- LCP impact: typically pushes LCP by the intro's duration.

### Approach B: Hero-integrated introduction

The animation happens within the existing hero section.

**Considerations:**
- Can the hero itself provide the animation?
- Can existing hero elements be animated directly?
- Can the initial hero state be transformed into its final state?
- Can the website remain accessible while the animation plays?
- Does this approach reduce unnecessary overlays and transitions?
- LCP impact: usually preserves LCP, as the hero's first paint is the content.

### Decision framework

| Factor | Favours Overlay | Favours Hero-Integrated |
|---|---|---|
| Need full-frame moment | ✓ | |
| Hero is already the composition | | ✓ |
| LCP is critical metric | | ✓ |
| Complex multi-beat choreography | ✓ | |
| Simple settle/resolve | | ✓ |
| Existing hero elements carry identity | | ✓ |
| Mobile performance constrained | | ✓ |

**Do not assume** overlay-based intros are always bad. **Do not assume** hero-integrated
animations are always better. Choose based on actual website architecture and constraints. The
agent must explain why its selected approach is appropriate.

---

## 5. Verification protocol

1. **LCP delta.** Two runs, same conditions, Network throttled to Fast 3G, CPU 4×. Record LCP, CLS,
   TBT. Accept only if the delta is stated and understood.
2. **Frame timing.** Chrome DevTools Performance, 4× throttle, record the whole intro. Look for
   frames over 16.7ms and for long tasks over 50ms. The seam frame is the one that matters most.
3. **Layout shift.** CLS must be 0.0 during the intro and the handoff. A single shift at the seam
   counts.
4. **Bundle.** Compare build output before and after. Attribute every added kilobyte.
5. **Repeat on the device floor.** If it holds only on desktop, it does not hold.

```js
// in-page frame-time sampler for the intro window
const gaps = [];
let last = performance.now();
const tick = (t) => { gaps.push(t - last); last = t; if (gaps.length < 240) requestAnimationFrame(tick); };
requestAnimationFrame(tick);
// after the intro: gaps.filter(g => g > 16.7).length  -> should be 0–2
```

## 6. Red flags in review

- The hero is hidden until the intro completes.
- The intro loads an image or font the hero does not already use.
- The intro's last frame is produced by JS after a timeout rather than by the animation's own end.
- `will-change` appears in a stylesheet for more than one element.
- The intro runs more than once per session.
- The reduced-motion path is implemented as `display: none` on the overlay.
- The intro's easing is copied from a reference rather than from the site's own tokens.

## 7. Report format

Add to the analysis file:

```md
### Performance
- Duration: 3.4s motion + 1.2s hold = 4.6s total (or actual duration with justification)
- Beats: 3 (0.8s / 1.4s / 1.2s) — or actual beat count with justification
- Implementation: overlay / hero-integrated (with rationale)
- Added bytes: 6.2KB (CSS 3.1KB, inline SVG 3.1KB)
- LCP delta at 4× / Fast 3G: +1.9s (hero renders underneath; overlay dismissed on interaction)
- CLS during intro and seam: 0.00
- Frames over 16.7ms on device floor: 1 (the flood's first frame)
- Device floor tested: Pixel 4a, 4× CPU throttle
- Accepted / not accepted, and why
```
