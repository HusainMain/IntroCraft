# Worked example — SaaS

> **Illustrative.** Invented site, realistic reasoning. Not a real product.

**Site:** Slate — event analytics for small engineering teams.
**Viewports measured:** 1440×900, 390×844.

---

## 1. Identity claim

> **This site is a raw-event tool for engineers who distrust dashboards, and it earns that by
> setting every number on the page in the same 13px mono as its code samples.**

Artifacts:

1. One typeface family across UI and code; the mono cut is used for all numerals, including the hero.
2. Hero is a live event log, not an illustration.
3. Colour: `#0F1117` field, `#7C5CFF` accent used **only** on interactive elements.
4. Grid of 1px rules at `rgba(255,255,255,.08)`, 24px gutter.
5. The hero headline is a claim about latency, set in mono: `p95 in 40ms`.

Animateable? Yes — but only through type. There is no mark worth animating and no imagery at all.

---

## 2. Material inventory

| Element | Category | Identity | Animatability | Cost | Seam | Notes |
|---|---|---|---|---|---|---|
| Mono numerals | type | 5 | 5 | 0 | 5 | same node as h1 |
| Event log rows | UI fragment | 4 | 5 | 0 | 5 | real DOM, already in hero |
| Violet accent | colour | 3 | 3 | 0 | 4 | reserved for interaction |
| Logomark | mark | 2 | 4 | 0 | 2 | a small square, not in hero at scale |
| Grid rules | layout | 3 | 4 | 0 | 3 | 1px, hero-present |

**Eliminated:** logomark — identity weight 2, seam 2. Animating it would be a logo sting on a site
whose identity is not its logo. **Highest seam:** the numerals, because the h1 is the hero.

---

## 3. Existing motion

Transitions 150ms `cubic-bezier(.4,0,.2,1)`, opacity and background only. A scroll-triggered fade on
section headings at 400ms. No library.

**The intro must not contradict:** fast, dry, no overshoot, no spring.

---

## 4. Arrival context

Search and product-led signups; high volume; visitors evaluate in seconds; many repeat visits.

**Budget: 1.4s total.** This is the tightest of the three archetypes and it is not negotiable.

---

## 5. Landing state

| Target | Rect | Font | Colour |
|---|---|---|---|
| h1 `p95 in 40ms` | 96, 214, 624×72 | 500 64px/1.1 mono | `#F2F3F7` |
| Nav logo | 96, 24, 20×20 | — | `#7C5CFF` |
| Log panel | 96, 330, 903×268 | 400 13px/1.7 mono | `rgba(255,255,255,.64)` |
| CTA | 96, 640, 168×40 | 500 14px sans | `#0F1117` on `#7C5CFF` |

Hero present at first paint (SSR) · logo is SVG · the log panel has a 4s interval appending rows —
**it must be paused while any intro runs.**

---

## 6. Budget

| Ceiling | Value |
|---|---|
| Duration | 1.0s motion + 0.4s hold = 1.4s |
| Added bytes | ≤ 2KB (inline CSS only) |
| New dependencies | 0 |
| Properties | opacity, transform |
| Device floor | Pixel 4a, 4× CPU |

---

## 7. Host

**Hero-internal.** The hero is a product surface; covering it with an overlay would hide the one
thing that proves the claim.

*Rejected:* overlay — would push LCP by its full duration on a page whose whole argument is speed.

---

## 8. Seam

**S1 · type persistence.** The h1 node never moves.

**Risk:** the h1 starting at `opacity: 0` may delay LCP, because the page's largest content is not
painted until the intro lets it through. Mitigation: paint the h1 at full opacity from the first
frame and animate *the mask over it*, or accept a measured delta and state it. Do not assume the
metric is unaffected — measure both builds.

End state: the measured rect above, unchanged.

---

## 9. Mechanism

**C11 · character type-on**, applied to the hero's own content, at the site's own 150ms cadence.

```
0.00 – 0.10s   grid rules fade to .08 opacity (already present at .04)
0.10 – 0.55s   log rows appear, 45ms apart, opacity only
0.35 – 0.85s   h1 types on, 22ms per glyph, opacity only, no travel
0.85 – 1.00s   accent underline scaleX 0 → 1 under "40ms"
1.00 – 1.40s   hold
```

Claim fidelity 5 — the page types its own product claim, which is what the product does.
Seam 5 · Cost 5 · Distinctiveness 3.

**Rejected:**

- **C05 dot → ring → field.** Visually stronger, but it is the default SaaS opening and would work
  on any competitor. Substitution test fails.
- **C04 count-multiply.** Reads as a loading spinner, which on a page about latency is the worst
  possible association.

---

## 10. Reduced motion

All content present at final opacity; 160ms whole-block fade, no stagger, no underline draw. Endpoint
identical.

---

## 12. Verification

| Check | Result |
|---|---|
| Final frame matches landing state | pass |
| Seam discontinuity | none — same nodes |
| CLS | 0.00 |
| Frames > 16.7ms on Pixel 4a @4× | 0 |
| LCP delta | +180ms — measured, accepted, because the h1 is masked rather than zero-opacity |
| Reduced motion | 160ms, same endpoint |
| Log interval | paused during intro, resumed on end |
| 390×844 | type-on stagger reduced to 16ms; total unchanged |
| Interruptible | Esc / click / wheel / touch |

**Known compromise:** the character stagger costs ~18ms of scripting in total, spread across frames.
Accepted; measured, not assumed.

---

## Note on why this example exists

The mechanism here is the quietest in the catalog, and it is the right one. A SaaS site reached from
search does not have two seconds to spend on an entrance, and the strongest identity material it owns
is its typography. Recognising that the answer is "type resolving in place" rather than "find a more
impressive animation" is the skill working correctly.
