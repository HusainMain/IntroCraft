<div align="center">

# IntroCraft

**A website intro that could only belong to this website.**

A skill for AI coding agents that designs and builds a one-time entrance from the site's own
visual identity — never a stock template — and verifies the handoff into the hero.

</div>

![The portfolio intro: a navy preloader types "Husain Bardanwala", then a curtain lifts into the cream hero](assets/demo/desktop.gif)

*Demo: the intro on **Husain Bardanwala's portfolio** — a navy preloader types the name, then a
horizontal curtain lifts into the cream hero. The site's own type, colour and photograph do the
work; no generic loader.*

---

## The idea

Most intro advice starts with the animation. This starts with the site.

An intro is not a video played before a website. It is the first second of the website,
compressed. The job is to find what makes this site recognisable and spend the opening on that
and nothing else.

The skill's one rule: **constrain the vocabulary, not the grammar.** The intro may use only
material the site already owns — its real typefaces, tokens, mark, product imagery, layout
geometry, easing. The composition, timing and choreography are new.

If the result would work on a different site with different colours, it failed.

## What it does

IntroCraft runs a fixed sequence. Each step's output is the next step's input; the animation is
the last thing decided, not the first.

| Step | Output |
|---|---|
| **0 · Inspect** | stack, motion libraries, design tokens, assets, any existing entrance |
| **1 · Identity claim** | one sentence plus 3–5 artifacts that prove it |
| **2 · Material inventory** | what can actually move, ranked — not a choice yet |
| **3 · Landing state** | the hero's real geometry measured from the DOM, in numbers |
| **4 · Budget** | duration cap, byte cap, property classes, device floor |
| **5 · Host + seam** | overlay / hero-internal / splash route / canvas, and one named carrier |
| **6 · Mechanism** | the reveal, plus the alternatives it beat and why |
| **7 · Build** | code in the existing project, existing dependencies only |
| **8 · Reduced motion** | the same idea with travel removed, identical endpoint |
| **9 · Verify** | frames at fixed viewports, CLS, bytes, interruption, screen readers |

The output contract is
[`assets/templates/animation-analysis-template.md`](assets/templates/animation-analysis-template.md).
It is filled before any code is written. If a field cannot be filled, that step is not finished.

## The rules it enforces

- **The endpoint is measured, not imagined.** The intro's last frame is the hero's real state,
  read from the DOM — never "close enough".
- **One idea, one carrier, one hold.** One element performs the reveal, then stillness. Two
  carriers read as a cut.
- **No new dependencies, no new assets.** If the intro needs a file or a library the site does
  not already have, the idea is wrong.
- **Never block content.** The hero renders underneath from the first paint. The intro covers
  it; it does not gate it.
- **Once per session.** Never on a hash anchor, back/forward navigation, hidden tab, or
  internal route change.
- **Interruptible at any moment** — scroll, click, key or tap — without a glitch.
- **Reduced motion keeps the idea.** Same endpoint, travel removed. A hard cut from blank to
  content is its own defect.
- **Default 1.6 s, cap 2.5 s.** Portfolio and creative sites may run to 4 s.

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

> Design an intro for this site.

> The homepage feels flat on first load — give it an entrance that fits the brand.

> Add an intro, but no layout shift, and respect reduced motion.

A good run does not start animating immediately. It inspects first, states the identity claim,
measures the hero, names the mechanism it rejected, and only then writes code. It finishes with
frames from at least two viewport sizes and a reported byte and layout-shift cost.

## What's inside

```
SKILL.md                                  the workflow and the hard rules
references/
  website-identity.md                     12 dimensions, evidence vs inference, the claim
  distinctive-elements.md                 discovery, scoring, elimination
  animation-catalog.md                    carriers, families, evidence, cost
  animation-selection.md                  identity → mechanism matching rules
  intro-to-hero-transitions.md            landing state, host patterns, seams, failures
  animation-techniques.md                 implementation, timeline, fonts, media, SSR
  performance-guidelines.md               budgets, measurement, verification
  accessibility-guidelines.md             reduced motion, focus, screen readers, flashing
scripts/
  inspect-project.js                      stack, motion libs, tokens, existing motion
  inspect-assets.js                       image/font weight, oversized assets
  performance-check.js                    build-output budget report, optional Lighthouse merge
examples/
  creative-portfolio.md                   worked analysis — motion designer's portfolio
  luxury-brand.md                         worked analysis — watchmaker's launch page
  saas-website.md                         worked analysis — event analytics product
assets/
  templates/animation-analysis-template.md   the output contract
  demo/                                   the GIFs in this README
```

The examples are illustrative: invented sites, realistic reasoning. Use them for the shape of
the argument, not the numbers.

## Case study

The skill was developed against a real product build, **IdeaBridge**, and verified end to end:

- the pulse lands on the live orb's measured centre at **1366×768** and **390×844**
- **CLS 0** on every path — intro, skip, reduced motion, both viewports
- **+1.9 KB gzip** total for JS and CSS, zero new dependencies, zero new assets
- no measurable frame cost under **4× CPU throttling** versus the same page without the intro
- reduced motion mounts nothing and lands on the identical endpoint
- Esc, wheel, scroll, pointer, touch and key interrupt it immediately
- the overlay is `aria-hidden`; the hero is exposed to screen readers from first paint

<img src="assets/demo/mobile.gif" width="280" alt="The same intro at 390 by 844: the label stacks, the name wraps to two lines, and the curtain lifts into the hero" />

*At 390×844 the label stacks and the name wraps to two lines; the curtain still lifts into the
hero.*

## Design notes

- **No new material.** The intro is assembled from the site's existing tokens, type, curves and
  marks. HTML, CSS and SVG only in the reference build.
- **The hero is the set, not the prize.** It is painted underneath from the first commit; the
  intro is a cover that lifts, so nothing waits on a loader.
- **The seam is designed before the motion.** The last frame is chosen first; the animation is
  built backwards from it.
- **State the loser.** Every mechanism choice names the alternatives it beat. A choice with no
  stated loser is indistinguishable from a template pick.
