---
name: dold-designer
description: Prepare a product's design before any build, through an interview, references, three HTML style directions, the chosen visual direction, then a design system with color, type, and spacing. Use when the user requests Dold or dold-designer, asks for design directions or a design system for a new app or site, or needs a palette built or a supplied palette adjusted.
---

# Dold: Design before build

Decide who the product serves and what it must do before any style word, then let one product-specific **world** own the look. Defaults are noticed and rejected; a design that would fit any other product after swapping the name fails the **template check**.

Scope ends at the design system. Building the app and fitting HeroUI or shadcn to it are later work. Write every file under `.slime/design/` in the project. The user's own words outrank this skill, including a request for a look it calls a default.

## 0. Pre-flight

Read before asking anything: `.slime/design/`, any `DESIGN.md`, brand files (logo, fonts, colors), existing UI and tokens, and whatever the user attached (screenshots, links, images). Classify brand **authority**:

- **Preserve**: an established identity; new work inherits it.
- **Expand**: partial brand; keep its real assets, derive the gaps.
- **Replace**: an approved redesign; keep content and facts, not the old look.
- **Create**: nothing exists; a world gets chosen.

Resume from the latest finished step when `.slime/design/` already has files.

## 1. Interview

Follow [references/interview.md](references/interview.md). Ask in dependency order, one stage per round, through the host's question tool (else numbered questions with lettered choices). Every choice is derived from earlier answers, recommended first. Skip what pre-flight already answered and state it as an inference.

Done when `.slime/design/brief.md` holds product, users, job, authority, material, constraints, character, and world, and the user confirms it.

## 2. References

Gather the user's inspirations first. When they give none, or too few to cover the brief, pull three to five from a design-reference MCP if one is connected (Inspo, Screenrove), else from the browser. For each reference record in `.slime/design/references.md`: what is observed, the **mechanism** worth borrowing (hierarchy, density, rhythm, color strategy), and the identity details to leave behind (logo, signature layout, exact palette). Transfer mechanisms, never a product's identity.

## 3. Three directions

Follow [references/directions.md](references/directions.md). Build `directions/board.html` first: a style board with one tile per direction, each tile rendering the same parts (palette, type specimen, actions, statuses, the key component, a list row, the signature) in that direction's real fonts and colors, so the three compare part for part. Then build three self-contained HTML prototypes, `directions/a.html`, `b.html`, `c.html`, plus `directions/index.html` from [assets/viewer.html](assets/viewer.html) so the user can test the board and each prototype at phone, tablet, laptop, and wide sizes. The three must differ on at least three structural axes; a palette swap is one direction, not two.

Each direction's palette comes from `scripts/palette.mjs` (step 5's method), so even a draft has passing contrast. Images come from free stock with credits unless the user names an image model in this conversation.

Present them with one line each: thesis, signature, risk. Recommend one against the brief. Done when the user picks one. A rejected direction may lend discipline (a grid, a density) to the pick, never its motifs; one world owns the result.

## 4. Visual direction

Build `.slime/design/direction.html` for the chosen direction, by the style tile section of [references/directions.md](references/directions.md): the board's tile grown into a full page, every part live in the real fonts, colors, and components, with these rules written on the same page beside what they govern:

- **Thesis**: communication intent, a visual tension, and a behavior rule. "Make technical precision feel tactile: rigid geometry holds warm materials; motion only when a relationship becomes clearer." Adjectives alone ("modern, premium") fail.
- **Invariants**: what stays fixed on every screen.
- **Controlled variables**: what may vary, within named ranges.
- **Signature**: the one detail only this product has.
- **Imagery and motion grammar**: what pictures show and how they are treated; what moves, why, and how fast.
- **Anti-patterns**: tempting moves that would break this direction, each with its positive replacement.

Done when the user approves it.

## 5. Design system

Color first, by [references/color.md](references/color.md): suggest combinations, or adapt the user's palette (typed hex, or measured from an image, Inspo, or a live site), then run `node <skill-dir>/scripts/palette.mjs <hex> [hex ...]` and fix every `FAIL`. Then follow [references/design-system.md](references/design-system.md) for `DESIGN.md`, `tokens.css`, and the `system.html` preview, all in `.slime/design/`.

Done when every token pair in the palette report passes, `system.html` renders every token, and each rule in `DESIGN.md` says why it exists.

## Finish

Report the files written, the chosen direction in one line, any palette role moved to pass contrast, image credits, and what remains for the build (component library mapping, real content still missing).
