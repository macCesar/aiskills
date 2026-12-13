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

1. Read [workflow](references/workflow.md), [versioning](references/versioning.md), [publication](references/publication.md) and [recovery](references/recovery.md) completely. Resolve paths from this directory.
2. Follow Steps 0–4 in order. Check for recovery before computing a new version. A review only reports findings. For a release, present one plan including exact public text and stop.
3. Wait for explicit approval of that plan before modifying files or external state. Follow Step 5 for new work or only the missing approved phases for recovery. Verify all triggered channels.

Respect stricter repository gates, visibility rules and synchronized version files. For a native Titanium module requiring platform ZIPs, explain the separate `module-release` invocation. Never invoke another release skill implicitly.
