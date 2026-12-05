# Intro to Hero: Landing State, Host, and Seam

The transition is not an effect added at the end. It is a **constraint set at the beginning**:
measure where the intro must end, then design backwards from there.

You cannot design an ending before the motion exists. You *can* fix the endpoint before the
concept, because the endpoint is not a creative decision — it is the hero as it already is.

---

## 1. Measure the landing state (before any concept)

Do this in the browser, on the real hero, at the real viewport sizes. Record numbers.

```js
// landing-state.js — run in the console on the hero, or via Playwright
(() => {
  const q = (s) => document.querySelector(s);
  const hero = q('header, [class*="hero"], main > section:first-child') || document.body.firstElementChild;
  const read = (el, label) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return {
      label,
      rect: { x: r.x, y: r.y, w: r.width, h: r.height },
      font: `${cs.fontWeight} ${cs.fontSize}/${cs.lineHeight} ${cs.fontFamily.split(',')[0]}`,
      letterSpacing: cs.letterSpacing,
      color: cs.color,
      background: cs.backgroundColor,
      transform: cs.transform,
      opacity: cs.opacity,
      position: cs.position
    };
  };
  const targets = {
    hero: read(hero, 'hero'),
    nav: read(q('nav, header nav'), 'nav'),
    logo: read(q('nav svg, header svg, [class*="logo"]'), 'logo'),
    h1: read(q('h1'), 'h1'),
    sub: read(q('h1 + p, h1 ~ p'), 'sub'),
    cta: read(q('[class*="cta"], a[class*="button"], button'), 'cta'),
    media: read(q('[class*="hero"] img, [class*="hero"] video, main img'), 'hero media')
  };
  const fonts = [...document.fonts].map(f => `${f.family} ${f.weight} ${f.status}`);
  return { viewport: [innerWidth, innerHeight], scrollY, targets, fonts };
})()
```

Record, per viewport:

- the hero's rect and background (colour **and** any image/gradient)
- the logo's rect inside the nav — this is where a travelling mark must end
- the h1: text, font, size, weight, tracking, colour, and its rect
- the CTA and any supporting copy
- the hero media element: `naturalWidth/Height`, whether it is decoded, `loading` attribute
- loaded fonts and their status
- whether any hero element is already animating on mount

Store this as `landing-state.json` in the working notes. The intro's last frame is this file.

### The two numbers that decide the architecture

- **Does the hero's h1 already exist in the DOM at first paint?** If yes, type-persistence seams
  are open to you. If it is client-rendered after hydration, that seam is closed.
- **Is the logo SVG in the nav?** If yes, a travelling mark can end exactly on it. If it is a
  raster `<img>` at a different aspect, a shared-element seam will drift.

---

## 2. Choose the host pattern

| Pattern | Cost | Interruptible | Seam quality | Use when |
|---|---|---|---|---|
| **Hero-internal** — no overlay; hero elements animate in place | lowest | yes | best (nothing to hide) | best when the hero is already the composition |
| **Overlay above a rendered hero** — fixed layer over live DOM | medium (hero paints behind) | yes | good if the endpoint matches | the site needs a full-frame moment |
| **Separate splash route** | low to build, high to live with | no | poor | almost never — see below |
| **Canvas / WebGL takeover** | highest | no | worst | only when the site already ships a canvas pipeline |

**Splash routes are usually wrong.** They break deep links and hash anchors, they defeat back/forward
restoration, they are invisible to crawlers, and they replay on every share. Only defensible for
a brand campaign page whose whole purpose is the entrance.

**Canvas is usually wrong for a different reason.** The ending has to reconcile with a DOM hero, and
that reconciliation is where the seam dies. If the site has no canvas today, adding it for an
intro violates the dependency rule.

State the rejection explicitly in the analysis: "splash rejected because the site's URLs are
shared and indexed" is a decision; silence is not.

---

## 3. Seam patterns

Ranked by how reliably they read as continuous. All require the measured landing state.

### S1 · Type persistence (strongest, cheapest)
The intro's type **is** the hero's h1 — same node, same font, same position. Only tracking,
opacity or colour animate. Nothing travels, so nothing can jump.

*Needs:* the h1 present at first paint; a font that stays loaded.
*Fails when:* the intro renders its own copy of the text in a different node and the swap is
visible on a slow frame.

### S2 · Shared element travel (FLIP)
An element starts at intro position/size and ends exactly at its measured hero rect.
Implement with `getBoundingClientRect()` on the real target, then transform a duplicate from that
delta — never hand-tune end coordinates.

*Needs:* the target to exist and be measurable at intro time; matching aspect ratio or a
`clip-path`/`object-fit` tolerant design.
*Fails when:* the nav logo is raster and the intro mark is vector, or the nav is hidden on mobile.

### S3 · Field inversion
The background colour flips as the type resolves (catalog C16). No geometry to reconcile.

*Needs:* a two-colour identity with real contrast.
*Fails when:* the palette is low-contrast — the flip becomes a flicker.

### S4 · Flood / expanding field
A coloured element (the ring, the light cone, a panel) scales past the viewport and *becomes* the
hero background (catalog C05, C15).

*Needs:* the hero background to be a flat or gradient colour the flood can land on. If the hero is
a full-bleed photograph, the flood has to become the photo's container instead.
*Fails when:* the flood ends at a slightly different colour than the hero's background — the seam
is then a visible step, and it is always noticed.

### S5 · Clip-path expansion from the hero's own element
A clip region grows from the CTA, the hero image, or the logo, revealing the page inside it.

*Needs:* a hero element with enough area to originate the region.
*Fails when:* `clip-path` animation runs on an element that also has `transform` or `filter` —
compositing degrades and the reveal stutters on mid-range Android.

### S6 · Frame-for-frame geometry match
Only for canvas or splash hosts: the final canvas frame is rendered to match the hero's first paint
exactly, then swapped.

*Needs:* a pixel diff under tolerance (see below).
*Fails when:* device pixel ratio differs, or the swap lands one frame late.

### S7 · Carrier survives into the mark
The element that performed the reveal becomes part of the composition (catalog C20). The seam is a
scale and a position change, not a handoff.

*Needs:* a mark with a natural resting position for the carrier.
*Fails when:* the carrier has to be removed at the end — then it was decoration, not a carrier.

---

## 4. Failure modes to check, in order

These are the mechanisms by which "seamless" intros visibly break.

1. **Font swap twice.** FOUT inside the intro, then again when the hero's font resolves. Gate the
   intro on `document.fonts.ready`, or use `font-display: optional` for the hero and preload the
   one weight the intro needs.
2. **Hero media not decoded at reveal.** The reveal exposes an empty rectangle. Preload and
   `decode()` the hero image before starting; if it is not ready, start the intro anyway but do
   not reveal until it is, or use a low-quality placeholder that the real image replaces invisibly.
3. **Hydration mismatch.** The intro exists only client-side while the hero markup reconciles
   underneath it. On SSR, render the intro's wrapper in the server HTML with its final state, and
   run the animation only after hydration — otherwise the first frame flashes.
4. **The hero animates behind the overlay.** A scroll-reveal or a carousel that starts on mount
   will already be finished when it is revealed. Pause hero animations until the intro hands off.
5. **Scroll position restored mid-intro.** On back/forward, the browser restores scroll under the
   overlay. Disable the intro on `popstate` and on `history.scrollRestoration` restores.
6. **Sticky nav and fixed headers.** They are in the flow above the hero; the landing state must
   include the nav's own height and offset, or the travelling logo lands 64px short.
7. **bfcache restore.** A page restored from bfcache has been visually frozen; a CSS `animation`
   may resume mid-frame. Detect `pageshow` with `event.persisted` and settle instantly.
8. **The reveal is one frame late.** Swap the overlay out on the same frame the intro's final
   transform completes, not on `animationend` for a different element.

---

## 5. Verification: the seam test

1. Record the intro's final composition and the hero's first settled composition at the same
   viewport.
2. Diff them. Target: **no visible discontinuity** in position, type, and colour. For S6, require a
   pixel diff under an agreed tolerance.
3. Step through the handoff frame by frame at 4× CPU throttle. Most seams fail here, not on a fast
   machine.
4. Repeat at 390×844 and at the widest supported desktop width. A seam that holds at one viewport
   and not the other is a positioning bug, not a design problem.
5. Reduce motion, reload: the seam must still hold with the animation removed — the reduced-motion
   path lands on the same endpoint.

## 6. Checklist before implementation

- [ ] `landing-state.json` recorded at both viewports
- [ ] contextual evaluation completed with recommendation and reasoning
- [ ] through-line written, and it implies at least one identity-bearing event
- [ ] beat sheet written: beats with intent, carrier, from → to and link (count serves concept)
- [ ] filler tests run; no beat removable without losing the through-line
- [ ] host pattern chosen with trade-off rationale (overlay vs hero-integrated vs canvas)
- [ ] seam pattern named, with the carrier identified
- [ ] the end state expressible in numbers (x, y, w, h, font-size, colour)
- [ ] the reduced-motion variant described: final state immediately, no travel
- [ ] font and media readiness plan stated
- [ ] SSR / hydration behaviour stated
- [ ] replay policy stated
