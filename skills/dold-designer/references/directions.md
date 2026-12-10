# Three directions

## Plan each before building

For each direction write a header, then review it against the brief: if a choice is what any similar product would get, revise it and say what changed.

- **Name and thesis**: one sentence. Name from the world or a design tradition (Swiss grid, editorial, instrument panel), never "Modern" or "Option A".
- **Palette strategy** with seeds run through `scripts/palette.mjs`.
- **Type**: one or two families, with roles and a scale. Choose for the world and the reading task; distinct from the families used on the other two directions.
- **Layout**: an ASCII wireframe of the first screen, alignment, density.
- **Signature**: the one memorable thing, placed where it matters. Boldness lives there; everything around it stays quiet.
- **Risk**: how this direction could fail for this user.

The three differ on at least three of: layout and density, color strategy, type role, material and surface treatment, imagery, motion energy.

## Style board

`directions/board.html` is one self-contained page: a grid of tiles, one per direction, plus a short "how to read these" tile. The tiles share one anatomy so differences come from the worlds, not from what each tile chose to show. Each tile is drawn entirely in its own direction's tokens and fonts:

1. **Header**: number, direction name, and a two-line description of the world in plain words.
2. **Color**: the palette roles as labeled swatches (canvas, surface, text, accent, support), named after the world ("paper", "ink", "signal"), not "primary".
3. **Type**: the display face set on a real figure or headline from the brief, with the family names under it.
4. **Actions**: the primary and secondary button, with the real labels from the job ("Send invoices", "Book a chair").
5. **Status**: the product's real states as chips (paid and overdue, open and full), each readable without its color.
6. **Key component**: the one element the job revolves around (a stat card, a product card, a booking slot), with real content.
7. **Row**: one list or table row as it would appear in the product.
8. **Signature**: a strip showing the direction's one memorable detail, with a sentence saying what it is and where it recurs.

Tiles reflow to one column on phones. The board's own chrome (page background, gaps, the how-to tile) stays neutral so it never competes with the tiles.

## Style tile

`.slime/design/direction.html` grows the chosen tile into a full page in the same anatomy, with every part shown in all its variants: the full palette roles in light and dark, the type scale on real copy, every button and status variant with hover and focus, the key component in its empty, loading, and error states, a few rows, imagery samples with their treatment, and the signature in use. The direction's thesis, invariants, controlled variables, motion grammar, and anti-patterns are written on the page next to the parts they govern, so one file is both the picture and the rule.

## Build

- One self-contained HTML file per direction: inline CSS, tokens as CSS custom properties at `:root`, fonts by `<link>` from Google Fonts or Fontshare. No build step.
- Show the real job: the first screen plus two or three representative sections or screens (for an app, the main work screen and one state such as empty or error). Real copy from the brief; a missing fact becomes a labeled slot, never an invented metric, logo, or testimonial.
- Responsive at 375, 768, 1280, and 1440 widths with no horizontal scroll.
- Copy `assets/viewer.html` to `directions/index.html` and set its list: the board first, then each direction file.

## Images

Without an image-generation tool the user named in this conversation, use free stock:

1. Openverse, no key: `https://api.openverse.org/v1/images/?q=<terms>&license_type=commercial&page_size=10`. Use the result's `url`; record `creator`, `license`, and `foreign_landing_url`.
2. Unsplash or Pexels pages through the browser when Openverse is thin, linking the image URL from the photo page.

Link images remotely; download nothing without asking. Pick photos that show the world from the brief, treated consistently (crop, tone, framing) inside a direction. Write every image's source, creator, and license to `.slime/design/credits.md`.

## Floor

Every prototype holds these, unless the brief asks otherwise:

- Each screen has one primary action, visible without scrolling at 1280 x 800.
- Body text at least 16px, line length under about 80 characters, one icon set at one stroke.
- Spacing on a 4px grid; equal things share one size; space inside a group is smaller than between groups.
- Color from the palette roles only; contrast passes.
- Labels and headings in sentence case, set in the body or heading face; structure (numbers, dividers, borders) only where the content has that structure.
- Headlines styled as a whole, without one highlighted word.
- Surfaces flat or softly elevated with neutral shadows; decoration that carries no meaning (gradient washes, glows, frosted glass, emoji icons) stays out.
- One orchestrated motion moment at most, plus feedback on user actions; a `prefers-reduced-motion` fallback.
- Visible `:focus-visible` on every control.
- Template check: swap the product name for a competitor's. If the page still fits, push the world harder in copy, imagery, and the signature.

## Present

Open `directions/index.html` in the browser when available and check the board and each direction at every width before showing it. Then give the user, per direction: name, thesis, signature, risk, and the recommendation with its reason.
