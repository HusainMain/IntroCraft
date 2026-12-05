# Animation Selection

The bridge between the inventory and the mechanism. This is the decision that determines whether
the intro belongs to the site or could belong to any site.

Inputs: identity claim, scored material inventory, measured landing state, budget envelope, host
pattern, **contextual evaluation**. If any is missing, selection is guesswork.

In this skill, selection happens at two levels: first for the **sequence's shape** (the
through-line and the beats that argue it), then **once per beat** for the mechanism that performs
it. Read `beat-sequencing.md` before this file. A mechanism is never chosen for the intro as a
whole; a four-second intro is not one mechanism played slowly.

## Procedure

### 1. Start from the seam, not from the animation

Sort the inventory by **seam value** and begin with the highest scorer. The seam is the hard
constraint: an element with identity weight 5 and seam value 1 will produce an intro that has to
be cut away rather than handed over. That cut is the thing viewers notice.

If nothing in the inventory scores above 2 on seam, the honest host pattern is **hero-internal**:
animate the hero's own elements in place. Do not build an overlay that has to disappear.

### 2. Filter by budget before generating ideas

Remove mechanisms whose cost exceeds the envelope — and remove arrival contexts that cannot afford
the tier at all. A canvas projection is not a candidate on a site with no canvas pipeline, however
long the budget. A paid-traffic landing page is not a candidate for this skill, however good the
idea. Do this before ideation so the ideas are native to the constraint.

### 3. Shape the sequence first, then cast each beat

Generate three **beat structures** from three different link patterns (carry-led, match-cut-led,
inversion-led). Each structure must have a through-line; beat count serves the concept (typically
2–4, a single beat is acceptable when justified). Pick the structure by the same four axes below.
Then, for each beat, generate candidates from three different families — assembly or transform,
type or draw, scene or object. Three candidates from the same family is one candidate.

### 4. Score each beat's mechanism

Four axes, 1–5. Do not average — the weakest axis usually decides.

**Claim fidelity** — does performing this mechanism *state the identity claim*?
A 5 means the mechanism is an argument for the claim. A 2 means it is decoration that happens to
use the right colours.

**Seam integrity** — does it end in the measured landing state without a visible cut?

**Cost realism** — measured against the envelope, not against what looks impressive.

**Distinctiveness** — could this run on the site's nearest competitor without alteration?

### 5. Choose, then state the losers

For the sequence, write: through-line, beat count, the link pattern, and the **beat that was cut**
plus why. For each beat, write: intent, carrier, material, from → to, the link to the next beat,
and the **two mechanisms rejected** plus why each lost. A choice without a stated loser is a
template pick with extra steps.

---

## Matching rules

Read the claim's dominant property, then look here. These are starting points, not answers — the
score decides.

| If the identity is… | First candidates | Avoid |
|---|---|---|
| a geometric mark that decomposes | C02 primitive assembly, C01 radial | anything organic |
| circular, optical, lens, orbit | C05 dot → ring → field | blocky assembly |
| typographic — the type is the brand | C10 tracking collapse, C11 type-on | a mark-led reveal with no mark |
| a name with punctuation or letterplay | C06 glyph morph, C12 path arrival | generic type-on |
| hand-drawn or illustrative | C08 outline trace | 3D, gloss, shine |
| tactile, painterly, editorial, food | C09 smear | mechanical multiplication |
| data, audio, measurement, tooling | C04 count-multiply, C05 | flourishes, script type |
| heritage, stamp, badge, seal | C07 seal snap | anything fast |
| a physical product or object | C15 projection / flood, or a product reveal | abstract geometry |
| colour-led, two-colour system | C16 inversion | multi-element builds |
| a lowercase wordmark with a tittle | C20 surviving carrier | assembly that discards its parts |
| confident, minimal, time-rich | C17 establish → rebuild | busy choreography |

### Matching the emotional target

Slow and still reads as **luxury** and **calm**. Fast and dense reads as **energy** and
**technical skill** — and, past a threshold, as nervousness. A 0.9s settle with a 2s hold reads
more expensive than a 3s build with no hold, on every device, at every budget.

### Matching the existing motion grammar

Sample the site's current easing and durations. The intro should sit at or slightly above the
slowest existing transition, not an order of magnitude beyond it. A site built on 120ms linear
cannot open with a 900ms spring and still feel like itself.

---

## Disqualifiers

Reject a candidate immediately if any apply.

- **Needs an asset the site does not have.** The idea is wrong, not under-resourced.
- **Cannot be interrupted.** Anything that must run to completion before the site is usable.
- **Cannot express reduced motion.** If the idea has no travel-free variant, it is the wrong idea.
- **Requires hiding the hero.** Content must render underneath from first paint.
- **Depends on a library the site does not ship.** Adding GSAP is the owner's decision.
- **Its endpoint cannot be matched to the measured hero.** If you cannot state the final frame in
  numbers, it cannot seam.

## Generic-move test

These are defaults. They are not forbidden, but using one requires a claim-level justification,
because a viewer has seen them on a hundred sites:

fade-up · letters rising into place · a shine sweeping across the logo · particle explosion ·
typewriter · a percentage counter · "hello" in a circle · curtain wipe · blurred text sharpening ·
3D cube assembling.

Run the **substitution test** before committing: place the intro on the three nearest competitors'
sites. If it survives unchanged, it is generic — reject it, however good it looks in isolation.

## Duration

Set from the contextual evaluation and budget envelope. The preferred range is 3–6s total with
2–4 beats. Motion resolves by ~70–75% of runtime; hold ≥25% and ≥0.8s. Always interruptible,
always once per session, never on a deep link.

Shorter is acceptable when the concept communicates effectively (e.g., a 2.5s identity
transformation). Longer requires explicit justification. A single beat is acceptable when it
achieves the result — do not pad to reach a minimum count.

If the sequence you designed is one beat and it is a generic reveal (fade-up, type-on without
identity), say so and stop rather than padding it.

---

## Output

```md
### Through-line
A single red slash is the foundry's whole mark; it becomes the alphabet, then goes back to work in
the nav.

### Beats
B1 0.00–0.55  the mark is one stroke          slash → centre        carry
B2 0.55–1.90  the stroke makes letters        slash → 8 glyphs      carry
B3 1.90–2.80  it is a typeface, not a logo    name → name + "46"    carry
B4 2.80–3.40  the intro becomes the page      centre → nav          S2, match cut
Hold 3.40–4.60

### Per-beat mechanisms
B1 C08 outline trace — the only mechanism that lets one stroke be the whole mark.
B2 C10 per-glyph transform + C12 arrival — the slash's slices are the glyph offsets.
B3 C11 type-on, 40ms stagger — the "46" is the specimen, not a second logo.
B4 S2 shared element — the slash is already the nav's bullet.

### Seam
The slash's final rect equals the nav slash's measured rect. The last frame of B4 and the first
settled frame of the hero are the same composition.

### Chosen because
The through-line states the claim directly: one stroke can become every letter. Every beat is a
clause of that sentence, and no beat survives if removed.

### Rejected
**C15 projection / flood** — no light source in the identity; the cone would be an invented asset.
**C17 establish → rebuild** — adds a phase without new information; the slash already starts blank.
```
