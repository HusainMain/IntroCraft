---
name: introcraft
description: Design and build a website intro sequence from the site's own visual identity, ending in a measured seam into the hero. Inspects the project, writes one through-line, measures the landing state, builds a beat sheet, implements it, and verifies the handoff. Use when asked for a cinematic intro, opening sequence, launch-page entrance, portfolio intro, or an intro at the level of a reference clip. The skill evaluates whether an introduction serves the page — it will recommend no intro when one would not improve the experience.
---

# IntroCraft

An intro is not a video played before a website. It is the site's identity, argued in motion.

The job is to find what makes this site recognisable and prove it through animation — not one
second, and not a minute. If the result would work on a different site with different colours, it
failed.

## What this builds

A sequence, not a transition:

- **Preferred range: 3–6 seconds total**, typically 2–4 beats, one hold — but duration and beat count
  serve the concept, not the other way around.
- Every beat changes what the viewer knows.
- The last beat is the handoff into the hero.
- Built primarily from material the site already owns; generated implementation elements (inline
  SVG, CSS shapes, masks, clip paths, DOM elements) are allowed when they serve the choreography.

A single move stretched to four seconds is still a reveal. So is a slideshow of unrelated effects.
The unit of this skill is the **beat** — but a single well-designed beat is acceptable when it
achieves the intended result.

## The one rule

**Constrain the vocabulary, not the grammar.** The intro may use only material the site already
owns — its real typefaces, tokens, mark, product images, layout geometry, easing. The composition,
timing and choreography are new.

An intro made of borrowed material is a template. An intro made of the site's material, arranged
in a way that has never been arranged, is identity. That distinction is the whole skill.

## Workflow

Do these in order. Each step's output is the next step's input. Do not skip to the animation.

| # | Step | Produces | Read |
|---|---|---|---|
| 0 | Inspect the project | stack, motion libs, tokens, assets, existing motion | `scripts/inspect-project.js`, `scripts/inspect-assets.js` |
| 1 | Identity claim | one sentence + 3–5 proved artifacts | `references/website-identity.md` |
| 2 | Animatable inventory | ranked material, not a choice | `references/distinctive-elements.md` |
| 3 | Contextual evaluation | full / subtle / hero-integrated / none, with reasoning | `references/performance-guidelines.md` |
| 4 | Budget envelope | duration range, dependency cap, property classes, device floor | `references/performance-guidelines.md` |
| 5 | Landing state | measured hero endpoint, in numbers | `references/intro-to-hero-transitions.md` |
| 6 | Host pattern | overlay / hero-internal / canvas, with trade-off rationale | `references/intro-to-hero-transitions.md` |
| 7 | Seam | the seam pattern and the beat that lands it | `references/intro-to-hero-transitions.md` |
| 8 | Through-line | one sentence the whole sequence argues | `references/beat-sequencing.md` |
| 9 | Beat sheet | beats with intent, carrier, from → to, link (count serves concept) | `references/beat-sequencing.md`, `references/animation-catalog.md`, `references/animation-selection.md` |
| 10 | Implement | code in the existing project | `references/animation-techniques.md` |
| 11 | Reduced-motion variant | final state immediately, no travel | `references/accessibility-guidelines.md` |
| 12 | Verify | pass/fail against the measured endpoint | `references/performance-guidelines.md` |

Fill `assets/templates/animation-analysis-template.md` before writing any code. If you cannot fill
a field, you have not finished the step — do not invent the field's content.

## Hard rules

1. **One through-line, beats that serve it, one hold.** Every beat must advance the through-line.
   A beat with no intent is texture; cut it. A single beat is acceptable when it achieves the
   result.
2. **Beats must be causal.** Each beat's end state is the next beat's start state, a deliberate
   inversion, or a named blank. A reset to a neutral frame between beats is a slideshow.
3. **No filler beats.** Run the five tests in `beat-sequencing.md` §7. If a beat can be removed
   without losing the through-line, remove it.
4. **The endpoint is measured, not imagined.** Read the hero's geometry from the DOM — element
   positions, type sizes, background colour, first-paint state of media. The last beat's final
   frame is that state. Never "close enough".
5. **Resolve early, then hold.** Motion finishes by roughly 70–75% of runtime. The hold is ≥25% of
   total and at least 0.8s. A sequence still moving when the page appears reads as unfinished.
6. **Duration serves the concept.** The preferred range is 3–6s. Shorter is acceptable when the
   concept communicates effectively. Longer requires explicit justification. The intro must be
   interruptible at any moment — scroll, click, key, or tap — without a visual glitch.
7. **No new dependencies.** If the site has no timeline library, use CSS or the Web Animations
   API. Adding GSAP to a site that does not have it is a decision for the owner, not the agent.
8. **No new external assets.** The mark, type, product imagery and colour already exist.
   Generated implementation elements — inline SVG, CSS shapes, gradients, masks, clip paths,
   DOM elements — are allowed when they serve the choreography. If the intro needs a downloaded
   file the site does not have, the idea is wrong.
9. **Never block content.** The hero renders underneath from the first paint. The intro covers
   it; it does not gate it. Do not delay hero requests behind the sequence.
10. **Replay must not happen.** Once per session. Never on a deep link, hash anchor,
    back/forward navigation, or internal route change.
11. **Reduced motion keeps the claim.** Present the final visual state immediately, travel
    removed, same endpoint. A hard cut from blank to content is its own defect.
12. **Mobile is a different cut.** Drop a middle beat or adjust the sequence. Never compress
    every beat proportionally; the pauses are what make beats legible.
13. **The first frame carries identity within 200ms.** No blank field while assets load.
14. **State the loser.** Every beat names the mechanism it beat and why, and every beat names the
    beat that was cut. A choice with no stated loser is indistinguishable from a template pick.

## Refuse these

- **A slow reveal.** One move padded with longer eases to fill time.
- **A slideshow.** Beats separated by resets instead of causal links.
- **A demo reel.** Each beat shows a different technique; the through-line disappears.
- **A generic fade-up, logo sting, or "letters assemble"** applied without identity justification.
- **A full-screen video file as the intro.** It cannot seam, cannot respect reduced motion, and
  cannot be interruptible.
- **Anything that requires hiding the hero until animation completes.**
- **A separate splash route** on a site whose URLs are shared, indexed, or advertised.
- **Animating the site beyond the intro.** That is a different job.

## Determine the site's entry condition first — contextual evaluation

Not a category veto — a contextual decision. Before recommending an introduction, analyze:

**A. Page purpose** — marketing page, product presentation, portfolio, dashboard, transactional,
documentation, utility interface.

**B. Visitor intent** — exploring a visual experience, needing immediate information, completing a
task, arriving from a campaign, repeat visit.

**C. Business and usability impact** — could an intro strengthen brand recognition? Improve product
presentation? Would it delay access to important content? Interrupt a user journey? Create more
friction than value?

**D. Recommendation** — select one:
1. **Full introduction** — a complete introductory animation when the experience justifies it.
2. **Subtle introduction** — a restrained, short introduction.
3. **Hero-integrated animation** — animation within the hero without blocking the page.
4. **No introduction** — preserve immediate access when an intro would be counterproductive.

The agent must explain its reasoning. Do not force an introduction because the skill was invoked.
Do not reject a suitable marketing or presentation page because its website belongs to a
traditionally utility-focused category.

## File map

```
SKILL.md
references/website-identity.md        12 dimensions, evidence vs inference, the claim
references/distinctive-elements.md    discovery, scoring, elimination
references/beat-sequencing.md         the core method: through-line, beats, links, filler tests
references/animation-catalog.md       carriers, families, evidence, cost
references/animation-selection.md     identity -> mechanism matching, per beat
references/intro-to-hero-transitions.md  landing state, host patterns, seams, failures
references/animation-techniques.md    implementation, timeline, fonts, media, SSR
references/performance-guidelines.md  budgets, measurement, verification
references/accessibility-guidelines.md  reduced motion, focus, screen readers, flashing
assets/templates/animation-analysis-template.md   the output contract
scripts/inspect-project.js            stack, motion libs, tokens, existing motion
scripts/inspect-assets.js             image/font weight and oversized assets
scripts/performance-check.js          build-output budget report
examples/                             worked analyses, illustrative
```
