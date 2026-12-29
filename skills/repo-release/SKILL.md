---
name: repo-release
description: 'General repository releases, Git tags, GitHub Releases and optional npm publishing. Use only when explicitly invoked as $aiskills:repo-release, $repo-release, /repo-release or by name. For native Titanium modules, stop and recommend ti-module-release.'
---

# Repository release

Publish a repository only through an explicit, reviewable authorization sequence.

## Invocation boundary

This is an explicit-only skill.

- Proceed only when the user's current request names `$aiskills:repo-release`, `$repo-release`, `/repo-release`, or the `repo-release` skill itself.
- A generic request that merely discusses releases, versions, tags, publishing, or a repository that looks ready is not an invocation. Stop and tell the user how to invoke the skill.
- Invoking the skill authorizes read-only analysis and a release plan. It does not authorize commits, tags, pushes, package publication, GitHub releases, merges, or pull requests.
- Accept an optional `patch`, `minor`, or `major` override from the invocation. Otherwise infer the bump from the repository changes.

## Check the release target first

Before choosing a version, planning commits or resuming a publication, inspect the requested project root for `android/manifest`, `ios/manifest` or `iphone/manifest`. A Titanium module manifest declares `moduleid`, `platform` and `version`. One platform is enough. Check this even when `package.json` exists.

For a native Titanium module, identify the module and platforms, explain that the TiTools workflow builds and verifies the installable ZIPs, recommend `$titools:ti-module-release` (short form `$ti-module-release`, Claude Code `/ti-module-release`) and stop. Preserve the requested platform, bump or review-only scope in the suggestion. Never invoke another skill implicitly or start a generic release for that module.

A Titanium app with `tiapp.xml`, installed dependencies under `modules/` or a mention in documentation alone does not qualify. In a monorepo, check the requested package and clarify an ambiguous target before proceeding.

## Required workflow

1. Start with [inspection](references/workflow.md#inspect-without-changing-state) and [recovery](references/recovery.md). A review ends with findings. Resolve paths relative to this skill.
2. For new work use [versioning](references/versioning.md). For any release follow [publication preflight](references/publication.md#before-confirmation) and [present one plan](references/workflow.md#present-one-plan-and-stop) with the exact public text. Stop for explicit approval before changing files or external state.
3. After approval [execute](references/workflow.md#execute-only-approved-work) only missing approved actions and [verify all triggered channels](references/publication.md#execution-and-verification). For npm see [the verifier](references/publication.md#npm-verification).

Respect stricter repository gates, visibility rules and synchronized version files.
