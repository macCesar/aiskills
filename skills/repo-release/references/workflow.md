# Repository release workflow

## Inspect without changing state

Apply the [release target check](../SKILL.md#check-the-release-target-first) before recovery or version detection. Stop for native Titanium module ZIPs and recommend `$titools:ti-module-release`.

Use the user's language for the conversation and follow language switches. If unclear, use the README language, then English. Write all project artifacts in the language of the README prose unless overridden. Break ties using CHANGELOG and recent commit subjects. Flag an English fallback if still unclear.

Read project instructions, release requirements and current status. Use the existing checkout. Inspect `git status --porcelain -uall`, staged and unstaged diffs, untracked contents, branch, HEAD, remote URLs, default branch and local/remote reachability. Stop on conflicts or a merge or rebase in progress. Defer even fetches, builds and generated files until approval.

Inspect recent conventions, `git describe --tags --abbrev=0` and commits since the relevant release (full history if untagged). Apply [recovery](recovery.md) **before** inferring any bump. Keep a partial release separate from new work. With no recovery, no pending files and no commits to ship, report “Nothing to release” and stop.

For a readiness review, report evidence, unknowns and blockers only. Use [versioning](versioning.md) for version questions and the preflight in [publication](publication.md) for delivery questions. Never turn a review into execution.

## Prepare a new release

- Group pending changes by intent, including new files. Use the project's conventional subjects (feat, fix, docs, refactor, perf, style, test, build, ci or chore). Group lockfiles with their manifests and standalone lockfile changes with release metadata. Explain mixed-intent files and propose a combined commit or reviewed split. Preserve unrelated work and the index.
- Exclude secrets, local environment files, editor debris, stray root screenshots and unrelated binaries. List exclusions without exposing contents. Keep intentional assets. With a clean tree, omit semantic commits.
- Follow [versioning](versioning.md) for primary and secondary manifests, registry conflicts, overrides and CHANGELOG strategy. Cover both committed and pending work once. Preserve existing Unreleased bullets, append missing changes and leave a fresh empty Unreleased heading. Otherwise insert above the latest entry. Use `## [X.Y.Z] - YYYY-MM-DD` with today's date, the project's formatting and only applicable sections (Added, Fixed, Changed, Removed). If no changelog is tracked, use the proposed notes only unless creation is approved.
- Compare each change with README coverage of commands, flags, skills, public APIs, hooks, configuration, install paths, channels, platforms and breaking behavior. Propose missing documentation and current version references including badges and install snippets. Preserve historical versions and valid examples. Keep these release edits with the bump.
- Check whether `docs/project/status.md` exists and how it is tracked. Include an existing log in the plan, specifying whether a separate post-release commit and push are allowed. Never create a log here.

## Present one plan and stop

For both recovery and new work follow [publication preflight](publication.md#before-confirmation). For recovery show completed evidence and only the missing actions. For new work lead with old and new versions, bump reason, branch and destination. List warnings and exclusions, number the proposed commits with paths, show the full changelog once and identify any reused public body. Give the release subject (normally `chore(release): vX.Y.Z`), exact tag and annotation, targets and triggered publications. When a public npm package lacks automation, mention manual publication requirements and trusted publishing via `npm-supply-chain` if available. Do not set it up implicitly.

Default to the current branch. If it differs from the primary branch, offer `merge` (fast-forward only) or `PR` with the exact proposed title and body. If integration must precede publication, make this dependency explicit. Never assume a PR was merged.

Ask for explicit confirmation and stop. A clear yes authorizes the shown plan. An offered `merge` or `PR` confirmation also selects that option. Follow the private tag rule in publication preflight. Questions, ambiguous replies and silence give no permission. For requested revisions, show the amended plan and obtain approval for changed actions. Avoid narrating individual steps. Give brief updates during long waits or when a blocker changes the outcome.

## Execute only approved work

1. Recheck the approved base, branch, remote, staged paths and files. Stop affected work on drift. For recovery skip every completed phase. For new work stage explicit paths per group, inspect the staged diff and commit each approved subject. Never sweep the entire tree or include unrelated staged content. Resolve hook failures without bypassing hooks or signing requirements.
2. Apply [versioning](versioning.md), changelog and README edits. Run the pre-commit checks in [execution and verification](publication.md#execution-and-verification) step 1 before committing metadata together. Skip empty commits. Record the final SHA and build required artifacts from it. Compare names, contents and hashes with the approved plan before pushing.
3. Follow the approved dependency order and publication checks. Normally push only the approved branch, then its exact tag, then create the release if assigned to this agent. Without a remote stop at approved local commits. Never force-push, amend possibly published commits or delete tags or branches.
4. Only for an approved fast-forward merge, fetch origin, switch to the primary branch, pull with `--ff-only`, merge the approved branch with `--ff-only`, push and stay on the primary branch. On divergence stop integration without rebasing or forcing. For PR mode check for an existing PR before `gh pr create --base "$BASE" --head "$BRANCH" --title "$TITLE" --body-file "$BODY"`. Stay on the feature branch and report the URL. Verify already triggered channels even if integration fails.
5. Complete all publication checks. For an existing status log follow `session-log` closing guidance if installed. Record verified SHA, tag, workflow outcome and served versions even when the convention is unavailable. Keep private notes private. Only commit and push tracked notes separately after verification if approved. Keep the release tag on the shipped commit.
6. Report the URL, version, commit count, branch, short SHA and any integration, outstanding paths or pending channels concisely. Include failed run URLs. Never report a pending delivery as successful.
