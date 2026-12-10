# Design skill: source analysis and proposal

Date: 2026-12-10. Scope: a pre-build design skill (interview → references → 3 HTML directions → chosen visual direction → design system). Building the app and customizing HeroUI/shadcn are out of scope.

## 1. Sources and what to take

| Source | Size | Take | Leave |
|---|---|---|---|
| mattpocock/grilling (v0.13.0) | 300 words | Design tree worked in rounds: ask the whole frontier, each question numbered with a recommended answer that "yes" accepts; facts looked up, never asked; done when the frontier is empty and the user confirms | Its generic tree: Dold supplies the design stages as the dependency order |
| anthropics/frontend-design | 1.5k words | "Ground in the subject" (audience + primary job before style); the 5 AI-default clusters (cream+serif+terracotta, black+acid accent, broadsheet hairlines, SaaS card kit, template chrome); plan → review plan against brief → build; "spend boldness in one place"; UX-writing rules | Build/CSS advice (out of scope) |
| nextlevelbuilder/ui-ux-pro-max (design-system: 69k installs) | 2.5k + CSV data | Product-type → style/palette/font lookup idea; priority table (a11y, touch 44px, contrast 4.5:1); design dials (variance, motion, density); MASTER.md + page overrides | Python search over 194 canned palettes: produces the same palettes for every "SaaS", which is the slop we're fighting |
| calesthio/visual-style-direction | 5.6k | Constraints before aesthetics; reference ledger (observed → mechanism → identity to exclude); 2–4 routes differing on ≥3 structural axes, "Route B is not a color swap"; thesis = intent + tension + behavior rule; invariants / controlled variables / anti-patterns; color by role not swatch | Film/lighting/camera/ICC sections |
| heygen visual-style (now `heygen-video/references/prompt-styles.md`) | — | "Match mood first, content second"; named style blocks tied to design traditions (Swiss, Vignelli, Crouwel…) as a vocabulary for direction names | Video-prompt specifics |
| heydamir/unslop (Granular guide) | 5.8k | 5-line direction: Product, Character (bans "clean/modern/sleek/minimal/premium"), World, Moments, Signature; one tinted neutral ramp + one accent; 3 text roles; 4px grid; template check ("swap the product name — does it still fit?") | 9-pass redesign of existing screens |
| uizze/anti-ui-slop (ui-taste, ~1.2M installs) | 1.5k + refs | Authority classes: Preserve / Expand / Replace / Create; surface purpose: Persuade / Operate / Read / Experience; direction contract (thesis, world, story, first viewport, target); "ask only what changes the result" | Paid MCP, image-gen-first requirement |
| benjitaylor/stageshow | — | Plan before code (medium, look, story, closest gold example); failure modes: too much, too little, boxed, flat, bland | Animated faux-UI demo kit |
| google stitch `design-md` | 1.1k | DESIGN.md structure: Theme & atmosphere, Color (descriptive name + hex + role), Type, Components, Layout; explain the why | Stitch MCP retrieval |
| dembrandt/algorithmic-color-palette | 1.8k | Derive states, tinted greys, semantic colors from 1–2 seeds; accent ≠ text role (darker step for text); semantics share the brand's intensity; focus/selection/overlay/shadow tokens | HSL math (perceptually uneven; use OKLCH) |
| refactoring-ui/build-color-palette | 0.9k | Real UI needs 8–10 greys, 5–10 primary, accents with shades; "5-color generator" failure; no opacity-made shades | — |
| jezweb/color-palette | 2.4k | 11-step scale 50–950, semantic mapping, contrast check step, dark-mode fixes | Tailwind output detail |
| Installed: hallmark, impeccable, prototype | large | Hallmark's "ask once: material, audience, use, tone", the Floor (hard anti-slop rules), Picks block as redirect window; prototype's throwaway HTML | Theme dealing scripts, build/lint loop |
| leonxlnx/taste-skill (459k) | 4.7k | "The kind of business decides everything" → page plan by kind | Most of it overlaps the above |

Common ground across all of them (the proven core):
1. Product, audience and job come before any aesthetic word.
2. Directions come from the product's world, not trends; defaults must be noticed and rejected.
3. Offer a few structurally different directions, then one world owns the result.
4. Color is roles on a tinted neutral ramp plus one accent, checked for contrast.
5. Write the system down (DESIGN.md + tokens) once the direction settles.

## 2. What a proper UX process does first

Established order (Design Council Double Diamond; NN/g design thinking; Samantha Warren's style tiles; Refactoring UI):

1. **Discover**: who the users are, their context (device, environment, frequency, expertise), the job they hire the product for, constraints (brand, tech, a11y level, platforms), competitors.
2. **Define**: one problem statement, the primary action per surface, success measure. Content inventory: what real material exists.
3. **Structure before skin**: key screens/sections and the hierarchy of each (what leads, what follows). Low fidelity.
4. **Visual exploration**: references → mood → 2–4 style directions shown on real content (style tiles or prototypes, never lorem ipsum).
5. **Converge**: pick one, write the direction (principles, do/don't).
6. **System**: tokens (color roles, type scale, spacing, radius, elevation, motion), component styling rules, documented.

Your current flow skips 1–3 and starts at 4. The skill adds them as the interview and a short brief, without turning a small job into a workshop.

## 3. Interview: dependency-ordered stages

Rule: a question is asked only when its parents are answered; each question offers 2–4 choices derived from earlier answers, recommended first; a question already answered by provided material (brief, screenshots, repo, DESIGN.md) is skipped and stated as an inference. One stage per turn via the host question tool.

- **Stage A, what and why** (no parents): A1 type of thing (marketing site, web app, dashboard, mobile app, e-commerce, docs/content, portfolio). A2 primary job of the surface / the one action that matters.
- **Stage B, who** (needs A): B1 primary user (choices tailored to A1, e.g. dashboard → "ops analyst / small-business owner / developer"). B2 context: device and setting, frequency (daily for hours vs. once), expertise.
- **Stage C, what exists** (needs A): C1 brand authority → Preserve / Expand / Replace / Create. C2 real material available (logo, colors, fonts, photos, product screenshots, copy, numbers). C3 constraints: light/dark/both, platforms and breakpoints, component library target (HeroUI, shadcn), a11y level (AA default).
- **Stage D, feel** (needs B + C): D1 character, 3 options of 2–3 concrete words each derived from user + job (banned: clean, modern, sleek, minimal, premium). D2 world (place/material the product belongs to). D3 density and energy dials (variance, motion, density 1–10) with recommended values for the surface purpose.
- **Stage E, references** (needs D): ask for inspirations, screenshots, or MCP pulls (inspo, Screenrove). For each: what to borrow (mechanism) and what to exclude (identity). If none given, the skill pulls 3–5 itself from the MCPs.

Output: `brief.md` (product, user, job, authority, material, constraints, character, world). User confirms before directions.

## 4. Color: the method for your weak spot

Work in OKLCH (perceptually even lightness; Tailwind v4 and Radix-style scales use it). Two modes:

**Mode 1, suggest.** From the world and character, propose 3 palette strategies, each a real combination with roles, not 5 swatches:
- Tinted neutrals + one accent (default for Operate surfaces).
- Two-hue: neutral ramp + accent + a related support hue (analogous, ±30°) for moments/illustration.
- Committed color: a saturated brand surface for Persuade/Experience pages, neutrals carry the text.
Each strategy states proportions as ranges (about 70–90% neutral surfaces, 5–25% support, under 10% accent) and where the accent is allowed (primary action, selection, one key figure).

**Mode 2, adapt a given palette.** The user's colors are inspiration, not final values. For each input: keep its hue identity and chroma character, rebuild a full 11-step scale (50–950) on fixed lightness targets, clamp to sRGB gamut, then assign roles. The original hex survives only where it passes its role's contrast; otherwise the nearest passing step replaces it, and the report says so.

**Roles every palette must fill:** canvas, surface, raised surface, border (hairline), text primary/secondary/muted, accent, accent-text (darker step), on-accent, focus, selection, overlay, success/warning/danger/info (+ subtle backgrounds), chart series. Neutrals take a small chroma (≈0.005–0.02) at the world/accent hue. Semantics match the accent's intensity; warning sits darker than success/danger to weigh the same.

**Checks (hard gates):** WCAG 2.2: 4.5:1 body text, 3:1 large text and UI/graphics, on every surface the pair lands on; color never the only signal. APCA Lc reported as advice (≈75 body, 60 UI text, 45 large). Dark mode is a separate mapping (lighter surfaces for elevation, accent desaturated a little), not an inversion.

**Recommended tool:** a zero-dependency `scripts/palette.mjs`: hex in → OKLCH scales, role tokens for light and dark, and a contrast table with pass/fail. Without it, contrast is eyeballed and wrong. About 150–200 lines.

## 5. Proposed flow and outputs

All files under `.design/` in the project (name open):

1. **Pre-flight**: read existing DESIGN.md, brand files, `.design/`; classify authority.
2. **Interview** (stages A–E) → `.design/brief.md`, confirmed.
3. **References**: user's inspirations + MCP pulls → `.design/references.md` (ledger: observed, mechanism to borrow, identity to exclude).
4. **Three directions** → `.design/directions/{a,b,c}.html` + `index.html` that frames each at 375 / 768 / 1280 / 1440 with a width toggle. Each direction differs on ≥3 structural axes (layout/density, color strategy, type role, material, motion), uses real copy from the brief, and stock images with credits (see §6). Each carries a 5-line header: thesis, character, palette strategy, type pair, signature, risk.
5. **Pick**: user chooses one; a challenger may donate discipline (grid, density), not motifs.
6. **Visual direction** → `.design/direction.md`: thesis, invariants, controlled variables, anti-patterns, imagery rules, motion grammar.
7. **Design system** → `DESIGN.md` (Stitch-style sections plus spacing, radius, elevation, motion, states, per-component notes) + `tokens.css` (light/dark, role names that map cleanly onto shadcn/HeroUI variables) + `system.html` preview page (swatches with contrast, type scale, spacing, sample components).

Hard floor for every prototype (merged from Anthropic, unslop, Hallmark): no purple-blue gradient, glow, glass or gradient text unless the brief asks; no emoji icons; no tracked-caps eyebrow on every heading; no one-word italic/colored accent in headlines; no invented metrics, logos or testimonials; one icon set; 4px spacing grid; body ≥16px; visible focus; reduced-motion fallback; template check passes.

## 6. Stock images (no image-gen MCP)

- Openverse API (no key; filter `license=cc0,pdm` or `license_type=commercial`); keep source, creator and license per image in `.design/credits.md`.
- Unsplash/Pexels pages via the browser when Openverse is thin (their APIs need keys).
- Other models (Codex, Gemini) only when the user names them in that conversation, matching your global rule.

## 7. Open decisions

1. Skill name (repo convention is Tensura characters; candidates: Dold, the dwarf artisan; Shizu; Milim).
2. Bundle `palette.mjs` (recommended) or keep color as prose rules only.
3. Output folder: `.design/` or `.slime/design/` (alongside Great Sage config).
4. Ship in this repo (14th skill, README table) or as a standalone skill.
