---
name: introcraft
description: Design and build a website intro animation derived from the site's own identity rather than a template — inspect the project, compress its identity into one claim, select the elements that can actually move, measure the hero's landing state, choose a reveal mechanism and a seam, then implement and verify. Use when asked to add an intro, opening sequence, preloader, splash screen, loading animation, or a seamless handoff into the hero. Not for animating whole pages, redesigning the site, or generating a new site.
---

# IntroCraft

An intro is not a video played before a website. It is the first second of the website, compressed.

The job is to find what makes this site recognisable, and to spend the opening on that and
nothing else. If the result would work on a different site with different colours, it failed.

## The one rule

**Constrain the vocabulary, not the grammar.** The intro may use only material the site already
owns — its real typefaces, tokens, mark, product images, layout geometry, easing. The
composition, timing and choreography are new.

An intro made of borrowed material is a template. An intro made of the site's material, arranged
in a way that has never been arranged, is identity. That distinction is the whole skill.

## Workflow

Do these in order. Each step's output is the next step's input. Do not skip to the animation.

| # | Step | Produces | Read |
|---|---|---|---|
| 0 | Inspect the project | stack, motion libs, tokens, assets, existing motion | `scripts/inspect-project.js`, `scripts/inspect-assets.js` |
| 1 | Identity claim | one sentence + 3–5 proved artifacts | `references/website-identity.md` |
| 2 | Animatable inventory | ranked material, not a choice | `references/distinctive-elements.md` |
| 3 | Landing state | measured hero endpoint, in numbers | `references/intro-to-hero-transitions.md` |
| 4 | Budget envelope | duration cap, dependency cap, property classes, device floor | `references/performance-guidelines.md` |
| 5 | Host pattern | overlay / hero-internal / splash route / canvas | `references/intro-to-hero-transitions.md` |
| 6 | Seam | one carrier, named | `references/intro-to-hero-transitions.md` |
| 7 | Reveal mechanism | chosen carrier + the alternatives it beat | `references/animation-catalog.md`, `references/animation-selection.md` |
| 8 | Implement | code in the existing project | `references/animation-techniques.md` |
| 9 | Reduced-motion variant | the same idea, no travel | `references/accessibility-guidelines.md` |
| 10 | Verify | pass/fail against the measured endpoint | `references/performance-guidelines.md` |

Fill `assets/templates/animation-analysis-template.md` before writing any code. If you cannot
fill a field, you have not finished the step — do not invent the field's content.

## Hard rules

1. **One idea, one carrier, one hold.** One legible transformation. One element performs the
   reveal. One stillness at the end. Two carriers read as a cut, not a transition.
2. **The endpoint is measured, not imagined.** Read the hero's geometry from the DOM — element
   positions, type sizes, background colour, first-paint state of media. The intro's last frame
   is that state. Never "close enough".
3. **Resolve early, then hold.** Motion finishes before the intro ends. The hold is what reads as
   confidence; a clip that is still moving when the site appears reads as unfinished.
4. **Default budget: 1.6s, cap 2.5s.** Portfolio and creative sites may run to 4s. Anything
   longer needs the site owner to say so explicitly. The intro must be interruptible at any
   moment — scroll, click, key, or tap — without a visual glitch.
5. **No new dependencies.** If the site has no timeline library, use CSS or the Web Animations
   API. Adding GSAP to a site that does not have it is a decision for the owner, not the agent.
6. **No new assets.** The mark, type, product imagery and colour all already exist. If the intro
   needs a file the site does not have, the idea is wrong.
7. **Never block content.** The hero renders underneath from the first paint. The intro covers
   it; it does not gate it.
8. **Replay must not happen.** Once per session. Never on a deep link, hash anchor,
   back/forward navigation, or internal route change.
9. **Reduced motion keeps the idea.** Endpoint identical, travel removed, duration shortened.
   A hard cut from blank to content is its own defect.
10. **State the loser.** Every mechanism choice names the alternatives it beat and why. A choice
    with no stated loser is indistinguishable from a template pick.

## Refuse these

- A generic fade-up, logo sting, or "letters assemble" applied without identity justification.
- A full-screen video file as the intro. It cannot seam, cannot respect reduced motion, and
  cannot be interruptible.
- Anything that requires hiding the hero until animation completes.
- A separate splash route on a site whose URLs are shared, indexed, or advertised.
- Animating the site beyond the intro. That is a different job.

## Determine the site's entry condition first

Not a veto — a budget input. A page reached from paid traffic, search, or a product listing
tolerates ~0ms. A portfolio opened from a link someone sent tolerates seconds. If you cannot
tell, assume 0ms and build the hero-internal settle.

## File map

```
SKILL.md
references/website-identity.md        12 dimensions, evidence vs inference, the claim
references/distinctive-elements.md    discovery, scoring, elimination
references/animation-catalog.md       carriers, families, evidence, cost
references/animation-selection.md     identity -> mechanism matching rules
references/intro-to-hero-transitions.md  landing state, host patterns, seam patterns, failures
references/animation-techniques.md    implementation, timeline, fonts, media, SSR
references/performance-guidelines.md  budgets, measurement, verification
references/accessibility-guidelines.md  reduced motion, focus, screen readers, flashing
assets/templates/animation-analysis-template.md   the output contract
scripts/inspect-project.js            stack, motion libs, tokens, existing motion
scripts/inspect-assets.js            image/font weight and oversized assets
scripts/performance-check.js         build-output budget report
examples/                            three worked analyses, illustrative
```
