# Animation Selection

The bridge between the inventory and the mechanism. This is the decision that determines whether
the intro belongs to the site or could belong to any site.

Inputs: identity claim, scored material inventory, measured landing state, budget envelope, host
pattern. If any of the five is missing, selection is guesswork.

## Procedure

### 1. Start from the seam, not from the animation

Sort the inventory by **seam value** and begin with the highest scorer. The seam is the hard
constraint: an element with identity weight 5 and seam value 1 will produce an intro that has to
be cut away rather than handed over. That cut is the thing viewers notice.

If nothing in the inventory scores above 2 on seam, the honest host pattern is **hero-internal**:
animate the hero's own elements in place. Do not build an overlay that has to disappear.

### 2. Filter by budget before generating ideas

Remove mechanisms whose cost exceeds the envelope. A 3s canvas projection is not a candidate on a
1.2s budget with no existing canvas pipeline. Do this before ideation so the ideas are native to
the constraint.

### 3. Generate three candidates from three different families

One from assembly or transform, one from type or draw, one from scene or object. Three candidates
from the same family is one candidate.

### 4. Score each candidate

Four axes, 1–5. Do not average — the weakest axis usually decides.

**Claim fidelity** — does performing this mechanism *state the identity claim*?
A 5 means the mechanism is an argument for the claim. A 2 means it is decoration that happens to
use the right colours.

**Seam integrity** — does it end in the measured landing state without a visible cut?

**Cost realism** — measured against the envelope, not against what looks impressive.

**Distinctiveness** — could this run on the site's nearest competitor without alteration?

### 5. Choose, then state the losers

Write the choice as: mechanism, carrier, material, shape with timings, seam, and **the two
candidates rejected plus the reason each lost**. A choice without a stated loser is a template
pick with extra steps.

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

Set from the budget envelope, which was set from arrival context. Defaults:

| Context | Motion | Total incl. hold |
|---|---|---|
| Transactional, search, paid traffic | 0 | 0 |
| Product / SaaS marketing | 0.9–1.4s | 1.4–2.0s |
| Portfolio, agency, creative | 1.2–2.0s | 2.0–3.5s |
| Brand-led campaign page | 1.5–2.5s | 2.5–4.0s |

Always interruptible, always once per session, never on a deep link.

---

## Output

```md
### Mechanism
C05 · dot → ring → field

### Carrier / material
A single dot expanding to a ring, then opening; acts on the brand's circle primitive.

### Shape
0.0–0.35s  dot scales 1 → 6, ease-out cubic
0.35–0.75s ring stroke thins 12px → 0, opacity to 0.9
0.75–1.10s ring scales past the viewport, becoming the hero field
1.10–1.60s hold; hero type resolves in place (C13, 40ms stagger)

### Seam
The ring is the hero's background element at its final scale. The last frame of the intro and the
first settled frame of the hero are the same composition.

### Chosen because
Claim: "software that clarifies complexity" — a single point resolving into an ordered field states
that directly, and the circle is the site's only recurring primitive (7 occurrences).

### Rejected
**C02 primitive assembly** — the mark is not in the hero at intro scale, so the seam would require a
cut. Seam 1.
**C10 tracking collapse** — the hero headline is three words of body-sized text; there is no
display typography to carry it. Claim fidelity 2.
```
