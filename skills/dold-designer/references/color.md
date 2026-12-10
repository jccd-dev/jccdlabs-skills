# Color

A palette is a set of **roles** on a tinted neutral ramp, not five swatches. Most pixels are neutral; color carries meaning. Work in OKLCH, whose lightness is perceptually even, so steps and contrast behave predictably across hues.

## Where seed colors come from

Seeds are measured, never guessed from how an image looks. By source:

- **Typed hex**: use as given.
- **Image or screenshot**: `node <skill-dir>/scripts/palette.mjs --from-image <file>` downsizes it and clusters its pixels, listing neutrals and colors apart so a small accent survives a large background. Each row has hex, OKLCH, and share within its group. Several clusters of one hue are one color's shades and anti-aliasing; take the most saturated as the seed.
- **Inspo**: `get_design_system` returns a site's measured palette; `find_by_color` finds sites built around a color, useful for seeing it in use.
- **Live URL**: open it in the browser and read computed styles (`getComputedStyle`) of the body, headings, links, primary buttons, and cards: background, color, and border colors. Ignore images and illustrations.

Then show the user the candidates as swatches with what each one appears to do in the source (background, text, accent, decoration) and ask which are seeds and which is the accent. The answer goes to Mode 2.

## Mode 1: suggest combinations

From the world, character, and purpose, offer three strategies, each with real hex seeds and a reason:

- **Tinted neutrals + one accent**: the default for Operate and Read surfaces. The accent marks the primary action, the selection, or the one figure that matters.
- **Neutrals + accent + support hue**: a second hue, analogous (about 30° from the accent) for calm or split-complementary for energy, kept to illustration, charts, and the signature moment.
- **Committed color**: a saturated brand surface for Persuade or Experience pages, with neutral text panels on top.

State proportions as ranges: about 70–90% neutral surfaces, 5–25% support, under 10% accent. Take the accent hue from the world or the real brand, never from habit; violet-to-blue gradients, glows, and acid green on black are the common generated defaults, so choose them only when the brief asks.

## Mode 2: adapt the user's palette

A supplied palette is inspiration, not final values. Run the script with the colors (most important first). It keeps each seed's hue and chroma character, rebuilds an 11-step scale (50–950) on fixed lightness targets, keeps the exact seed as one step when its lightness is close, and moves any role that fails contrast along the scale. Report to the user which seeds survived exactly, which role moved, and why. When the seeds clash (two saturated hues fighting for attention), keep the one closest to the world as accent and demote the other to support or a moment.

## The script

```sh
node <skill-dir>/scripts/palette.mjs <accent-hex> [support-hex ...] [--neutral-hue <deg>] [--neutral-chroma <c>] [--json]
```

Outputs scales (accent, support, neutral, danger, warning, success, info), light and dark role tokens as CSS, and a contrast table. Exit code 2 means a pair failed; fix it before showing the palette. `--neutral-hue` tints the neutrals toward the world instead of the accent (warm paper about 70–90, cool steel about 240–260). `--test` runs its self-check.

## Roles

canvas, surface, surface-raised, border, border-strong, text, text-secondary, text-muted, accent, accent-hover, on-accent, accent-text, focus, selection, overlay, and danger, warning, success, info with a `-subtle` background each. Add chart series when the product shows data: hues spaced around the wheel at matched lightness, each one meaning a series.

- The accent fill and accent text are separate: a bright fill usually fails as body text, so text uses a darker step (lighter on dark themes).
- Neutrals carry a small chroma (about 0.004–0.012) at the world or accent hue. In apps people stare at for hours, surfaces stay close to grey and the color lives in accents, charts, and moments.
- Semantic colors match the accent's intensity: a muted brand gets muted states.
- Dark mode is its own mapping: elevation is lighter surfaces, the accent shifts a step lighter, shadows give way to surface steps and hairlines.

## Gates

- WCAG 2.2 AA: 4.5:1 for body text, 3:1 for large text and for UI parts and graphics, on every surface the pair lands on.
- Color is never the only signal: state also shows by icon, label, weight, or position.
- Pure black text on pure white is replaced by the ramp's near-black on its off-white.
- Shades are defined steps, not opacity on top of another color (borders at low opacity of the text color are the one exception).
