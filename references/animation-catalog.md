# Animation Catalog

Mechanisms, organised by **what carries the reveal**, not by genre. Genre labels — "cinematic",
"glitch", "elegant" — are excluded deliberately: they force site→genre pattern-matching, which is
precisely the mechanism by which every site gets the same intro in different colours.

Derived from a corpus of 12 logo/brand animations. Evidence is cited by reel id; the corpus
lives outside this skill, in the research workspace. **Confidence** is one of:

- `observed` — mechanism read directly from a reference
- `partial` — the reference shows part of it
- `provenance` — the reference was culled during review; the mechanism is retained on design
  merit with no surviving footage
- `reasoned` — no reference; derived from the site's constraints

Costs assume DOM/CSS/SVG. "Cheap" means transform and opacity on fewer than ten elements.

**Durations in this file are per beat, not per intro.** This skill builds a sequence typically
3–6s with 2–4 beats (but duration and beat count serve the concept); a 0.6s mechanism is one
clause of the entrance, not the whole thing. See `beat-sequencing.md` for how beats combine.

---

## Reading an entry

**Carrier** is what performs the reveal. **Material** is what it acts on. **Shape** is the
temporal profile. **Seam** is how well it can end inside the hero.

---

## A. Assembly

### C01 · Radial segment assembly
**Carrier:** segments rotating out of a centre point and spreading into a ring.
**Material:** the mark's own primitives. **Shape:** single beat, radiating outward, 0.6–1.0s.
**Evidence:** PINCH `DWUc8VBjP6S`.
**Cost:** transform + rotation on 3–8 elements. Cheap.
**Suits:** marks with rotational symmetry; burst or release energy.
**Fails at:** organic marks, or marks with fewer than three primitives.
**Seam:** low — the mark rarely appears in the hero at that size, so it needs a travel leg.
`observed`

### C02 · Primitive assembly
**Carrier:** two to four shapes travelling and locking into a mark.
**Material:** the mark's component shapes. **Shape:** build, 0.5–1.2s, beat per shape.
**Evidence:** ATR `DKaZtQyyFkF_3`, VISIO `DKaZt_zSJWs_4`.
**Cost:** transform + opacity. Cheapest credible mechanism in the catalog.
**Suits:** any mark that decomposes cleanly. The safest first choice.
**Fails at:** monogram marks made of a single continuous stroke.
**Seam:** high if the header logo is the same mark at a smaller size — the assembled mark simply
travels and scales into the nav.
`observed`

### C03 · Staged wordmark accretion
**Carrier:** the wordmark building in letter groups rather than arriving whole.
**Material:** the logotype. **Shape:** 2–4 stages, each a beat, 0.8–1.6s total.
**Evidence:** PINCH — "PIN" → "PINCH" → the "TINA" tab.
**Cost:** per-glyph opacity + transform. Cheap.
**Suits:** long or compound wordmarks; anything with a secondary descriptor that should land last.
**Fails at:** short names — two stages is not accretion, it is a stagger.
**Seam:** high — the finished wordmark is usually the hero's wordmark.
`observed`

### C04 · Count multiply, then extrude
**Carrier:** one primitive duplicating, then the row elongating into bars.
**Material:** a dot or rule from the identity. **Shape:** two beats, 0.4s and 0.5s.
**Evidence:** Kourses `B_-wFNSH9K7_NA`.
**Cost:** transform on 2–6 elements. Cheap.
**Suits:** data, audio, equaliser, or measurement metaphors; minimal identities with a single
geometric primitive.
**Fails at:** warm or organic brands — the multiplication reads mechanical.
**Seam:** medium — bars can become a UI element (chart, progress, divider) in the hero.
`observed`

---

## B. Transform

### C05 · Dot to ring to field
**Carrier:** a single dot expanding into a ring, then the ring opening into a field.
**Material:** a circle from the identity. **Shape:** three stages, accelerating, 0.6–1.4s.
**Evidence:** VISIO `DKaZt_zSJWs_4`.
**Cost:** scale + stroke-width + opacity. Cheap; scales perfectly to any screen size.
**Suits:** software, optics, lenses, anything circular; the most "website-shaped" mechanism in the
catalog, because a circle is the one form a browser renders flawlessly at every size.
**Fails at:** angular or editorial identities.
**Seam:** high — the ring can expand past the viewport to become the hero's background.
`observed`

### C06 · Glyph-to-glyph morph
**Carrier:** one character transforming into another.
**Material:** the letterforms. **Shape:** single beat with a hold, 0.4–0.7s.
**Evidence:** Chhyang `DdpEVmYCYpD` — an exclamation mark collapsing into an "I".
**Cost:** SVG path morph, or a masked crossfade if paths are incompatible. Medium.
**Suits:** names that contain a punctuation mark or a repeated letter; playful or declarative
identities.
**Fails at:** arbitrary pairs of letters — morphing unrelated glyphs produces mush.
**Seam:** high — it lands on the hero headline's first letter.
`observed`

### C07 · Lockup snap into a circular seal
**Carrier:** a linear lockup snapping into a circular arrangement.
**Material:** the wordmark plus a line of descriptor text. **Shape:** one snap, 0.3–0.5s, then
rotation as a hold.
**Evidence:** IDEA NO PÉ `DKaZuy3SMAi_6`.
**Cost:** transform along a path, or SVG textPath. Medium.
**Suits:** stamps, seals, badges, heritage identities, anything with a descriptor line.
**Fails at:** brands that need to read as modern or digital — the seal reads as a rubber stamp.
**Seam:** low — a circular seal is not a hero element. Best used for a brand whose hero is
already badge-like.
`observed`

---

## C. Draw

### C08 · Outline trace
**Carrier:** a stroke drawing the mark's contour.
**Material:** the mark's outline. **Shape:** continuous, 0.6–1.2s, can run with type.
**Evidence:** cooker `CfVwicYt-I5_NA`.
**Cost:** `stroke-dasharray` / `stroke-dashoffset`, or SVG path length. Cheap. Requires the mark
as vector paths.
**Suits:** line-based identities, illustration-led brands, anything with a hand-made or
technical-drawing quality.
**Fails at:** solid or filled marks with no usable single contour.
**Seam:** medium — the traced outline can fill to become the solid hero mark.
`observed`

### C09 · Smear emitting a form
**Carrier:** a soft stroke that stretches and out of which the mark resolves.
**Material:** a brush or gradient stroke from the identity. **Shape:** 0.6–0.9s of smear, then
the form.
**Evidence:** Melalogic `Ci0Ai0fLOQ6_NA`.
**Cost:** mask + transform on a gradient element. Medium; gradient animation costs paint.
**Suits:** warm, editorial, food, fashion, anything with a tactile or painted quality.
**Fails at:** technical or brutalist identities — the smear reads as organic by nature.
**Seam:** low — the smear usually disappears; only the form it leaves survives.
`observed`

---

## D. Type

### C10 · Tracking collapse
**Carrier:** letters starting wide, loose or scattered, settling into final kerning.
**Material:** the hero's own headline, or the wordmark. **Shape:** one continuous move,
0.5–1.0s, ease-out.
**Evidence:** ATR `DKaZtQyyFkF_3`, VISIO `DKaZt_zSJWs_4`, IDEA NO PÉ `DKaZuy3SMAi_6`.
**Cost:** per-glyph `translateX` — but **letter-spacing itself must not be animated**; it forces
layout every frame. Animate individual glyph transforms, or use a variable font's tracking axis.
**Suits:** almost everything. The most transferable carrier in the catalog, because the intro's
type and the hero's type are the same text — no asset swap, no second font load.
**Fails at:** nothing structural, but it is now common enough that it reads as a default unless
the site's type is genuinely distinctive. See `animation-selection.md` § generic moves.
**Seam:** highest in the catalog. The type is already in place; nothing travels.
`observed`

### C11 · Character type-on
**Carrier:** characters appearing in sequence.
**Material:** the wordmark or headline. **Shape:** linear stagger, 20–60ms apart.
**Evidence:** Melalogic, cooker.
**Cost:** opacity per glyph. Cheapest.
**Suits:** long names, lowercase wordmarks, any identity that wants to feel typed or personal.
**Fails at:** short names — the stagger finishes before it reads as a rhythm.
**Seam:** high.
`observed`

### C12 · Path-following arrival
**Carrier:** characters travelling along a curve and settling into line.
**Material:** the wordmark. **Shape:** one arc, 0.5–0.8s, heavy overshoot damping.
**Evidence:** Chhyang.
**Cost:** transform along a path per glyph. Medium; watch out for per-glyph layout separate from
the real text node.
**Suits:** expressive, personal, movement-led brands.
**Fails at:** corporate identities — the arc reads as informal.
**Seam:** medium — the settled wordmark must sit exactly where the hero's does.
`observed`

### C13 · Per-character tint resolve
**Carrier:** glyphs staggering from a pale tint to full colour, with no movement at all.
**Material:** the headline. **Shape:** linear stagger, 20–40ms apart, 0.4–0.8s total.
**Evidence:** Claude `DfZ_eVuMdVx` — **culled during corpus review; no surviving footage.**
**Cost:** colour per glyph. Cheap, with one caveat: animating `color` paints on every frame.
Prefer an overlaid duplicated layer with opacity, or accept a small paint cost.
**Suits:** quiet identities, text-led heroes, sites where movement would be too loud.
**Fails at:** colourful or high-energy brands — the restraint reads as absent animation.
**Seam:** highest — nothing moves, so nothing can jump.
`provenance`

### C14 · Directional blur on fast type
**Carrier:** motion blur applied to type that is arriving fast.
**Material:** the headline. **Shape:** a modifier, not a mechanism — 150–300ms.
**Evidence:** VISIO, IDEA NO PÉ, cooker.
**Cost:** CSS `filter: blur()` is expensive at large sizes. Use a pre-blurred duplicate
crossfading, or SVG feGaussianBlur only during the move, then remove the filter.
**Suits:** anything that needs to read as fast and expensive rather than simply fast.
**Fails at:** low-end devices, where a blur on 100px type will drop frames.
**Seam:** n/a — it is a texture on another mechanism.
`observed`

---

## E. Scene and reveal

### C15 · Object projects content, then floods
**Carrier:** a persistent object emitting a cone of light; text is carried inside the cone; the
cone then floods the frame into the next composition.
**Material:** an identity object plus the hero type. **Shape:** multi-beat, 3–5s, ends on a hold.
**Evidence:** prodip `DdhJZB3qcV7` — the corpus's clearest example of the 3–6s, multi-beat tier this
skill targets.
**Cost:** high — requires a mask or canvas for the cone, plus careful type placement. The flood
itself is cheap (a scaling gradient or a clip-path).
**Suits:** brands with a physical or product object; explainers; anything with a "reveal"
metaphor already in the language.
**Fails at:** minimal identities with no object, and any site with a sub-2s budget.
**Seam:** highest of any mechanism here — the flood *is* the transition. The hero is revealed by
the light that was already carrying the message.
`observed`

### C16 · Background inversion
**Carrier:** a full-field colour change as the type resolves.
**Material:** the identity's two dominant colours. **Shape:** one event, 200–400ms, timed to the
type's landing.
**Evidence:** Chhyang — red field inverts to white.
**Cost:** one background-colour change. Cheapest large-area reveal available.
**Suits:** high-contrast brands with a signature pair; anything where colour *is* the identity.
**Fails at:** low-contrast palettes, where the flip is a flicker rather than an event.
**Seam:** very high — the inverted field can simply be the hero's background.
`observed`

### C17 · Establish, blank, rebuild
**Carrier:** the finished lockup shown first, wiped away, then rebuilt.
**Material:** the whole lockup. **Shape:** three phases — hold, wipe, build — 1.5–4s.
**Evidence:** cooker.
**Cost:** cheap (one extra state), but it doubles the animation's length.
**Suits:** brands that want to feel confident; anything where the end state is the point.
**Fails at:** tight budgets — the establish phase alone costs 0.5s of nothing new.
**Seam:** structural rather than visual — an intro that ends where it started has no seam to
hide, only a return to punctuate. Pair with another carrier for the actual hero handoff.
`observed`

---

## F. Object as carrier

### C20 · A carrier that survives into the mark
**Carrier:** a dot, cursor or stroke that travels, performs the reveal, and then occupies a
permanent position inside the final composition.
**Material:** a primitive from the identity. **Shape:** travel, then settle, 0.8–1.6s.
**Evidence:** bonminds `De_oWYFPqu5` — a red dot types the wordmark, then becomes the tittle of
the "i".
**Cost:** one transformed element. Cheap.
**Suits:** lowercase wordmarks with a tittle or a dot; cursor metaphors; UI-native brands.
**Fails at:** all-caps wordmarks, or marks with no natural resting position.
**Seam:** highest of the "object" family — the carrier is already inside the hero's wordmark, so
the transition is a scale and a position change, not a handoff.
`observed`

---

## G. Timing devices (modifiers, not mechanisms)

### T01 · The hold
Every surviving reference resolves early and then holds. Measured across the corpus, motion
finishes at roughly 40–60% of runtime on the clean exports (the screen-recorded references could
not be measured — a live UI in frame defeats the metric).

The hold is the single most transferable lesson in the corpus. It is also the cheapest: stillness
costs nothing and reads as confidence. **Aim for at least 25% of the intro's total runtime in a
settled state.**

### T02 · Overshoot and settle
A slight overshoot on arrival (3–6% of travel, 80–120ms to damp) makes motion feel physical
rather than keyframed. Overdo it and the brand reads as playful regardless of intent.

### T03 · Beat structure
Sequences tend to arrive in beats — a phase of motion, a short pause, the next phase. The pause
is what makes a multi-element build legible; without it, the elements read as one blur.

---

## What this corpus does not cover

Design these from the constraints, and mark them `reasoned` in the analysis:

- **Mask, wipe and clip-path reveals.** No reference. Cheap and highly seam-friendly — a clip
  region expanding from the hero's own element is often the best available handoff.
- **3D, depth and camera moves.** No reference. Expensive, and the seam almost always suffers
  because a DOM hero cannot continue a 3D camera move.
- **Video-based intros.** Deliberately excluded — see SKILL.md, "Refuse these".
- **Scroll-driven intros.** No reference. These are not intros; they are page choreography.

## Corpus-level observations

- **Mark, then wordmark, then hold** is the dominant structure — roughly 11 of 13 references.
  Treat it as a default shape, not a law.
- **Monochrome field plus one accent** appears in nearly every reference. Colour does one job.
- **Durations cluster at 5–10s** for standalone stings. The website version keeps the beat
  structure and trims the reel hold: typically 3–6s total with ≥25% hold, per
  `performance-guidelines.md`. A 9s hold is a reel convention, not a website one.
