# Worked example — the refusal

> **Illustrative.** Invented site, realistic reasoning. Not a real product.

**Site:** Slate — event analytics for small engineering teams.
**Viewports measured:** 1440×900, 390×844.

This example exists to show the **gate**. The correct output of this run is no intro.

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

**Highest seam:** the numerals, because the h1 is the hero. **Eliminated:** the logomark — a logo
sting on a site whose identity is not its logo.

---

## 3. Existing motion

Transitions 150ms `cubic-bezier(.4,0,.2,1)`, opacity and background only. A scroll-triggered fade on
section headings at 400ms. No library.

**The intro must not contradict:** fast, dry, no overshoot, no spring.

---

## 4. Arrival test

| Question | Answer |
|---|---|
| Traffic source | search and product-led signups |
| First vs repeat visit | high first-time volume, frequent returns |
| Device mix | 70% desktop, 30% phone |
| What must be understood within 2s | it is fast, and it is for engineers |
| Can this page afford 3–6s? | **no** |

**Verdict: refuse.**

Search traffic, high volume, visitors evaluating in seconds, and a page whose entire argument is
latency. A 3–6s sequence would contradict the product claim before the visitor reads it. The
honest recommendation is **no intro at all** — the live event log already provides the entrance,
because it is real DOM doing real work.

---

## 5. What this skill will not do here

The tempting wrong answer is a 1.4s type-on of the headline:

```
0.00 – 0.10s   grid rules fade to .08 opacity
0.10 – 0.55s   log rows appear, 45ms apart
0.35 – 0.85s   h1 types on, 22ms per glyph
0.85 – 1.00s   accent underline scaleX 0 → 1
1.00 – 1.40s   hold
```

It is tasteful, it uses the site's own material, and it is **not this skill's output**. It fails
the gate on four counts:

1. **One beat.** There is no second event, no causal link, no through-line that needs a sequence.
2. **Below the floor.** 1.4s is a reveal; the skill's tier starts at 3s.
3. **A 0.4s hold** is a settle, not a hold; it cannot read as confidence.
4. **It taxes the claim.** The page sells 40ms; a 1.4s entrance argues the opposite.

If the owner wants a brand moment on this page, the answer is not a longer intro. It is a different
page — a launch page for a benchmark, a campaign microsite, a conference landing page. On those, the
identity work above becomes usable, and the skill applies.

---

## 6. What the analysis file should contain

- Section 4: **refuse**, with the reason above.
- Sections 5–13: not filled. There is no landing state, seam, beat sheet, or verification, because
  there is no intro.
- Implementation notes: "No files touched."

This is a completed run, not a failed one. The skill's job includes knowing where this level of
intro does not belong.

---

## Why this example exists

The fastest way to produce a bad intro is to accept every page that asks for one. A 1–2s reveal on a
speed-led SaaS page is the exact failure this skill was rebuilt to prevent: it is too short to be a
sequence and too long to be free. Refusing is the correct output.
