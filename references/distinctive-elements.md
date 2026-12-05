# Distinctive Element Discovery

Ordinary elements maintain a website. Distinctive elements are why it is remembered. Only the
second kind belongs in an intro.

The output of this step is an **inventory with scores**, not a selection. Selection is step 7.

## What counts as material

Do not limit this to assets. Anything the site already owns and a viewer could recognise is
material.

| Category | Examples | Usually overlooked? |
|---|---|---|
| Brand mark | logo, monogram, favicon, app icon | no |
| Brand name | the wordmark, its kerning, its casing | no |
| Typography | a display face, a mono label system, an italic mixing | often |
| Product / subject | product cutout, food photography, a rendered object | no |
| Illustration | character set, line drawings, spot graphics | sometimes |
| Geometry | the arch, the circle, the 1px rule, the 8px radius | yes |
| Pattern / texture | grid overlay, grain, halftone, repeating motif | yes |
| Colour | a signature pair, a single reserved accent | often |
| **Layout logic** | the grid, the alignment discipline, the way sections divide | almost always |
| **Motion grammar** | the existing easing, duration, and direction of travel | almost always |
| UI fragments | a real card, a real chart, a real input — for product sites | yes |
| Sound | a brand tone, if one exists | yes |

**Layout logic and motion grammar are first-class material.** A site whose identity is
"everything is divided by hairline rules" can produce a strong intro with no asset at all: the
rules draw. A site whose every transition is 120ms linear has a motion signature the intro can
inherit instead of contradict.

## Distinguishing distinctive from ordinary

An element is distinctive when removing it would make the site generic. Test each candidate:

1. **Removal test.** Delete it mentally. Does the site become interchangeable with its sector?
2. **Substitution test.** Would the nearest competitor's version fit without anyone noticing?
   If yes, it is a convention, not an identity.
3. **Recurrence test.** Does it appear in more than one place, or is it a one-off decoration?
4. **Load-bearing test.** Does it carry meaning (the product, the promise, the category) or only
   ornament?
5. **Ownership test.** Is it a stock component, a template pattern, or something made for this
   site?

Elements that pass 1 and 2 are the candidates. Elements that fail 2 are conventions — they can
still be *obeyed*, but they cannot *carry* an intro.

## Scoring

Score each candidate 1–5 on four axes. Do not average them; the profile is more informative than
the total, and the weakest axis is usually what decides.

**Identity weight** — how much of the site's recognisability depends on this.
5 = it is the site. 1 = present but anonymous.

**Animatability** — can it move without becoming something else?
5 = inherently temporal or transforms cleanly. 3 = needs invention. 1 = static by nature.
The 3-D logo with baked lighting is low; the flat 2D mark is high.

**Cost** — bytes, main-thread work, dependency, asset count. Record as a number, not a vibe.
A 12MB product video has high identity weight and disqualifying cost for a typical sequence.

**Seam value** — can this element plausibly end up inside the hero?
5 = it already exists in the hero, so it has somewhere to travel to. 1 = it must be discarded,
which forces a cut rather than a transition.

## Elimination before selection

Cut candidates that fail any of these:

- **Not owned.** Licensed stock, a template component, or something the site would not be allowed
  to reproduce.
- **Not reproducible at runtime.** Baked 3D renders, commissioned illustration with no layers,
  video-only marks.
- **Cost exceeds budget.** Cross-check against `performance-guidelines.md` before spending
  attention on it.
- **Contradicts the motion grammar.** A 4-second cinematic reveal on a site built on 120ms
  transitions.
- **Requires new external assets.** If the intro only works with a downloaded file the site does
  not have, it is the wrong idea. Generated implementation elements (inline SVG, CSS shapes,
  masks, clip paths, DOM elements) are not "new assets" — they are implementation tools.

## The inventory table

```md
| Element | Category | Identity | Animatability | Cost | Seam | Notes |
|---|---|---|---|---|---|---|
| Wordmark "ATR" | brand name | 4 | 5 (letters can track) | ~0 | 4 (nav logo) | tight tracking, wide-set caps |
| Petal mark | geometry | 5 | 5 (3 primitives) | ~0 | 1 (not in hero) | assembles from 3 shapes |
| Teal #0E3B3B | colour | 3 | 4 (field flood) | ~0 | 5 (hero bg) | used only in hero |
```

A good inventory has 4–8 rows after elimination. More than ten means nothing was cut.

## When nothing is animatable

Possible, and not a failure. The output is then:

- the claim still stands, with its artifacts
- the inventory is short and low-scoring
- the budget collapses to the low end
- the correct intro is a **hero-internal settle**: type and media resolving in place over
  150–250ms, with no travel, no overlay, and no new bytes

Do not manufacture an animation to justify the invocation. The smallest honest settle is always
available and always better than a forced spectacle.

## Handoff to step 7

The inventory feeds the mechanism choice, not the other way round. Note explicitly which
candidates score high on **seam** — those are the ones that can make the transition feel
inevitable rather than assembled.
