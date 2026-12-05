# Worked example — creative portfolio

> **Illustrative.** Invented site, realistic reasoning. Not a real person.

**Site:** Ana Okonkwo — motion designer, portfolio.
**Viewports measured:** 1512×982, 390×844.

---

## 1. Identity claim

> **This site is a motion designer's portfolio for people who hire on taste, and it earns that by
> putting one vermilion dot at the end of every headline as the only ornament on the page.**

Artifacts:

1. Every h1 ends with a dot in `#F04E23`; it is the only saturated element anywhere.
2. Display type at 136px, weight 800, tracking −0.03em.
3. Everything else is `#111` on `#F5F2EC`, no shadows, no gradients.
4. The nav is a single line of 12px caps with 0.1em tracking.
5. The nav also carries a second, smaller dot at its right edge.

Claim test: falsifiable (a second accent colour would break it) · specific (the dot is a signature) ·
animateable (a dot is the most animatable thing on the page) · restatable (yes).

---

## 2. Material inventory

| Element | Category | Identity | Animatability | Cost | Seam | Notes |
|---|---|---|---|---|---|---|
| Vermilion dot | geometry | 5 | 5 | 0 | 5 | exists in h1 and nav |
| Display headline | type | 4 | 5 | 0 | 4 | |
| Nav line | type | 2 | 3 | 0 | 3 | |
| Showreel still | media | 3 | 2 | 320KB | 1 | not on index |

**Eliminated:** showreel — 320KB, not present in the hero, seam 1. **Highest seam:** the dot,
because it literally appears twice in the hero's first frame — at the end of the headline and in
the nav.

---

## 3. Existing motion

Hover states lift cards by 6px over 200ms `cubic-bezier(.2,.8,.2,1)`. Work-grid items fade in on
scroll at 500ms. No library.

**The intro must not contradict:** a 200ms lift is the site's loudest move. Anything slower must
still feel like the same hand.

---

## 4. Contextual evaluation

Links sent directly to clients and studios; low volume; visitors arrive with intent and about 40
seconds to spare.

| Factor | Assessment |
|---|---|
| Page purpose | Portfolio — visual experience is the product |
| Visitor intent | Explore a visual experience, evaluate taste |
| Business/usability impact | Strengthens brand recognition; no critical task interrupted |
| **Recommendation** | **Full introduction** — the entrance is part of the portfolio experience |

---

## 5. Landing state

| Target | Rect | Font | Colour |
|---|---|---|---|
| h1 `I make things move` + dot | 112, 300, 1180×136 | 800 136px/0.95, −0.03em | `#111` |
| Dot in h1 | 1216, 396, 22×22 | — | `#F04E23` |
| Nav dot | 1412, 26, 8×8 | — | `#F04E23` |
| Nav line | 112, 26, 420×14 | 500 12px caps, 0.1em | `#111` |

Hero present at first paint · logo is text · nothing self-animating on the index.

---

## 6. Budget

| Ceiling | Value |
|---|---|
| Duration | 3.0s motion + 1.2s hold = 4.2s (serves the three-beat concept) |
| Beats | 3 (each advances the through-line) |
| Added bytes | 0 |
| New dependencies | 0 |
| Properties | transform, opacity |
| Device floor | iPhone 12 |

---

## 7. Host

**Hero-internal**, with a caveat: the headline begins as a single dot, so the first painted frame is
nearly empty.

*Rejected:* overlay — would put a decorative layer over a page whose content is the point.
*Rejected:* splash route — the portfolio is shared as a bare URL with no hash; a splash would break
every shared link.

---

## 8. Seam

**S2 · shared element travel**, measured against the nav dot.

```
from: h1 dot rect     1216, 396, 22×22
to:   nav dot rect     1412, 26, 8×8
dx = 196, dy = −370, scale = 0.364
```

Measured at runtime with `getBoundingClientRect()`, not hard-coded — the nav dot is `1rem` and moves
with the viewport.

**Mobile fallback:** below 768px the nav hides the dot, so the travel target does not exist. On
mobile the dot settles into the headline's period and stays; the seam is S1 instead. This is a real
branch, not a fallback hack.

---

## 9. Through-line and beat sheet

**Through-line:** *The vermilion dot is the site's only ornament; the intro makes it the pen that
writes the headline, then sends it to the nav where it already lives.*

**Carrier policy:** one dot survives the whole sequence. Its role changes — mark, pen, nav bullet —
but it is the same element throughout.

| # | Clock | Intent (viewer learns) | Carrier | From → To | Link | Mechanism |
|---|---|---|---|---|---|---|
| B1 | 0.00–0.55 | the only ornament is a dot | dot | scale 0.4 → 1 at the left baseline | carry | C20 carrier |
| B2 | 0.65–2.05 | the dot writes the headline | dot + glyphs | left margin → period; glyphs 0 → 1, 18ms stagger | carry | C20 + C11 |
| B3 | 2.15–3.00 | the dot already lives in the nav | dot | h1 period → nav dot, scale 1 → 0.364 | match cut | S2 |
| Hold | 3.00–4.20 | stillness | — | — | — | T01 |

**Motion ends:** 3.0s · **Hold:** 1.2s · **Total:** 4.2s · **Hold share:** 28.6%

**Filler tests**

| # | Removal | One-clause intent | New information | Not replaceable by a pause | Not portable |
|---|---|---|---|---|---|
| B1 | dot has no origin | yes | the ornament | yes | yes |
| B2 | no claim | yes | the headline is authored by the dot | yes | yes |
| B3 | seam becomes a cut | yes | the dot is native to the nav | yes | yes |

**Chosen because:** the dot-to-nav travel is specific to a site that uses a dot as punctuation. On a
competitor without the motif it is a bouncing ball.

**Rejected:**

| Candidate | Why it lost |
|---|---|
| C12 path-following arrival | the arc contradicts a site built on straight lines and 200ms lifts |
| C08 outline trace | no line-based material anywhere |
| C02 primitive assembly | nothing to assemble; the identity has no mark |

---

## 10. Reduced motion

The dot is present at its final positions — h1 period and nav — from the first frame; 180ms opacity
fade on the headline and nav line. No travel, same endpoint.

---

## 11. Replay policy

Once per session via `sessionStorage`; skipped on hash anchors, back/forward, and internal
navigation.

---

## 12. Verification

| Check | Result |
|---|---|
| Final frame matches landing state | pass |
| Duration / beats / hold | 4.2s · 3 · 28.6% |
| Seam discontinuity | none at desktop; mobile uses S1 branch |
| CLS | 0.00 |
| Frames > 16.7ms on iPhone 12 | 0 |
| LCP delta | +2.0s (headline completes at B2); accepted for a portfolio, reported |
| Reduced motion | 180ms, same endpoint |
| Interruptible | Esc / click / wheel / touch → dot jumps to nav |
| 390×844 | B3 dropped; dot settles into the period; 3.2s total |
| Screen reader | hides split glyphs, reads headline and nav once |
| Blind-view through-line | 3/3 described "the dot writes and then goes to the nav" |

**Note on the interrupt path:** interrupting must place the dot at its nav position *instantly*, not
fade the overlay out. A fade on interrupt is a second animation on top of an escape.

---

## Why this example exists

The site's strongest identity element was not a logo — it was a punctuation mark. Finding that, and
noticing it already existed in the nav where the sequence needed to end, is the whole method:
inventory by seam, then build beats that hand the carrier onward. The sequence is three beats, not
one move with a longer ease.
