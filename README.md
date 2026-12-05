<div align="center">

# IntroCraft

**A website intro that could only belong to this website.**

A skill for AI coding agents that designs and builds an intro sequence from the site's own visual
identity — never a stock template — and verifies the handoff into the hero. The skill evaluates
whether an introduction serves the page and will recommend no intro when one would not improve the
experience.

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
| Duration | **Preferred: 3–6 s total** (shorter/longer when justified by the concept) |
| Beats | **2–4 typical** (a single beat is acceptable when it achieves the result) |
| Hold | **≥25%** of runtime and at least 0.8 s |
| Structure | each beat's end state is the next beat's start state |
| Endpoint | the hero's measured state, in numbers |
| Material | primarily the site's existing type, tokens, mark, geometry; generated implementation elements (inline SVG, CSS shapes, masks, clip paths, DOM elements) allowed when they serve the choreography |
| Added dependencies | **zero** |
| Added external assets | **avoid** — use existing assets first; generated elements preferred over new files |

A single move stretched to four seconds is still a reveal. A slideshow of unrelated effects is
still a slideshow. Both are refused. A single well-designed beat is acceptable when it achieves
the intended result.

## What it does

IntroCraft runs a fixed sequence. Each step's output is the next step's input; the animation is
the last thing decided, not the first.

| Step | Output |
|---|---|
| **0 · Inspect** | stack, motion libraries, design tokens, assets, any existing entrance |
| **1 · Identity claim** | one sentence plus 3–5 artifacts that prove it |
| **2 · Material inventory** | what can actually move, ranked — not a choice yet |
| **3 · Contextual evaluation** | full / subtle / hero-integrated / none, with reasoning |
| **4 · Landing state** | the hero's real geometry measured from the DOM, in numbers |
| **5 · Host + seam** | overlay / hero-internal / canvas, with trade-off rationale |
| **6 · Through-line** | one sentence the whole sequence argues, with no "and then" |
| **7 · Beat sheet** | beats with intent, carrier, from → to, causal link, mechanism (count serves concept) |
| **8 · Build** | code in the existing project, existing dependencies only |
| **9 · Reduced motion** | final visual state immediately, no travel, same endpoint |
| **10 · Verify** | frames at fixed viewports, CLS, bytes, interruption, screen readers |

The output contract is
[`assets/templates/animation-analysis-template.md`](assets/templates/animation-analysis-template.md).
It is filled before any code is written. If a field cannot be filled, that step is not finished.

## The rules it enforces

- **One through-line, beats that serve it, one hold.** Every beat advances the sentence. A single
  beat is acceptable when it achieves the result.
- **Beats must be causal.** Each beat's end state is the next beat's start state, a deliberate
  inversion, or a named blank. A reset between beats is a slideshow.
- **No filler beats.** Five tests: removal, one-clause intent, new information, not replaceable by
  a pause, not portable to a competitor.
- **The endpoint is measured, not imagined.** The last beat's final frame is the hero's real state,
  read from the DOM — never "close enough".
- **No new dependencies, no new external assets.** Generated implementation elements (inline SVG,
  CSS shapes, masks, clip paths, DOM elements) are allowed when they serve the choreography.
- **Never block content.** The hero renders underneath from the first paint. The intro covers it;
  it does not gate it.
- **Once per session.** Never on a hash anchor, back/forward navigation, hidden tab, or internal
  route change.
- **Interruptible at any moment** — scroll, click, key or tap — and the interrupt lands on the
  endpoint, not on a fade.
- **Reduced motion keeps the claim.** Final visual state immediately, travel removed, same endpoint.
- **Mobile is a different cut.** Drop a middle beat or adjust the sequence; never compress every
  beat proportionally.
- **Duration serves the concept.** Preferred 3–6 s. Shorter when the concept communicates
  effectively; longer with explicit justification.

## When it refuses — contextual evaluation

This is not a loader skill. It does not reject based on category alone. Instead, it evaluates:

**Page purpose** — marketing, product presentation, portfolio, dashboard, transactional,
documentation, utility interface.

**Visitor intent** — exploring a visual experience, needing immediate information, completing a
task, arriving from a campaign, repeat visit.

**Impact** — could an intro strengthen brand recognition? Improve product presentation? Would it
delay important content? Interrupt a user journey? Create more friction than value?

**Recommendation** — the agent selects one:
1. **Full introduction** — complete animation when the experience justifies it.
2. **Subtle introduction** — restrained and short.
3. **Hero-integrated animation** — within the hero, no blocking overlay.
4. **No introduction** — preserve immediate access when an intro would be counterproductive.

The agent must explain its reasoning. Do not force an introduction because the skill was invoked.
Do not reject a suitable marketing page because its website belongs to a traditionally
utility-focused category.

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

- duration serves the concept (preferred 3–6 s, hold ≥25% of runtime)
- the final frame matches the measured landing state
- **CLS 0** during the intro and the seam
- zero new dependencies, no new external assets
- interruptible by Esc, wheel, scroll, pointer, touch and key
- reduced motion: final visual state immediately, same endpoint
- the first frame carries identity within 200 ms
- the mobile cut is verified separately at 390×844
- three people who have not seen the site can restate the through-line

The demo above is the target level: a portfolio entrance built from the site's own type and
colour.

## Design notes

- **Existing assets first, generated elements when needed.** The intro is assembled from the
  site's existing tokens, type, curves and marks. Inline SVG, CSS shapes, masks, clip paths and
  DOM elements are implementation tools, not "new assets" — use them when they serve the
  choreography.
- **The hero is the set, not the prize.** It is painted underneath from the first commit; the
  intro is a cover that lifts, so nothing waits on a loader.
- **The seam is designed before the motion.** The last beat's final frame is chosen first; the
  sequence is built backwards from it.
- **Beats, not eases.** Duration alone does not make an intro feel expensive. Events with their
  own craft and pauses between them do.
- **State the loser.** Every beat names the mechanism it beat and the beat that was cut. A choice
  with no stated loser is indistinguishable from a template pick.
