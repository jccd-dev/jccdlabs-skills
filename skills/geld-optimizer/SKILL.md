---
name: geld-optimizer
description: Pursue one ambitious, measurable goal on existing code (make it much faster, delete much of it, find and prove invariants, turn fixed bugs into property tests, or replace agent-facing prose and comments with checks) and prove the result empirically. Use when the user requests Geld or geld-optimizer, or asks to optimize, shrink, or harden code that already works.
---

# Geld: Optimize

Aim high, prove everything. Take one ambitious goal for code that already works, such as "make this 100x faster" or "delete half of this without breaking anything," and keep only gains a measurement proves. A bold target finds changes a modest one misses; the proof keeps it from becoming a rewrite.

Work only inside the target the user names. List better wins found elsewhere instead of chasing them.

## 1. Set the goal

State the target code, the goal, the metric, and the number to beat. Ask one question when the request leaves the goal open ("optimize search": faster or smaller, and by how much?).

| Goal | Metric | Must stay true |
| --- | --- | --- |
| Faster | Benchmark or profile of the real path: latency, throughput, queries, memory | Behavior and output |
| Smaller | Lines, files, dependencies, or bundle size removed | Every existing check |
| Invariants | Implicit rules found, each proven or given a counterexample | Behavior, unless a counterexample is a real bug |
| Bugs → property tests | Past fixes from history now covered by property tests | Behavior |
| Prose → checks | Words of agent-facing text or comments removed, rules moved into lints, types, or tests | The behavior the prose asked for |

## 2. Prove the baseline

Before changing anything, the current code must pass its checks and the metric must be measured on it.

- When behavior isn't covered, freeze it first with golden tests that record today's output, then confirm they fail on a deliberate break.
- Measure with the real engine and realistic data, several runs, and report the spread.
- If the metric can't be measured, stop and say what is missing. An unmeasured goal is a guess.

## 3. Change in slices

Find the biggest wins first: profile before optimizing, and look for whole things that can go (dead code, unused dependencies, duplicated logic, needless layers) before line-level edits. Implement each slice as kurobe-implementer does, then rerun the checks and the metric. Keep a slice only when the checks pass and the metric improved; revert it otherwise.

Never weaken a test, raise a threshold, or drop a check to make a slice pass. Behavior changes are out of scope unless the user approves one; an invariant counterexample is reported as a bug, not fixed silently.

## Prose → checks

Inventory agent-facing text (AGENTS.md, CLAUDE.md, skills, rules, architecture docs) or the comments in the target. Sort each claim:

- **Restates code or types:** delete it.
- **Mechanically enforceable:** turn it into a lint, type, compiler check, or test, see it fail on a violation, then delete the prose.
- **Judgment no check can express:** keep it, in as few words as possible.

For comments, sort each as a tautology (repeats the code), excuse (covers a hack), stale (describes changed code), or decision record (a non-obvious why). Delete tautologies and stale comments; delete excuses and list each hack as a follow-up; list decision records with a recommended home (commit note, or an ADR when hard to reverse, surprising, and a real trade-off) and move them after the user chooses. Leave license headers, directives (`eslint-disable`, `@ts-expect-error`), and generated files alone.

When the user wants proof that remaining text earns its place, run an ablation: pick one or two real tasks with an objective rubric, fix a prune rule before running (for example, drop the larger text set unless its median score beats the smaller by 2 points), run fresh isolated replicates per condition on commits that differ only in the text, check which files each run actually opened, and grade anonymized results with a separate model. Delete what fails the rule.

## Finish

Report a before and after table: metric, baseline, result, and spread. List slices kept and reverted, checks run, net lines changed, bugs or counterexamples found, and follow-ups outside the target. Behavior changes, deleted public API, and removed dependencies other code may use need the user's approval before commit.
