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
| Restatable — can a viewer state it after the intro? | |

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

## 4. Contextual evaluation

| Question | Answer |
|---|---|
| Page purpose (marketing, product, portfolio, dashboard, transactional, docs, utility) | |
| Visitor intent (explore, immediate info, complete task, campaign, repeat) | |
| Business/usability impact — brand recognition? product presentation? delay content? interrupt journey? friction vs value? | |
| **Recommendation** (full intro / subtle intro / hero-integrated / none) | |

**Reasoning:**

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
| Duration (motion + hold) | preferred 3.0–6.0s total; shorter/longer with justification | |
| Beats | serves the concept (typically 1–4) | |
| Hold | ≥25% and ≥0.8s | |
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

**The beat that performs the handoff:**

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

## 9. Through-line and beat sheet

**Through-line — one sentence, no "and then":**

> **The intro takes <material> from <start> to <hero state> by <transformation>.**

**Carrier policy** (what survives across beats, and how):

| # | Clock | Intent (viewer learns) | Carrier | From → To | Link to next | Mechanism / ease |
|---|---|---|---|---|---|---|
| B1 | 0.00– | | | | carry / match cut / inversion / named blank | |
| B2 | | | | | | |
| B3 | | | | | | |
| B4 | | | | | | |
| Hold | | stillness | — | — | — | — |

*(Add or remove beat rows as the concept requires. A single beat is acceptable when it achieves the result.)*

**Motion ends at:** __ s · **Hold:** __ s · **Total:** __ s · **Hold share:** __%

**Filler tests — every beat must pass all five**

| # | Removal | One-clause intent | New information | Not replaceable by a pause | Not portable to a competitor |
|---|---|---|---|---|---|
| B1 | | | | | |
| B2 | | | | | |
| B3 | | | | | |

*(Add or remove rows to match beat count.)*

**Chosen because:**

**Rejected beats / mechanisms:**

| Candidate | Score | Why it lost |
|---|---|---|
| | | |

**Substitution test** — would this sequence work unchanged on the three nearest competitors? Y / N

---

## 10. Reduced motion

**Final visual state presented immediately (which beat, in its final state):**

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
| Duration serves concept (preferred 3–6s, hold ≥25% and ≥0.8s) | |
| Every beat has a stated intent and link | |
| No beat removable without losing the through-line | |
| First frame carries identity within 200ms | |
| Seam has no visible discontinuity | |
| No CLS during intro or seam | |
| Frames over 16.7ms on device floor | |
| LCP delta measured and accepted | |
| Reduced-motion path lands on same endpoint | |
| Interruptible by Esc / click / wheel / touch | |
| Screen reader reads hero immediately | |
| 390×844 mobile cut verified | |
| Desktop verified | |
| Blind-view through-line test (3 people) | |

**LCP delta:** __ ms *(with intro vs without, 4× CPU, Fast 3G)*

**Accepted / rejected, and why:**

---

## 13. Implementation notes

- Files touched:
- Existing tokens consumed:
- Assets reused:
- Generated implementation elements added (inline SVG, CSS shapes, masks, clip paths, DOM elements):
- External assets added (must be justified, avoid when possible):
- Known compromises:
