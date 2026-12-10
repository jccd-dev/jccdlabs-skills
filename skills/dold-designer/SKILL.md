---
name: dold-designer
description: Prepare a product's design before any build, through a grilling interview, references, three direction specs that a design skill builds as HTML, the chosen visual direction, then a design system with color, type, and spacing. Use when the user requests Dold or dold-designer, asks for design directions or a design system for a new app or site, or needs a palette built or a supplied palette adjusted.
---

# Dold: Design before build

Decide who the product serves and what it must do before any style word, then let one product-specific **world** own the look. Defaults are noticed and rejected; a design that would fit any other product after swapping the name fails the **template check**.

Dold decides and specifies; it never writes design HTML. Every page the user looks at (board, prototypes, direction page, system page) is built by the **builder**, the design skill chosen in the interview, from a spec and template Dold hands it. Dold owns the interview, references, color, the specs, and the checks.

Scope ends at the design system. Building the app and fitting HeroUI or shadcn to it are later work. Write every file under `.slime/design/` in the project. The user's own words outrank this skill, including a request for a look it calls a default.

## Gates

Each step ends at a gate: show the result, then stop and wait for the user's approval in a new message. Never start the next step in the same turn, never treat silence or an earlier "continue" as approval, and never build anything before the specs it depends on are approved. A gate answer that changes an earlier decision sends the work back to that step.

## 0. Pre-flight

Read before asking anything: `.slime/design/`, any `DESIGN.md`, brand files (logo, fonts, colors), existing UI and tokens, and whatever the user attached (screenshots, links, images). Classify brand **authority**:

- **Preserve**: an established identity; new work inherits it.
- **Expand**: partial brand; keep its real assets, derive the gaps.
- **Replace**: an approved redesign; keep content and facts, not the old look.
- **Create**: nothing exists; a world gets chosen.

Resume from the latest approved gate when `.slime/design/` already has files.

## 1. Interview

Grill the user by [references/interview.md](references/interview.md): rounds over a dependency tree, each question with a recommended answer, facts looked up instead of asked, until no open question remains.

**Gate**: `.slime/design/brief.md` holds every field of the template and the user confirms it.

## 2. References

Start from the sources and likes in the brief. When they are too few to cover it, pull three to five from a design-reference MCP if one is connected (Inspo, Screenrove), else from the browser, and show them. For each reference record in `.slime/design/references.md`: what is observed, the **mechanism** worth borrowing (hierarchy, density, rhythm, color strategy), and the identity details to leave behind (logo, signature layout, exact palette). Transfer mechanisms, never a product's identity.

**Gate**: the user confirms which mechanisms carry over.

## 3. Direction specs

Write three specs in `.slime/design/directions/plan.md` by [references/directions.md](references/directions.md), each with its palette from `scripts/palette.mjs` (step 6's method) so even a draft passes contrast. The three must differ on at least three structural axes; a palette swap is one direction, not two. Present each with thesis, signature, and risk, and recommend one against the brief.

**Gate**: the user approves the three specs or sends changes. Nothing is built yet.

## 4. Build the directions

Hand the approved specs to the builder by the handoff below, for `directions/board.html` (the board template in directions.md) and `directions/a.html`, `b.html`, `c.html`. Copy [assets/viewer.html](assets/viewer.html) to `directions/index.html` yourself and set its list. Then check every file by the floor in directions.md, and send each failure back to the builder with the rule it breaks.

Open the viewer for the user and give, per direction: name, thesis, signature, risk, and the recommendation with its reason. A rejected direction may lend discipline (a grid, a density) to the pick, never its motifs; one world owns the result.

**Gate**: the user picks one.

## 5. Visual direction

Write the rules for the chosen direction in `.slime/design/direction.md`:

- **Thesis**: communication intent, a visual tension, and a behavior rule. "Make technical precision feel tactile: rigid geometry holds warm materials; motion only when a relationship becomes clearer." Adjectives alone ("modern, premium") fail.
- **Invariants**: what stays fixed on every screen.
- **Controlled variables**: what may vary, within named ranges.
- **Signature**: the one detail only this product has.
- **Imagery and motion grammar**: what pictures show and how they are treated; what moves, why, and how fast.
- **Anti-patterns**: tempting moves that would break this direction, each with its positive replacement.

Hand `direction.md` and the style tile template in directions.md to the builder for `.slime/design/direction.html`, then check it.

**Gate**: the user approves the direction page.

## 6. Design system

Color first, by [references/color.md](references/color.md): suggest combinations, or adapt the user's palette (typed hex, or measured from an image, Inspo, or a live site), then run `node <skill-dir>/scripts/palette.mjs <hex> [hex ...]` and fix every `FAIL`. Then write `DESIGN.md` and `tokens.css` by [references/design-system.md](references/design-system.md), and hand them with its system page template to the builder for `system.html`, all in `.slime/design/`.

**Gate**: every token pair in the palette report passes, `system.html` renders every token in both themes, each rule in `DESIGN.md` says why it exists, and the user approves.

## Handoff to the builder

Load the builder skill (the Skill tool, or the host's equivalent) and give it one brief:

- **Settled**: the brief, references, and approved spec are final. Skip discovery, interviews, and direction proposals; build to the spec.
- **Files**: build only the named files, self-contained, under `.slime/design/`. Write no `DESIGN.md`, config, or files elsewhere.
- **Tokens**: use the spec's CSS custom properties and fonts exactly; add no colors, families, or sizes outside them.
- **Template**: every part the template lists, in its order, with the spec's real copy; a missing fact stays a labeled slot.
- **Images**: the sources and credits rule from directions.md.

The builder owns taste inside those bounds: composition, rhythm, detail, motion. When it pushes back on the spec, bring the disagreement to the user instead of letting either side win silently.

## Finish

Report the files written, the chosen direction in one line, the builder used, any palette role moved to pass contrast, image credits, and what remains for the build (component library mapping, real content still missing).
