# Interview

A question waits until its parent stage is answered, because feel without a user and a job is guessing. Each round asks one stage (at most four questions). Each question offers two to four choices tailored to earlier answers, recommended first with a one-line reason. Skip any question the brief, attachments, or repo already answer, and list those inferences at the top of the round.

## Stage A: what and why

- **A1. Kind**: marketing site, web app, dashboard or admin, mobile app, e-commerce, docs or content, portfolio, other.
- **A2. Job**: the one action this product or first surface exists for (sign up, book, buy, monitor, read, manage). Offer the actions typical for A1's kind.

Derive the surface **purpose** silently: Persuade (sell or explain an offer), Operate (people work in it), Read (people learn from it), Experience (the work itself leads).

## Stage B: who

- **B1. Primary user**: offer three concrete people fitted to A1 and A2 (for an invoicing dashboard: freelance designer, small-agency owner, bookkeeper), not demographics.
- **B2. Setting**: device and place (phone on the move, desk monitor for hours), frequency (daily or once), and expertise (first-timer or expert).

## Stage C: what exists

- **C1. Authority**: confirm Preserve, Expand, Replace, or Create from pre-flight.
- **C2. Material**: logo, colors, fonts, photos, product screenshots, real copy, real numbers or quotes. A fact not given stays absent; prototypes leave a labeled slot instead of inventing it.
- **C3. Constraints**: light, dark, or both; platforms and breakpoints; target component library (HeroUI, shadcn, none); accessibility target (WCAG 2.2 AA unless stated).

## Stage D: feel

Asked only once A, B, and C are answered.

- **D1. Character**: three options of two or three concrete words each, derived from user, setting, and job ("calm, exact, a little warm"; "fast, technical, playful"). Concrete words only; clean, modern, sleek, minimal, and premium describe every template and never appear as options.
- **D2. World**: the place or material the product belongs to (a note app near paper and ink, a monitoring tool near instruments and night shifts). This world tints the neutrals and supplies the accent and imagery.
- **D3. Dials**, each 1 to 10 with a recommended value from the purpose: variance (centered and calm to asymmetric and bold), motion (still to choreographed), density (spacious to dashboard-dense). Operate surfaces lean dense and still; Persuade and Experience surfaces can push variance and motion.

## Stage E: references

Ask for inspirations: screenshots, links, images, or which MCP to pull from. Ask what the user likes in each, in their words; that answer is the mechanism to carry into references.md.

## brief.md

```markdown
# Brief: <product>

Product: <what it does, for whom, one sentence>
Kind / purpose: <A1> / <Persuade | Operate | Read | Experience>
Job: <primary action>
Users: <B1>; setting: <B2>
Authority: <Preserve | Expand | Replace | Create>; brand assets: <list>
Material: real: <...>; absent: <...>
Constraints: <themes, platforms, breakpoints, component library, a11y target>
Character: <2–3 words>
World: <place or material>
Dials: variance <n>, motion <n>, density <n>
Inferences: <what was inferred, not asked>
```
