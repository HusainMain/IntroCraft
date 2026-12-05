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
headline; the rules are the second seam because they already frame it.

---

## 3. Existing motion

Hover transitions are 240ms `cubic-bezier(.4,0,.2,1)`, opacity only. No scroll animation. No library.

**The intro must not contradict:** nothing springs, nothing bounces, nothing moves faster than 240ms
per gesture.

---

## 4. Contextual evaluation

Direct and editorial links; low volume; visitors arrive deliberately. Repeat visits common.

| Factor | Assessment |
|---|---|
| Page purpose | Brand campaign / single-product launch — visual experience is the product |
| Visitor intent | Explore a visual experience, evaluate craftsmanship |
| Business/usability impact | Strengthens brand perception; no critical task interrupted |
| **Recommendation** | **Full introduction** — the entrance communicates the brand's precision |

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
| Duration | 3.4s motion + 1.2s hold = 4.6s (serves the three-beat concept) |
| Beats | 3 (each advances the through-line) |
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

**S1 · type persistence.** The h1 is the same node from first paint. Only per-glyph transforms and
opacity animate; the glyphs are laid out at final tracking from the start, so the line never
reflows.

End state is the measured state above — nothing to reconcile.

---

## 9. Through-line and beat sheet

**Through-line:** *A precision instrument is a set of measurements resolving into a name.*

**Carrier policy:** the hairline rule frames every beat; the wordmark is the material of B2 and
survives into the hero. B1→B2 is a match cut (the rules land, then the wordmark resolves inside
that frame); B2→B3 is a carry (the labels attach to the wordmark's baseline).

| # | Clock | Intent (viewer learns) | Carrier | From → To | Link | Mechanism |
|---|---|---|---|---|---|---|
| B1 | 0.00–0.80 | the page is a measurement grid | rules | scaleX 0 → 1, origin left | match cut | reasoned: rule draw |
| B2 | 0.90–2.30 | the name is the instrument | wordmark | glyphs ±76px → 0, 40ms stagger | carry | C10 tracking collapse |
| B3 | 2.40–3.40 | the specimen is complete | labels + rule | opacity 0 → 1, 30ms stagger; underline scaleX 0 → 1 | carry | C11 + rule draw |
| Hold | 3.40–4.60 | stillness | — | — | — | T01 |

**Motion ends:** 3.4s · **Hold:** 1.2s · **Total:** 4.6s · **Hold share:** 26.1%

**Filler tests**

| # | Removal | One-clause intent | New information | Not replaceable by a pause | Not portable |
|---|---|---|---|---|---|
| B1 | no frame for the name | yes | the measurement grid | yes | yes |
| B2 | no product name | yes | the instrument | yes | yes — the rule frame is part of the beat |
| B3 | no specification | yes | calibre and size | yes | yes |

**Chosen because:** wide-set serif collapsing into tight tracking *is* "quiet and precise", and the
rules turn the move into a measurement rather than a logo animation. The mono labels are
load-bearing: they are the part that could not be moved to a perfume site.

**Rejected:**

| Candidate | Why it lost |
|---|---|
| C16 inversion | the site refuses colour events; the field is already the brand |
| C02 primitive assembly | there is no multi-part mark |
| C15 projection / flood | the product is a raster; the cone would invent an asset and delay LCP |
| C17 establish → rebuild | adds a phase without new information |

---

## 10. Reduced motion

The wordmark is present at final tracking; rules and labels are static; 200ms opacity 0 → 1 on the
whole lockup. No travel, same endpoint.

---

## 11. Replay policy

Once per session; skipped on hash anchors, deep links, back/forward, and internal navigation.

---

## 12. Verification

| Check | Result |
|---|---|
| Final frame matches landing state | pass — glyph positions identical |
| Duration / beats / hold | 4.6s · 3 · 26.1% |
| Seam discontinuity | none |
| CLS | 0.00 |
| Frames > 16.7ms on SE | 0 |
| LCP delta | +0ms — no overlay; h1 is LCP and paints immediately |
| Reduced motion | same endpoint, 200ms |
| Interruptible | Esc / click / wheel → endpoint |
| 390×844 | B1 dropped; 2 beats; 3.8s; re-measured |
| Blind-view through-line | 3/3 described "the measurements resolve into the name" |

**Note:** the product render is 480KB and is the heaviest element. It is preloaded and decoded before
the hold ends, so the reveal never exposes an empty frame.

---

## Why this example exists

A quiet brand does not get a smaller intro; it gets a **more precise** one. Three beats — grid,
name, specimen — each doing one job, with a hold long enough to read as confidence. The sequence is
4.6s because the material earns it, not because a duration target said so.
