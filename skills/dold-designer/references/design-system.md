# Design system

Derive every value from the approved direction and the prototype the user picked; the system records what was chosen, not new ideas.

## tokens.css

Start from the palette script's CSS, then add:

- **Type**: families with fallback stacks; a scale of five to seven sizes on one ratio (about 1.2 for dense apps, 1.25–1.333 for sites); line heights (about 1.5 body, 1.1–1.25 display); weights in use (usually two or three).
- **Spacing**: a 4px base with steps 4, 8, 12, 16, 24, 32, 48, 64, 96; density from the brief's dial picks which steps the layout leans on.
- **Radius**: one value per nesting level (control, card, container); an inner radius equals the outer minus the padding.
- **Elevation**: two or three neutral shadow levels for light; surface steps for dark.
- **Motion**: two or three durations (about 120–200ms for feedback, 200–400ms for larger moves) and one easing curve.
- **Layout**: container max width, grid columns and gutters per breakpoint.

Name color roles so they map one-to-one onto component-library variables later (`--color-canvas` → background, `--color-text` → foreground, `--color-accent` → primary). Note that mapping in DESIGN.md; applying it is build work.

## DESIGN.md

```markdown
# Design system: <product>

## 1. Theme and atmosphere
<thesis, character, world, density; why it fits these users>

## 2. Color
<each role: descriptive name, hex light / dark, job, contrast; the proportions; where the accent may appear>

## 3. Typography
<families and why, scale with uses, weights, line length, case rules>

## 4. Spacing and layout
<scale, grouping rules, container, grid, breakpoints>

## 5. Shape and elevation
<radius per level, borders, shadows or surface steps>

## 6. Components
<buttons (primary, secondary, ghost, destructive), inputs, cards, navigation, tables or lists, feedback (toast, alert, empty, loading, error): shape, color roles, every state: default, hover, active, focus, disabled, loading>

## 7. Imagery and iconography
<what images show, treatment, icon set and stroke, credits file>

## 8. Motion
<what moves and why, durations, easing, reduced-motion behavior>

## 9. Do and don't
<the direction's invariants and anti-patterns, each with its positive replacement>

## 10. Component library mapping
<role → HeroUI / shadcn variable, for the build phase>
```

Every rule carries its reason in a clause, so a later builder can judge an unforeseen case.

## System page template

The builder makes `system.html`: one self-contained page that imports `tokens.css` and shows: every color role as a swatch with hex and its contrast result, light and dark side by side; the type scale with real copy; the spacing scale as bars; radius and elevation samples; each component from section 6 in every state. Dold opens it in the browser when available and checks both themes and every token before the gate.
