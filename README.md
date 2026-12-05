<div align="center">

# IntroCraft

**A website intro that could only belong to this website.**

A skill for AI coding agents that designs and builds a **3–6 second, multi-beat entrance** from the
site's own visual identity — never a stock template — and verifies the handoff into the hero.

</div>

![The portfolio intro: a navy preloader types "Husain Bardanwala", then a curtain lifts into the cream hero](assets/demo/desktop.gif)

*Demo: a 4.8 s cut of the intro on **Husain Bardanwala's portfolio** — a navy preloader types the
name, a horizontal curtain lifts into the cream hero. Two beats, built from the site's own type and
colour, no added assets.*

<img src="assets/demo/mobile.gif" width="280" alt="The same intro at 390 by 844: the label stacks, the name wraps to two lines, and the curtain lifts into the hero" />

*At 390×844 the label stacks and the name wraps to two lines; the curtain still lifts into the
hero.*

---

## The idea

Most intro advice starts with the animation. This starts with the site.

An intro is not a video played before a website. It is the site's identity, argued in motion — long
enough for two to four beats, short enough that the page still belongs to the visitor.

The skill's one rule: **constrain the vocabulary, not the grammar.** The intro may use only
material the site already owns — its real typefaces, tokens, mark, product imagery, layout
geometry, easing. The composition, timing and choreography are new.

If the result would work on a different site with different colours, it failed.

## What it builds

A sequence, not a transition. The unit is the **beat** — one change a viewer could describe in a
single clause after seeing it once.

| Requirement | Value |
|---|---|
| Duration | **3–6 s total** |
| Beats | **2–4**, each with a stated intent |
| Hold | **≥25%** of runtime and at least 0.8 s |
| Structure | each beat's end state is the next beat's start state |
| Endpoint | the hero's measured state, in numbers |
| Material | the site's existing type, tokens, mark, geometry |
| Added dependencies or assets | **zero** |

A single move stretched to four seconds is still a reveal. A slideshow of unrelated effects is
still a slideshow. Both are refused.

## What it does

IntroCraft runs a fixed sequence. Each step's output is the next step's input; the animation is
the last thing decided, not the first.

| Step | Output |
|---|---|
| **0 · Inspect** | stack, motion libraries, design tokens, assets, any existing entrance |
| **1 · Identity claim** | one sentence plus 3–5 artifacts that prove it |
| **2 · Material inventory** | what can actually move, ranked — not a choice yet |
| **3 · Arrival test** | can this page afford 3–6 s, or should the skill refuse? |
| **4 · Landing state** | the hero's real geometry measured from the DOM, in numbers |
| **5 · Host + seam** | overlay / hero-internal / canvas, and the beat that lands the handoff |
| **6 · Through-line** | one sentence the whole sequence argues, with no "and then" |
| **7 · Beat sheet** | 2–4 beats: intent, carrier, from → to, causal link, mechanism |
| **8 · Build** | code in the existing project, existing dependencies only |
| **9 · Reduced motion** | the payoff beat in its final state, same endpoint |
| **10 · Verify** | frames at fixed viewports, CLS, bytes, interruption, screen readers |

The output contract is
[`assets/templates/animation-analysis-template.md`](assets/templates/animation-analysis-template.md).
It is filled before any code is written. If a field cannot be filled, that step is not finished.

## The rules it enforces

- **One through-line, 2–4 causal beats, one hold.** Every beat advances the sentence. A reset
  between beats is a slideshow.
- **No filler beats.** Five tests: removal, one-clause intent, new information, not replaceable by
  a pause, not portable to a competitor.
- **The endpoint is measured, not imagined.** The last beat's final frame is the hero's real state,
  read from the DOM — never "close enough".
- **No new dependencies, no new assets.** If the intro needs a file or a library the site does not
  already have, the idea is wrong.
- **Never block content.** The hero renders underneath from the first paint. The intro covers it;
  it does not gate it.
- **Once per session.** Never on a hash anchor, back/forward navigation, hidden tab, or internal
  route change.
- **Interruptible at any moment** — scroll, click, key or tap — and the interrupt lands on the
  endpoint, not on a fade.
- **Reduced motion keeps the claim.** The payoff beat in its final state, travel removed.
- **Mobile is a different cut.** Drop a middle beat; never compress every beat proportionally.
- **3–6 s only.** Below three seconds or fewer than two beats is a reveal, and this skill refuses
  to call it one.

## When it refuses

This is not a loader skill. It will decline:

- transactional pages, search landings, paid traffic, product listings, docs, and app screens;
- any page whose argument is speed or immediacy;
- any site with no distinctive material to sustain two beats without inventing assets.

A 1.4 s type-on is a different job. Building it under this name produces exactly the result this
skill exists to avoid: a tasteful blink that reads as a loader.

## Install

```bash
# Claude Code
git clone https://github.com/HusainMain/IntroCraft.git ~/.claude/skills/introcraft

# OpenCode
git clone https://github.com/HusainMain/IntroCraft.git ~/.config/opencode/skills/introcraft
```

Or clone it anywhere and copy `SKILL.md`, `references/`, `scripts/`, `examples/` and
`assets/templates/` into your agent's skills directory:

| Agent | Path |
|---|---|
| Claude Code | `~/.claude/skills/introcraft/` or `.claude/skills/introcraft/` in a project |
| OpenCode | `~/.config/opencode/skills/introcraft/` or `.opencode/skills/introcraft/` in a project |
| Anything else | point the agent at `SKILL.md` — it is plain Markdown |

There is no build step. The three scripts are plain Node 16+ with no dependencies.

## Use

Ask in plain language:

> Design a four-second intro for this launch page.

> Build an opening sequence at the level of this reference: [clip].

> The homepage deserves a proper entrance — three beats, ending in the hero.

> Add an intro, but no layout shift, and respect reduced motion.

A good run does not start animating immediately. It inspects first, states the identity claim,
measures the hero, writes the through-line and beat sheet, names the beats and mechanisms it
rejected, and only then writes code. It finishes with frames from at least two viewport sizes, the
beat timings, and a reported byte and layout-shift cost.

## What's inside

```
SKILL.md                                  the workflow and the hard rules
references/
  website-identity.md                     12 dimensions, evidence vs inference, the claim
  distinctive-elements.md                 discovery, scoring, elimination
  beat-sequencing.md                      the core method: through-line, beats, links, filler tests
  animation-catalog.md                    carriers, families, evidence, cost
  animation-selection.md                  identity → mechanism matching, per beat
  intro-to-hero-transitions.md            landing state, host patterns, seams, failures
  animation-techniques.md                 implementation, timeline, fonts, media, SSR
  performance-guidelines.md               budgets, measurement, verification
  accessibility-guidelines.md             reduced motion, focus, screen readers, flashing
scripts/
  inspect-project.js                      stack, motion libs, tokens, existing motion
  inspect-assets.js                       image/font weight, oversized assets
  performance-check.js                    build-output budget report, optional Lighthouse merge
examples/
  creative-portfolio.md                   worked analysis — three beats, one dot
  luxury-brand.md                         worked analysis — three beats, one measurement grid
  saas-refusal.md                         worked refusal — the page that gets no intro
assets/
  templates/animation-analysis-template.md   the output contract
  demo/                                   the GIFs in this README
```

The examples are illustrative: invented sites, realistic reasoning. Use them for the shape of the
argument, not the numbers.

## The standard

Every build is checked against the same contract, not just rendered:

- 3–6 s total, 2–4 beats, hold ≥25% of runtime
- the final frame matches the measured landing state
- **CLS 0** during the intro and the seam
- zero new dependencies, zero new assets
- interruptible by Esc, wheel, scroll, pointer, touch and key
- reduced motion lands on the identical endpoint
- the first frame carries identity within 200 ms
- the mobile cut is verified separately at 390×844
- three people who have not seen the site can restate the through-line

The demo above is the target level for this tier: a portfolio entrance built from the site's own
type and colour.

## Design notes

- **No new material.** The intro is assembled from the site's existing tokens, type, curves and
  marks. HTML, CSS and SVG in the demo.
- **The hero is the set, not the prize.** It is painted underneath from the first commit; the
  intro is a cover that lifts, so nothing waits on a loader.
- **The seam is designed before the motion.** The last beat's final frame is chosen first; the
  sequence is built backwards from it.
- **Beats, not eases.** Duration alone does not make an intro feel expensive. Two to four events
  with their own craft and a pause between them do.
- **State the loser.** Every beat names the mechanism it beat and the beat that was cut. A choice
  with no stated loser is indistinguishable from a template pick.
