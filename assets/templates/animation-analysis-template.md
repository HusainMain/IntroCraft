# <Site name> — Intro Analysis

> Fill this before writing code. Every field is an input to the next one. If a field cannot be
> filled, that step is not finished. Do not write "TBD" and proceed.

**Date:** · **Site:** · **Viewports measured:** · **Author:**

---

## 1. Identity claim

> **This site is <identity> for <audience>, and it earns that by <the artifact that proves it>.**

**Artifacts (facts only — a file, a hex, a px value, a font name, a layout rule):**

1.
2.
3.
4.
5.

**Claim test**

| Test | Answer |
|---|---|
| Falsifiable — could an artifact contradict it? | |
| Specific — would it be false for the nearest competitor? | |
| Animateable — does an artifact imply motion? | |
| Restatable — can a viewer state it after 2s of intro? | |

**Inferences made (with the artifact each came from, and confidence):**

| Inference | Evidence | Confidence |
|---|---|---|
| | | |

---

## 2. Distinctive material inventory

| Element | Category | Identity | Animatability | Cost | Seam | Notes |
|---|---|---|---|---|---|---|
| | | | | | | |

**Eliminated, and why:**

| Element | Failed test |
|---|---|
| | |

**Highest seam-value candidate:**

---

## 3. Existing motion language

| Property | Value |
|---|---|
| Easing in use | |
| Durations in use | |
| Direction of travel | |
| Motion library | |
| Signature move, if any | |

**The intro must not contradict:** _

---

## 4. Arrival context

| Question | Answer |
|---|---|
| Traffic source | |
| First vs repeat visit | |
| Device mix | |
| What must be understood within 2s | |

---

## 5. Landing state (measured)

Recorded in `landing-state.json`. Summarise the numbers that decide the seam.

| Target | Rect (x, y, w, h) | Font | Colour | Notes |
|---|---|---|---|---|
| Hero | | | | |
| Nav / logo | | | | |
| h1 | | | | |
| Sub | | | | |
| CTA | | | | |
| Hero media | | | | |

**Hero present at first paint?** · **Logo is SVG?** · **Any hero element self-animating?**

---

## 6. Budget envelope

| Ceiling | Value | Why |
|---|---|---|
| Duration (motion + hold) | | |
| Added bytes | ≤ | |
| New dependencies | | |
| Property classes allowed | | |
| Device floor | | |

**Measured before:** JS __ KB · CSS __ KB · Images __ KB · LCP __ ms
*(from `scripts/performance-check.js`)*

---

## 7. Host pattern

**Chosen:**

**Rejected, with reason:**

- Splash route —
- Canvas / WebGL —
- Overlay —

---

## 8. Seam

**Pattern:** (S1 type persistence · S2 shared element · S3 inversion · S4 flood · S5 clip · S6 geometry match · S7 carrier survives)

**Carrier:**

**End state, in numbers:**

```
x, y, w, h:
font:
colour:
```

**Failure modes checked:**

- [ ] font swap
- [ ] hero media decode
- [ ] hydration mismatch
- [ ] hero self-animation behind overlay
- [ ] scroll restoration
- [ ] sticky nav offset
- [ ] bfcache
- [ ] one-frame-late reveal

---

## 9. Mechanism

**Chosen:** (catalog id + name)

**Carrier / material:**

**Shape:**

```
0.00 – 0.00s   ...
```

**Claim fidelity** __ / 5 · **Seam integrity** __ / 5 · **Cost realism** __ / 5 · **Distinctiveness** __ / 5

**Chosen because:**

**Rejected:**

| Candidate | Score | Why it lost |
|---|---|---|
| | | |

**Substitution test** — would this work unchanged on the three nearest competitors? Y / N

---

## 10. Reduced motion

**Variant in one sentence:**

**Endpoint identical?** Y / N · **No travel?** Y / N · **Duration:** __ ms

---

## 11. Replay policy

- Once per session via `sessionStorage`
- Skipped on: hash anchor · deep link · back/forward · internal navigation · reduced motion
  *(confirm each, or state the exception and why)*

---

## 12. Verification

| Check | Result |
|---|---|
| Final frame matches landing state | |
| Seam has no visible discontinuity | |
| No CLS during intro or seam | |
| Frames over 16.7ms on device floor | |
| LCP delta measured | |
| Reduced-motion path lands on same endpoint | |
| Interruptible by Esc / click / wheel / touch | |
| Screen reader reads hero immediately | |
| 390×844 verified | |
| Desktop verified | |
| Identity claim survives 2s of viewing | |

**LCP delta:** __ ms *(with intro vs without, 4× CPU, Fast 3G)*

**Accepted / rejected, and why:**

---

## 13. Implementation notes

- Files touched:
- Existing tokens consumed:
- Assets reused:
- Anything added (must be zero new assets):
- Known compromises:
