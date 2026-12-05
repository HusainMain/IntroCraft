# Worked example — luxury brand

> **Illustrative.** Invented site, realistic reasoning. Not a real client, and no real URLs or
> assets. Use it for the shape of the argument, not the numbers.

**Site:** Maison Vallier — a watchmaker's single-product launch page.
**Viewports measured:** 1512×982, 390×844.

---

## 1. Identity claim

> **This site is a precision instrument sold to people who distrust marketing, and it earns that by
> refusing colour entirely and setting every label in 10px mono.**

Artifacts:

1. Palette is `#0B0B0C` and `#E8E4DC` — two values, no accent.
2. The wordmark is set in a high-contrast serif at 4.5% tracking, never smaller than 220px.
3. Every functional label ("CALIBRE 1904", "38MM") uses one mono, uppercase, 10px, 0.16em.
4. Hairline rules at 1px, never 2px, separating every section.
5. Photography is one product, one light source, no model.

Claim test: falsifiable (a third colour would break it) · specific (competitors use gold and
lifestyle imagery) · animateable (type and rules are motion-capable) · restatable (yes — "quiet and
precise").

---

## 2. Material inventory

| Element | Category | Identity | Animatability | Cost | Seam | Notes |
|---|---|---|---|---|---|---|
| Serif wordmark | type | 5 | 5 | 0 | 5 | same node as hero h1 |
| Hairline rules | layout logic | 4 | 5 | 0 | 4 | 1px, in hero |
| Calibre labels | type | 4 | 3 | 0 | 3 | mono, uppercase |
| Product render | product | 5 | 2 | 480KB | 2 | single PNG |
| Two-colour field | colour | 3 | 4 | 0 | 5 | hero background |

**Eliminated:** product render — 480KB is the hero's LCP element and must not be delayed; animating
it would put a decode in the seam. **Highest seam:** the wordmark, because it is literally the hero
headline.

---

## 3. Existing motion

Hover transitions are 240ms `cubic-bezier(.4,0,.2,1)`, opacity only. No scroll animation. No library.

**The intro must not contradict:** nothing springs, nothing bounces, nothing moves faster than 240ms
per gesture.

---

## 4. Arrival context

Direct and editorial links; low volume; visitors arrive deliberately. Repeat visits common.

**Budget:** 2.2s. Acceptable because the audience is self-selected and the page sells one object.

---

## 5. Landing state (measured)

| Target | Rect | Font | Colour |
|---|---|---|---|
| h1 wordmark | 148, 402, 1216×164 | 300 164px/1 serif, 0.045em | `#E8E4DC` |
| Nav logo | 32, 28, 96×13 | 300 13px serif | `#E8E4DC` |
| CTA | 148, 690, 214×44 | 500 11px mono, 0.16em | `#0B0B0C` on `#E8E4DC` |
| Field | full | — | `#0B0B0C` |

Hero present at first paint · logo is SVG · nothing self-animating.

---

## 6. Budget

| Ceiling | Value |
|---|---|
| Duration | 1.5s motion + 0.7s hold = 2.2s |
| Added bytes | 0 (inline SVG + 1.1KB CSS) |
| New dependencies | 0 |
| Properties | transform, opacity |
| Device floor | iPhone SE (2020) |

---

## 7. Host

**Hero-internal.** No overlay. The hero is already the right composition; the intro is the hero
resolving.

*Rejected:* overlay — pointless, because there is nothing to cover that the hero does not already
provide. Splash — the page is linked from editorial.

---

## 8. Seam

**S1 · type persistence.** The h1 is the same node from first paint. Only tracking and opacity
animate.

End state is the measured state above — nothing to reconcile.

---

## 9. Mechanism

**C10 · tracking collapse**, restricted to a 0.9em → 0.045em tracking move with per-glyph
transforms, then **T01 · hold**.

```
0.00 – 0.15s   field settles from #17171A to #0B0B0C (opacity on a fixed layer)
0.15 – 0.95s   glyphs translate from ±76px to 0, 40ms stagger, cubic-bezier(.4,0,.2,1)
0.55 – 1.15s   hairline rules scaleX 0 → 1, transform-origin left
1.15 – 1.50s   mono labels fade in, 30ms stagger
1.50 – 2.20s   hold; CTA and product render are already present underneath
```

Claim fidelity 5 — wide-set serif collapsing into tight tracking *is* "quiet and precise".
Seam 5 · Cost 5 · Distinctiveness 3 (tracking collapse is common; the mono-label stagger is what
makes it specific).

**Rejected:** C08 outline trace on the product render — the render is a raster, no contour, and it
would delay LCP. C02 assembly — there is no multi-part mark.

Substitution test: would it work on a perfume site? Partly, which is why the mono labels are load-
bearing — they are the part that could not be moved.

---

## 10. Reduced motion

The wordmark is present at final tracking; 200ms opacity 0 → 1 on the whole lockup, rules appear
static. No travel, same endpoint.

---

## 12. Verification

| Check | Result |
|---|---|
| Final frame matches landing state | pass — glyph positions identical |
| Seam discontinuity | none |
| CLS | 0.00 |
| Frames > 16.7ms on SE | 0 |
| LCP delta | +0ms (no overlay; h1 is LCP and paints immediately) |
| Reduced motion | same endpoint, 200ms |
| Interruptible | Esc / click / wheel |
| 390×844 | tracking scaled to 0.03em via clamp; measured again |

**Note:** the product render is 480KB and is the heaviest element. It is preloaded and decoded before
the hold ends, so the reveal never exposes an empty frame.
