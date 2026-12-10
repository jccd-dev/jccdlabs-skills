# JCCDLabs Skills

![JCCDLabs Skills: chibi versions of Rimuru and his companions, one per skill](assets/banner.jpg)

Fourteen skills for designing, planning, building, investigating, reviewing, verifying, optimizing, and shipping code through pull requests. The names come from Rimuru's companions in *That Time I Got Reincarnated as a Slime*.

## Install

You need Node.js. Preview the collection:

```sh
npx skills add jccd-dev/jccdlabs-skills --list
```

Install interactively, or install all fourteen for Codex, Claude Code, and OpenCode in the current project:

```sh
npx skills add jccd-dev/jccdlabs-skills
npx skills add jccd-dev/jccdlabs-skills --skill '*' -a codex -a claude-code -a opencode
```

Add `-g` to install for every project. Update or remove with the same CLI:

```sh
npx skills update -g
npx skills remove jccd-dev/jccdlabs-skills
```

The collection also installs as a plugin. Pick one route per host, or you get duplicate skills:

```sh
claude plugin marketplace add jccd-dev/jccdlabs-skills
claude plugin install jccdlabs-skills@jccdlabs-skills

codex plugin marketplace add jccd-dev/jccdlabs-skills
codex plugin add jccdlabs-skills@jccdlabs-skills
```

## Skills

Ask for a skill by name in plain text, such as "Use Kurobe to fix this." Rimuru picks the workflow when you're unsure. See the [usage guide](GUIDE.md) for example prompts, and run great-sage-setup once per repository to set models and plan folders in `.slime/config.md`.

| Skill | Job |
| --- | --- |
| [rimuru-coordinator](skills/rimuru-coordinator/SKILL.md) | Choose and coordinate the workflow |
| [benimaru-planner](skills/benimaru-planner/SKILL.md) | Scope a change and prepare a plan |
| [kurobe-implementer](skills/kurobe-implementer/SKILL.md) | Build or fix the smallest complete change |
| [soei-investigator](skills/soei-investigator/SKILL.md) | Find a failure's cause from evidence |
| [hakuro-reviewer](skills/hakuro-reviewer/SKILL.md) | Find defects and unneeded code in a change |
| [ranga-verifier](skills/ranga-verifier/SKILL.md) | Prove requested behavior |
| [shuna-test-triage](skills/shuna-test-triage/SKILL.md) | Choose meaningful test coverage |
| [kaijin-verification-builder](skills/kaijin-verification-builder/SKILL.md) | Write a reusable verification procedure |
| [geld-optimizer](skills/geld-optimizer/SKILL.md) | Make working code faster or smaller, with measured proof |
| [dold-designer](skills/dold-designer/SKILL.md) | Grilling interview, three direction specs a design skill builds, then a design system before the build |
| [shion-pr](skills/shion-pr/SKILL.md) | File, check, and review pull requests |
| [gobta-shipper](skills/gobta-shipper/SKILL.md) | Ship a change to a PR ready to merge |
| [octagram-council](skills/octagram-council/SKILL.md) | Have one or more models score and improve work |
| [great-sage-setup](skills/great-sage-setup/SKILL.md) | Write a repository's `.slime/config.md` |

Release notes are on the [GitHub releases page](https://github.com/jccd-dev/jccdlabs-skills/releases).

MIT licensed. The character names are fan references; this project is unaffiliated with the series.
