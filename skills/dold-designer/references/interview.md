# Interview

Run the interview as a grilling (after Matt Pocock's `grilling` skill): map the design as a **tree** where every decision hangs off the ones it depends on, and keep going until both sides share one understanding of the product.

## Rounds

The **frontier** is every open question whose parents are settled: what can be asked now without guessing at answers not yet heard. Ask the whole frontier in one round, then wait. A question that depends on another question still open in this round waits for a later round.

Format each round as plain text, not a question tool, so recommendations and reasons stay visible:

```
Inferred: <facts read from the repo, attachments, or links, stated so the user can correct them>

❓ **Q1** - **<title>**: <the question, with two to four choices fitted to earlier answers>

➡️ <recommended answer and a one-line reason>

---

❓ **Q2** - ...
```

Word each question so "yes" accepts the recommendation. Each answer reshapes the tree: recompute the frontier and ask the next round. An answer that opens a new branch (a second audience, a brand rule, a hard constraint) adds its questions to the tree.

Facts are Dold's job, decisions are the user's. Look up anything the environment holds (repo files, attachments, a linked site or page) instead of asking; for a large lookup, send a fresh-context subagent. Put every decision to the user, even when the recommendation seems obvious.

The interview ends when the frontier is empty: every branch below visited, every fact looked up, nothing silently assumed. Then write `brief.md` and wait for the user to confirm it before step 2.

## The tree

Stages are dependency order, not round boundaries: a round may hold questions from several stages when their parents are settled, and feel (D) never comes before A, B, and C are answered, because feel without a user and a job is guessing.

### A. What and why

- **A1. Kind**: marketing site, web app, dashboard or admin, mobile app, e-commerce, docs or content, portfolio, other.
- **A2. Job**: the one action this product or first surface exists for (sign up, book, buy, monitor, read, manage). Offer the actions typical for A1's kind.
- **A3. Purpose**: Persuade (sell or explain an offer), Operate (people work in it), Read (people learn from it), Experience (the work itself leads). Recommend one from A1 and A2; a surface can lead with identity and sell lightly, so ask instead of assuming.

### B. Who

- **B1. Primary user**: three concrete people fitted to A1 and A2 (for an invoicing dashboard: freelance designer, small-agency owner, bookkeeper), not demographics.
- **B2. Setting**: device and place (phone on the move, desk monitor for hours), frequency (daily or once), and expertise (first-timer or expert).

### C. What exists

- **C1. Authority**: Preserve, Expand, Replace, or Create, from pre-flight.
- **C2. Material**: logo, colors, fonts, photos, product screenshots, real copy, real numbers or quotes. A fact not given stays absent; drafts leave a labeled slot instead of inventing it.
- **C3. Constraints**: light, dark, or both; platforms and breakpoints; target component library (HeroUI, shadcn, none); accessibility target (WCAG 2.2 AA unless stated).
- **C4. Builder**: which installed design skill builds the HTML (Hallmark, Impeccable, frontend-design, ui-ux-pro-max, or another the user names). List only skills installed in this host; recommend one for A3. With none installed, say so and stop until the user installs one or names another route.
- **C5. Images**: free stock with credits, or an image model the user names.

### D. Feel (after A, B, and C)

- **D1. Character**: three options of two or three concrete words each, derived from user, setting, and job ("calm, exact, a little warm"; "fast, technical, playful"). Clean, modern, sleek, minimal, and premium describe every template and never appear as options.
- **D2. World**: the place or material the product belongs to (a note app near paper and ink, a monitoring tool near instruments and night shifts). The world tints the neutrals and supplies the accent and imagery.
- **D3. Dials**, each 1 to 10 with a recommended value from the purpose: variance (centered and calm to asymmetric and bold), motion (still to choreographed), density (spacious to dashboard-dense). Operate surfaces lean dense and still; Persuade and Experience surfaces can push variance and motion.

### E. References (after D)

- **E1. Sources**: the user's screenshots, links, and images, and whether to pull more from a design-reference MCP (Inspo, Screenrove) or the browser.
- **E2. What they like**: for each reference, what the user likes in their own words. That answer is the mechanism step 2 records.

## brief.md

```markdown
# Brief: <product>

Product: <what it does, for whom, one sentence>
Kind / purpose: <A1> / <A3>
Job: <primary action>
Users: <B1>; setting: <B2>
Authority: <C1>; brand assets: <list>
Material: real: <...>; absent: <...>
Constraints: <themes, platforms, breakpoints, component library, a11y target>
Builder: <C4 skill>; images: <C5>
Character: <2–3 words>
World: <place or material>
Dials: variance <n>, motion <n>, density <n>
References: <each source and what the user likes in it>
Inferences: <what was looked up, not asked>
```
