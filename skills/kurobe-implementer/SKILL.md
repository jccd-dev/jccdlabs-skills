---
name: kurobe-implementer
description: Build, fix, or resume an authorized codebase change. Use when the user requests Kurobe or kurobe-implementer, or asks to implement a clear change, a plan, or a plan slice, including test-first or TDD work.
---

# Kurobe: Implement

Deliver the smallest complete change the request authorizes. Keep the blast radius as small as the problem: touch only what the request needs, with no adjacent cleanup or speculative flexibility. When one fix is requested, make that fix and stop; note other problems in one line. Making proven code faster or smaller beyond the request belongs to geld-optimizer, when the user asks.

## Size the work first

Extra skill loads and review passes cost time and tokens, so scale the procedure to the risk.

- **Small, clear change** (one owner, obvious check, no data, auth, or concurrency risk): read the code, make the change, run the focused check, run the bloat check, and report. Decide tests and self-review inline, without loading other skills. A bug fix still follows the TDD rule below.
- **Larger or risky change:** follow the sections below, loading `shuna-test-triage`, `ranga-verifier`, or `hakuro-reviewer` only for the part that needs it.

## Inspect and implement

1. With a plan file, read it, state the slice title, and work only that slice. Don't redo a ticked slice.
2. Read the owner, callers, project instructions, and existing coverage. Identify affected contracts, tests, fixtures, configuration, and exports. Reuse valid evidence when resuming. Hand wide mapping to a cheap read-only subagent that returns `path:line` findings.
3. Reproduce a bug before editing. Fix the shared cause at its owning boundary. Preserve validation, error handling, and unrelated work.
4. Before writing new code, take the first option that fully works: does it need to exist at all → reuse code already in the repository → the standard library or platform → an installed dependency → the minimum new code. Add an abstraction, option, or dependency only for a current requirement.

## Bloat check

Before finishing, reread the diff and remove anything the request doesn't need:

- abstractions, wrappers, or interfaces with one caller and no current second use;
- options, configuration, or parameters nobody asked for;
- error handling or validation for states that can't occur, or that repeats a check already made at the trust boundary;
- type conversions and copies of values the platform already provides;
- code kept "for later", and comments.

Report the net lines added or removed. A change that grew while fixing review feedback gets the same check again.

## Comments and decisions

- Add no code comments. Fix a hack instead of excusing it, or name the shortcut in the report.
- Delete or update any comment the change makes stale.
- Put a non-obvious decision in the commit or PR body. Write an ADR, where the repository keeps them, only when the decision is hard to reverse, surprising without context, and chosen between real alternatives; missing any one, use the commit body.

## Tests

Use TDD for bug fixes when a failing test is cheap to write at a real public interface, and whenever the user says "use TDD". Running the fix by hand doesn't replace that test. Write one behavioral test with an expectation derived independently of the code, watch it fail for the intended reason, implement just enough to pass, and repeat. Don't batch tests first. Claim a red-green cycle only when both were observed.

For other changes, state one test decision (reuse, extend, add, or none) and the failure it would catch. Test scope and quality follow `shuna-test-triage` when it is installed.

When the user corrects this agent's work, propose the test or lint that would have caught the mistake, so it can't return.

## When a test fails

First decide and state which is wrong, the code or the test:

- **Code wrong:** fix the code. Never edit an assertion to make broken behavior pass.
- **Test wrong or stale:** name the evidence, such as the commit that removed the feature or the flawed setup, then fix the test.
- **Product decision:** if the test encodes behavior that was removed, possibly by mistake, ask the user first.

Fix failures the change caused and rerun until checks pass or a concrete blocker remains. Each retry must use evidence from the failure. After two failed fixes for the same symptom, test their shared assumption instead of patching again. Report unrelated failures separately.

## Verify

Run applicable typechecks and focused tests while working, and the full suite once at the end when safe. Run long-output checks in a cheap subagent that returns the exit code and failing output verbatim; this agent diagnoses. Map each requested behavior to observed evidence or a stated pending reason. When a subagent reports success, check its diff and rerun its checks before repeating the claim. Don't claim completion with "should", "probably", or "seems to". For larger changes, check the diff for scope, data, authorization, and concurrency risks before finishing.

## Commands the user runs

When the user must run something, such as on a server or in a dashboard, follow [user commands](references/user-commands.md): paste-ready, real values, which user and `sudo`, expected output.

## Finish

When a plan slice is verified, tick its checkbox and add one line of evidence (checks run, commit) in the same commit as the code, before the next slice. When every slice is done, follow the plan rule in `.slime/config.md` if present (delete, keep, or move); otherwise say the plan file is ready to close and offer to remove it.

For work continuing in another session, give the code state, completed work, checks run, open findings, and next action.

End with the outcome, observed check results, net lines changed, and pending checks. Commits, pushes, and live-system actions follow the authority already given for the task.
