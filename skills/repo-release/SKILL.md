---
name: repo-release
description: 'Use only when the user explicitly invokes `$repo-release`, `/repo-release`, or asks to use the repo-release skill by name. Never activate merely because work appears ready or the user discusses releases. Handles the full repository release workflow: semantic commits, semver, CHANGELOG and README updates, confirmation, push, tag, GitHub release, and publication verification.'
---

# Repository release

Publish a repository only through an explicit, reviewable authorization sequence.

## Invocation boundary

This is an explicit-only skill.

- Proceed only when the user's current request names `$repo-release`, `/repo-release`, or the `repo-release` skill itself or its temporary explicit alias `release`.
- A generic request that merely discusses releases, versions, tags, publishing, or a repository that looks ready is not an invocation. Stop and tell the user how to invoke the skill.
- Invoking the skill authorizes read-only analysis and a release plan. It does not authorize commits, tags, pushes, package publication, GitHub releases, merges, or pull requests.
- Accept an optional `patch`, `minor`, or `major` override from the invocation. Otherwise infer the bump from the repository changes.

## Required workflow

1. Start with [inspection](references/workflow.md#inspect-without-changing-state) and [recovery](references/recovery.md). A review ends with findings. Resolve paths relative to this skill.
2. For new work use [versioning](references/versioning.md). For any release follow [publication preflight](references/publication.md#before-confirmation) and [present one plan](references/workflow.md#present-one-plan-and-stop) with the exact public text. Stop for explicit approval before changing files or external state.
3. After approval [execute](references/workflow.md#execute-only-approved-work) only missing approved actions and [verify all triggered channels](references/publication.md#execution-and-verification). For npm see [the verifier](references/publication.md#npm-verification).

Respect stricter repository gates, visibility rules and synchronized version files. For a native Titanium module requiring platform ZIPs, explain the separate `module-release` invocation. Never invoke another release skill implicitly.
