# Beat Sequencing

This skill builds one thing: **an intro sequence of causal beats** — typically 3–6 seconds and
2–4 beats, but duration and beat count serve the concept, not the other way around.

The unit is the beat, not the mechanism. A single move — however well eased — is a reveal. A
slideshow of unrelated effects is a slideshow. What makes an intro feel reference-level is not
duration; it is **events that build on each other**, each with its own craft, ending in the hero.

---

## 1. When this applies — contextual evaluation

This skill is for pages where an entrance can serve the experience: marketing pages, product
presentations, portfolios, launch pages, campaign pages, brand sites. The visitor arrived with
intent that can accommodate an introduction.

**Refuse** — and say so — when the evaluation shows an intro would not improve the experience:

- the page's argument is speed or immediacy (checkout, dashboard, search results);
- the visitor needs immediate access to content or functionality;
- the site has no distinctive material to sustain the concept without inventing external assets;
- an introduction would create more friction than value.

A single well-designed beat is acceptable when it achieves the intended result. There is no
"short version" penalty — a 2.5s logo transformation that communicates the brand is valid. A
1.4s type-on that only mimics a loader is not.

---

## 2. Write the through-line before any beat

One sentence, the same shape as the identity claim, but about the sequence:

> **The intro takes <the site's material> from <start state> to <the hero's state> by
> <the one transformation>.**

Examples:

- "A single red slash is the foundry's whole mark; the intro proves one stroke can become every
  letter, then puts the stroke back to work in the nav."
- "One dot is the only ornament on the page; the intro sends it around the headline and parks it
  in the nav, where it already lives."
- "The site's two colours are the whole identity; the intro states the name in one and flips the
  field to the other at the moment the name lands."

Tests:

| Test | Question |
|---|---|
| One sentence | Can you say it without "and then"? |
| Falsifiable | Would a competing site need a different sentence? |
| Event-bearing | Does it imply at least one distinct event? (Two+ is typical; one is acceptable when justified) |
| Endpoint | Does its final clause name the hero's real state? |

If the sentence describes one event and that event is a generic reveal (fade-up, type-on without
identity), stop — that is a loader, not this skill. A single identity-bearing event (e.g., a logo
transforming into the nav mark) is valid.

---

## 3. What counts as a beat

A beat is **a change a viewer could describe in one clause after seeing it once**: "the letters
landed", "the field went white", "the mark went to the nav".

- Two changes the viewer cannot separate in description are one beat.
- Two changes separated only by a different element moving are still one beat if they land
  together.
- A beat has an **intent**: what the viewer now knows that they did not know before.
- A beat has a **carrier**: what performs it.
- A beat has a **from → to**: two states, each nameable.

If you cannot write the intent as "the viewer learns that…", it is texture, not a beat.

---

## 4. The beat sheet

Write this before code. It replaces the single-mechanism timeline.

```
Through-line: <one sentence>
Budget: 4.6s total / 3.4s motion / 1.2s hold
Carrier policy: <the element(s) that survive across beats>

#   Clock          Intent (viewer learns)              Carrier      From → To                 Link      Ease / modifier
B1  0.00–0.55      the mark is one stroke              slash        off-screen → centre       carry     draw, cubic-out
B2  0.55–1.90      the stroke makes letters            slash→type   one stroke → 8 glyphs     carry     split, 28ms stagger
B3  1.90–2.80      it is a typeface, not a logo        wordmark     name → name + "46"        carry     rise, 40ms stagger
B4  2.80–3.40      the intro becomes the page          slash        centre → nav              match cut S2 travel, 620ms
Hold 3.40–4.60
```

Rules for the sheet:

- **Beat count serves the concept.** Typically 2–4. A single beat is acceptable when it achieves
  the result. Above four, the viewer stops counting and starts waiting.
- **Every beat has an intent.** No intent, no beat.
- **Every beat names its link** to the next: carry, match cut, inversion, or named blank.
- **Every beat names its mechanism** from the catalog, or marks it `reasoned`.
- **The last beat is the handoff.** The sequence does not end and then cut to the hero; its final
  event *is* the seam.
- **The hold is not optional.** ≥ 25% of total runtime, and at least 0.8s.

---

## 5. Causal links between beats

A sequence reads as one thing when each beat's end state is the next beat's start state. Four
links are legitimate:

| Link | What it means | Example |
|---|---|---|
| **Carry** | an element survives from beat to beat | the slash becomes the letters |
| **Match cut** | the last frame of A equals the first frame of B in position, scale or colour | the ring becomes the hero's background |
| **Inversion** | the next beat states the opposite of the last | red field → white field |
| **Named blank** | the empty frame is itself the information | establish → blank → rebuild (C17) |

A **reset** is not a link: everything disappears and a new composition appears. That is a
slideshow, and it is the single most common way a long intro fails. If a beat needs a reset, the
sequence has two unrelated ideas in it.

Prefer **one carrier that survives the whole sequence**. Multiple carriers are allowed only when
each one is handed off through a carry or a match cut — never introduced cold.

---

## 6. The pause is part of the beat

Beats need air between them, or they read as one blur (T03).

- **Inter-beat pause: 80–150ms.** Long enough to register as a landing, short enough not to read
  as a stall.
- **Above 250ms** the pause is a named blank and must be doing work. Otherwise cut it.
- **Stagger is intra-beat only.** If elements from two different beats stagger together, they are
  one beat; merge them or separate them in time.
- **One overshoot per sequence**, on the final arrival. Overshooting every beat reads as playful
  regardless of brand.
- **One full-field repaint per sequence** (inversion, flood, background change). Two is a strobe.
- **Blur only on fast travel**, removed on the settling frame. Never on the hold.

Craft per beat is what separates reference-level from adequate: a 0.5s beat with an in-curve, an
out-curve, a 28ms stagger and a 90ms settle reads more expensive than a 2s beat with one global
ease.

---

## 7. Filler tests

Every beat must survive all five. A beat that fails any one is decoration, and decoration is what
makes a long intro feel long instead of rich.

1. **Removal** — delete the beat. Is the through-line still legible? Then it was filler.
2. **Description** — can you state its intent in one clause? If not, it is texture.
3. **Information** — does the viewer learn something new? Repeating the previous beat in a new
   colour is not new.
4. **Replacement** — could a 120ms pause do the same job? Then do the pause.
5. **Competitor** — would the beat work unchanged on another site with the same colours? Then it
   is a stock move, not identity.

---

## 8. The seam is still chosen first

Duration does not relax the endpoint rule. Before the beat sheet:

- measure the hero's landing state;
- choose the seam pattern;
- decide which beat performs the handoff;
- write that beat's final frame in numbers.

The **first frame** also matters: it must carry identity within 200ms. A blank field for half a
second is a 0.5s LCP regression that buys nothing. The first beat should start from something the
site already owns — a colour field, the mark's first stroke, the headline's first glyph.

---

## 9. Mobile is a different cut, not a smaller one

A 4.6s desktop sequence on a 390px screen is a different experience, not a scaled one.

- **Drop a middle beat.** Keep the first beat, the payoff, and the handoff.
- **Never compress** by shortening every beat proportionally — that removes the pauses, and the
  pauses are what make the beats legible.
- Re-measure the landing state at 390×844. The seam target moves; hard-coded desktop coordinates
  do not.
- If the mobile cut falls to a single beat that is a generic reveal, ship no mobile intro and let
  the hero stand. A single identity-bearing beat on mobile is acceptable.

---

## 10. Interruption and reduced motion

**Interruption** — any input jumps to the seam immediately. In a sequence the viewer may be
mid-beat, so the overlay may be removed with an opacity settle of at most 80ms; never a 300ms
fade, and never a replay. The endpoint is exact.

**Reduced motion** — present the **final visual state immediately**. For a sequence, this is the
payoff beat in its final state (the one that states the through-line), with a ≤200ms opacity fade.
Same endpoint, no travel, no stagger. Do not show a blank frame; a reduced-motion visitor still
gets the claim.

---

## 11. Decoding a reference (illustrative)

The catalog's Chhyang entry (`DdpEVmYCYpD`) is the corpus's clearest short sequence. Read as
beats, not as "a cool animation":

| # | Intent | Carrier | Link to next |
|---|---|---|---|
| B1 | the letters are loose, the field is red | glyphs on paths (C12) | carry |
| B2 | the name is the mark | glyphs lock up; "!" becomes "I" (C06) | match cut |
| B3 | the identity is the colour pair | field (C16) | carry into the hero |
| Hold | stillness | — | — |

Three beats, one through-line ("a name arriving is the whole identity"), one craft decision per
beat. That structure is reproducible. The specific letters are not — which is exactly why copying
the clip fails and decoding it works.

The clip's own hold is a reel hold. The website version keeps the beats and trims the hold to the
site's budget, which lands the sequence at roughly three seconds.

---

## 12. Failure modes

- **The slow reveal** — one move stretched to 5s with longer eases. Feels dead, not rich.
- **The slideshow** — beats separated by resets instead of links.
- **The demo reel** — each beat shows a different technique; the through-line disappears.
- **The double carrier** — two unrelated elements each perform a reveal; the viewer sees a cut.
- **Padding** — a beat exists to reach the duration target. Run the filler tests.
- **The cold open** — a blank frame while assets load, followed by a sequence that starts late.
- **The desktop transplant** — the full sequence shipped at 390px without a mobile cut.
- **The LCP surprise** — a long overlay on a page that needed its content in 1s.
