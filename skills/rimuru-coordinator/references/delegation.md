# Delegation preferences

These choose a model when delegation is already justified. They never require delegation or grant authority.

## Provider

Use the parent's provider unless the user picks another in this conversation. In Claude Code or the Claude desktop app, never route work to another provider (Codex, GPT, Gemini, `codex exec`) unless the user asks in that conversation. In T3 Code, cross-provider `delegate_task` is expected: call `orchestrator_capabilities` first and confirm the models it exposes.

## Model and effort

Use, in order: the user's explicit model and effort, the Models table in `.slime/config.md`, then the table in [great-sage-setup's config template](../../great-sage-setup/references/config-template.md). When `.slime/config.md` is missing, say once: "No `.slime/config.md`; run great-sage-setup to set models per project." Classify the actual work, not the skill name.

Pick enough capability at the start. When work fails repeatedly, test the shared assumption instead of raising effort. If a requested model is unavailable, say so and ask; never substitute silently. Resolve material cost changes with the user before dispatch.

## Dispatch

- One child unless independent tasks justify two; cap concurrency at two.
- Give the child the outcome, constraints, code state, checks already run, and the deliverable, as pointers.
- State the reason, model, and effort in one line at dispatch.
- The parent checks the child's results, owns final verification, and releases finished workers. Delegation never authorizes publishing, merging, deployment, or live-data changes.
