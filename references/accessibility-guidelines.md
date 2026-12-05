# Accessibility Guidelines

The intro is the most fragile moment for accessibility: it is the one part of the site that exists
purely for sighted, motion-tolerant users, and it stands between everyone else and the content.

Two rules cover most of it:

1. **The page is fully usable without the intro.** It is decoration over a working page, never a
   gate.
2. **Reduced motion keeps the idea; it removes the travel.** Not the animation, the travel.

---

## 1. Reduced motion

### Detect it, and response to changes at runtime

```js
const mq = matchMedia('(prefers-reduced-motion: reduce)');

function applyMotionPreference() {
  document.documentElement.dataset.motion = mq.matches ? 'reduced' : 'full';
}
applyMotionPreference();
mq.addEventListener('change', applyMotionPreference);
```

A user can toggle the OS setting while the page is open (and some do, precisely to escape an
animation). Handle the event; do not sample once at load.

### Also handle the CSS-only path

If the intro is pure CSS, a media query must exist:

```css
@media (prefers-reduced-motion: reduce) {
  .intro * { animation-duration: 1ms !important; animation-iteration-count: 1 !important; }
}
```

But `animation-duration: 1ms` is a hard cut, and a hard cut is its own defect. Prefer a designed
variant.

### Designing the variant

The variant must satisfy three things:

- **Same endpoint.** It lands on exactly the same final composition as the full animation.
- **No travel.** No translate, scale, rotate, parallax, or large-area zoom.
- **Immediate final state.** Present the final visual state immediately. For a sequence, this is
  the payoff beat in its final state (the one that states the through-line), with a ≤200ms opacity
  fade; total ≤400ms. For a single identity-bearing beat, 150–250ms to final state. Do not show a
  blank frame.

The reduced variant is **not the first beat** (unless the sequence is a single beat). It is the
beat that states the through-line — the arrival of the mark, the inversion, the finished wordmark.
The visitor gets the claim without the journey.

Acceptable reduced variants for the catalog's mechanisms:

| Mechanism | Reduced variant |
|---|---|
| C10 tracking collapse | type is already in place; 180ms opacity 0 → 1 |
| C11 character type-on | whole line fades as one, 160ms; no stagger |
| C05 dot → ring → field | ring is present at final size; 200ms opacity |
| C02 primitive assembly | mark is present; 180ms opacity |
| C08 outline trace | mark is solid; 180ms opacity |
| C16 inversion | colours are final; no flip |
| C15 flood | overlay is absent entirely; hero-internal type fade |

If a mechanism has no entry here, it has no reduced variant, and it fails the disqualifier in
`animation-selection.md`.

### What not to do

- `display: none` on the overlay without landing on the same endpoint — that is a cut, and it may
  flash.
- Killing all transitions site-wide for reduced-motion users. They asked for less motion, not for a
  dead interface.
- A "reduce motion" toggle inside the intro itself. The OS setting already exists.

## 2. Screen readers and the accessibility tree

- The intro's visuals are `aria-hidden="true"`.
- If text is split into glyph spans, the real text lives in a visually-hidden node (see
  `animation-techniques.md` §3) — the glyphs are decoration.
- **Do not** use `aria-live` to announce the intro. Nothing about it is content.
- Content underneath remains in the accessibility tree. A screen-reader user should be able to
  read the hero immediately, without waiting.
- Do not put the overlay in an `aria-modal` dialog unless it truly is one. An intro is not a modal.

## 3. Focus and keyboard

- **Do not trap focus.** The overlay is `pointer-events: none` for anything that is not the skip
  control, or is dismissed on first interaction.
- Do not move focus into the intro on load. Focus starts where the browser puts it.
- After the intro, the first `Tab` must land in the page, not on a dead element.
- Provide an escape:
  - `Esc` ends the intro immediately and lands on the endpoint
  - any `wheel`, `touchstart` or `click` also ends it
- The skip link (`Skip to content`) must remain visible on focus during the intro, and activating
  it must end the intro and move focus to `main`.

## 4. Timing and control (WCAG 2.2.1)

The visitor must be able to interrupt or bypass anything that lasts more than 5 seconds. Even under
5 seconds, provide interruption — the cost of doing so is a single event listener.

The intro must never:

- block scrolling
- prevent the page from being read
- auto-advance through content
- require the visitor to watch it to reach the CTA

## 5. Flashing and vestibular safety

- **No more than three flashes in any one-second period** (WCAG 2.3.1). This includes fast opacity
  flickers, rapid colour inversions, and strobe-like stagger patterns.
- Avoid large-area full-screen zoom or parallax, which trigger vestibular symptoms more reliably
  than small motion.
- Large-area colour inversion (C16) is safe when it happens **once**. Repeatedly flipping is not.
- Under `prefers-reduced-motion`, all of the above are removed.

## 6. Contrast during the animation

Text that is mid-fade has reduced contrast. That is acceptable for a transient state, **except**
where the text is the page's only affordance.

- The CTA must reach its final contrast by the time the intro ends, and must be exposed to assistive
  technology from the start.
- Do not animate from a colour that fails contrast on the hero background if that state persists
  more than ~300ms.

## 7. Colour and forced-colors

```css
@media (forced-colors: active) {
  .intro-flood, .intro-overlay { background: Canvas; }
}
```

In forced-colors mode the intro's brand colours are discarded. Make sure the composition still
resolves and the endpoint still matches — the geometry is what makes the seam, not the palette.

## 8. Testing checklist

- [ ] `/reduced-motion` variant lands on the identical final frame
- [ ] Runtime toggle of the OS setting does not leave a half-finished animation
- [ ] Screen reader reads the hero immediately; intro is not announced
- [ ] `Tab` during the intro reaches the skip link; activating it ends the intro
- [ ] `Esc`, wheel, tap, click each land on the endpoint with no fade-out
- [ ] No more than three flashes in any second
- [ ] Forced-colors mode: composition still resolves
- [ ] Zoom to 400%: overlay does not clip the hero or trap content
- [ ] JS disabled: the page is fully available, no overlay
- [ ] Keyboard-only run-through of the whole page after the intro

## 9. Anti-patterns seen in the wild

- An intro that cannot be skipped and lasts 6 seconds.
- `prefers-reduced-motion` handled only in CSS, while the JS timeline still runs and the overlay
  still waits for its own end event — so reduced-motion users wait the full duration on a blank
  screen.
- The overlay removed on `animationend` of an element whose animation was cancelled by the motion
  preference — the overlay never goes away.
- Focus set to `body` with `tabindex="-1"` at the end, resetting the visitor's keyboard position.
- Intro announced via `aria-live`, interrupting the page title.
