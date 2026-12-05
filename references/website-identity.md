# Website Identity Analysis

Twelve dimensions. Their purpose is not to produce a document — it is to produce **one sentence**
that survives contact with the animation.

Every dimension yields facts, inferences, or both. Keep them apart. A fact is checkable in the
source (a hex, a font file, a px value, a width). An inference is a hypothesis and must name the
artifact that produced it plus a confidence.

> Blended together, "the site feels luxurious" is unfalsifiable, and an agent will animate it
> confidently. Split, it becomes "hierarchy is carried by 140px type and 24px of leading, which
> is why it reads calm" — which can be checked, contradicted, and used.

---

## A. Colour

Record as values, not adjectives.

- Primary, secondary, accent, background, foreground — hex or `oklch()`, from the source
- Gradient usage: none / linear / mesh / radial; stops and direction
- Light or dark ground; whether it flips anywhere
- Contrast relationships: which pairs coexist, which are reserved for emphasis
- **Inference:** what the palette is doing (restraint, warning, warmth). Cite the pair.

## B. Typography

- Families, and their files: self-hosted or remote, variable or static
- Classification: serif / sans / mono / display / script
- Weights and sizes actually used in the hero, in px/clamp values
- Letter spacing and its direction (tight display vs wide small caps)
- Leading, and the ratio to type size
- Hierarchy: what each level does
- Distinctive treatment: a mixed italic, a swash, an optical-size shift, a mono label system
- **Inference:** what the type choices signal. Cite the file and the measurement.

## C. Visual language

- Geometry: circles, hard rectangles, arches, organic blobs
- Borders: 1px hairline, none, heavy rules; radius values
- Patterns and textures; noise, grain, grid overlays
- Shadow and elevation model
- Depth and layering: flat, stacked, 3D, parallax
- Repeated motifs and where they recur
- **Layout logic** — the spacing system, the grid, alignment discipline, how sections are divided.
  This is identity material and it is free to animate.

## D. Imagery and assets

- Photography: subject, crop, treatment, colour grading, aspect
- Illustration: line vs filled, palette, complexity
- 3D: rendered or real-time, materials, lighting
- Icons: stroke weight, corner treatment, grid size
- Product imagery: cutouts, lifestyle, renders
- Logo: vector or raster, lockup variants, clear space, monochrome variant
- Video, Lottie, or WebGL already present

## E. Brand personality

Choose from both axes and justify each with an artifact. The pair matters more than either half:

- Luxury / accessible · Professional / irreverent · Playful / serious · Minimal / dense
- Futuristic / traditional · Creative / systematic · Friendly / distant · Confident / modest

An unstoppable claim ("premium and playful and minimal") means the analysis failed. Pick the
tension the site actually holds.

## F. Emotional identity

What the visitor should feel in the first moments: trust, excitement, curiosity, exclusivity,
confidence, calm, inspiration, energy.

Record the target emotion and the mechanism producing it (scale, white space, saturation, speed
of existing transitions). Note where the target and the mechanism disagree — that gap is often
the most interesting thing to work with.

## G. Industry

- Sector and business model
- Audience: who, and what they already expect
- Conventions of the sector's websites (what every competitor does)
- Whether the site follows or deliberately breaks them

Following conventions is a legitimate choice. Breaking them is a claim, and the intro is where
that claim is cheapest to make.

## H. Purpose

- Type: portfolio, SaaS product, e-commerce, landing page, corporate, agency, dashboard, docs,
  editorial
- Primary objective and the one action the visitor should take
- What is being offered
- What the visitor must understand within one screen

## I. Content hierarchy

- Where the logo sits, and in what size
- Brand name: in a nav, as a hero wordmark, both
- The main headline and its role (statement, promise, description)
- The hero's main visual
- Primary CTA: label, position, weight
- Supporting elements
- **The single element that deserves the most attention.** If you cannot name one, the hero has
  a hierarchy problem and the intro will inherit it.

## J. Motion identity

- Existing animated elements: hovers, transitions, scroll reveals, marquees, carousels
- Easing in use — sample real values from CSS or the motion library config
- Durations in use
- Libraries present
- Whether there is a recognisable motion language, or motion is incidental

**The intro must not contradict this.** A site whose every transition is 120ms linear cannot open
with a 900ms spring and still feel like itself.

## K. Technical capability

- Framework, version, rendering model (SSR / SSG / SPA / static)
- Animation libraries and their versions
- CSS strategy: Tailwind, CSS modules, styled-components, plain
- Project structure and where a global overlay would live
- Asset pipeline: what formats are already produced
- Mobile implementation: breakpoints, whether there is a separate mobile tree
- Whether the runtime can support the idea at all — a canvas intro on a site with no canvas
  pipeline is a dependency decision, not a design decision

## L. Performance constraints

- Page weight, split by JS / CSS / images / fonts
- Largest Contentful Paint element, and whether the intro delays it
- Existing bottlenecks
- Device assumptions, and the slowest device the owner cares about
- What the intro would add: bytes, main-thread work, and time-to-content

Do not assume a modern framework guarantees animation performance. Measure what is there.

---

## M. Arrival context (added; it outranks most of the above for budget)

- Source of traffic: direct, search, paid, shared link, product listing
- First visit vs repeat
- Device mix
- What the visitor needs within 2 seconds

This is the input to the duration cap. Record it before the budget.

---

## Compressing to the claim

Twelve dimensions produce a document. The claim is one sentence of the form:

> **This site is <identity> for <audience>, and it earns that by <the artifact that proves it>.**

Examples of the shape, not of the answer:

- "A precision instrument sold to people who distrust marketing, and it earns that by refusing
  colour and setting every label in mono."
- "A friendly tool for beginners, and it earns that by keeping one rounded shape in every screen
  and never using a sharp corner."

Then: **3–5 artifacts** that prove it. Each must be a file, a hex, a px value, a font name, or a
layout rule. If an artifact would be true of most sites in the sector, discard it.

### The claim test

1. **Falsifiable?** Could a real artifact contradict it? If not, it is a mood, not a claim.
2. **Specific?** Would it be false for the site's nearest competitor?
3. **Animateable?** Does at least one artifact imply motion? If not, say so now — the intro will
   have to come from layout or type, and that changes the mechanism.
4. **Restatable?** Can a viewer state the claim after ~2 seconds of the intro? This is the
   acceptance test for step 10.

If the claim fails 1 or 2, the analysis is not done. If it fails 3, the site may have no
animatable identity — proceed to the low end of the budget, not to a bigger animation.
