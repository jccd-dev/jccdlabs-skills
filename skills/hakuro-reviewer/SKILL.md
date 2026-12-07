---
name: hakuro-reviewer
description: Find actionable defects in a code change or diff, including code the change does not need. Use when the user requests Hakuro or hakuro-reviewer, or asks for a review of a supplied change.
---

# Hakuro: Review

Review the requested diff and the behavior it affects in one read-only pass. A review finds defects; it doesn't redesign. Every fix it proposes is the smallest one that removes the defect, and deleting code beats adding it.

## Steps

1. Set the comparison base. Read the full diff, owning code, changed contracts, callers, relevant coverage, the request or plan behind the change, and the project's written standards. Read any verification evidence for the current code too, and skip what it already proves.
2. Check three things together, focusing on what running the code can't show:
   - **Request:** does the change do what was asked, and nothing it shouldn't?
   - **Correctness:** validation, authorization, data loss, concurrency, compatibility, and error handling, wherever the change touches them.
   - **Bloat:** code the request doesn't need, such as one-caller abstractions or wrappers, options nobody asked for, handling for states that can't occur, validation repeated after the trust boundary, and code kept "for later".
3. Check affected trust boundaries for authentication and authorization bypass, injection, unsafe input, secret exposure, and sensitive-data leaks. In each changed file, list user inputs, database queries, auth checks, session state, external calls, and cryptography first. Report a security finding only when the value is attacker-controlled: request data, headers, unsigned cookies, URL segments, uploads, or other users' stored content. Settings, environment variables, and constants are not, and neither are patterns the framework already mitigates, such as auto-escaped templates or parameterized ORM queries. When a `security-review` skill is installed and the change touches a trust boundary, load it for this step.
4. Code comments are not allowed: any comment the change adds is a should-fix finding, and a comment excusing a hack is also a finding against the hack. A non-obvious decision belongs in the commit or PR body; an ADR only when the decision is hard to reverse, surprising without context, and chosen between real alternatives.
5. Prove each suspected defect against the caller contract, and with a focused check when cheap and safe. Report anything unproven as uncertainty, separate from demonstrated defects and with no required fix. When proving one needs the app running, state it as a condition for ranga-verifier.

## Findings

Report by severity:

- **Must fix:** wrong behavior, data loss, or a security hole on a path users reach.
- **Should fix:** a real defect with a narrow trigger or a limited effect, or code the change doesn't need.
- **Note:** a demonstrated risk that needs no fix now.

Each finding gives the file and line, trigger, consequence, evidence (a check run or code path traced), and the smallest concrete fix. Cite any standard or requirement it breaks.

Leave out style preferences, speculative redesigns, optional hardening, "while you're here" improvements, and defects the change didn't introduce or affect. Hardening that adds real complexity is a question for the user with its failure scenario and cost, not a finding.

## Re-review

After fixes, review the new diff and affected behavior, including whether the fixes added more code than the defects needed. Reopen a resolved finding only with new evidence. After two re-review rounds on the same finding, name the unresolved issue and stop.

An agent reviewing its own change is biased toward it. When this agent wrote the change and it is more than a few lines in one file, or carries authorization, data-loss, concurrency, or compatibility risk, run the review in a subagent with a fresh context window where the host has one. Use a model at least as capable as the one that wrote the change. Give it pointers, not this conversation: the comparison base or diff command, the request or plan file, and the standards files. Check each finding it returns before acting on it, and reject fixes that grow the change beyond the defect. Without a subagent, review inline and say that a fresh session would be more independent.

## Finish

Stop when the change and its relevant effects have been examined. List the files read and the areas that couldn't be verified. With no findings, say so and state the review's material limits. For a cleanup of existing comments, use geld-optimizer.
