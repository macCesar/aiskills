# CLAUDE.md — aiskills

Project-specific instructions for Claude Code sessions working on this repo. These rules travel with the repo via git, unlike machine-local `~/.claude/projects/` memory which is lost when the repo is cloned elsewhere.

## Project state

- `docs/project/requirements.md` — what the system must do
- `docs/project/context.md` — architecture, and the parity contract with TiTools
- `docs/project/status.md` — where the work stands right now

Read `status.md` when resuming work. Do not import it at startup: it changes constantly, and loading it invalidates the cached prefix behind it.

## What aiskills is

- An npm CLI (`@maccesar/aiskills`) + Claude Code plugin marketplace that ships 16 general-purpose AI coding assistant skills (app-compliance, articulos-de-blog, audit-codebase, handoff, humaniza, laravel-security-sweep, npm-supply-chain, refactoring-ui, repo-release, seo-launch, session-log, stitch-showcase, store-listing-optimization, store-screenshots, technical-demo-videos, vscode-extension-dev). `repo-release` is explicit-only because it can commit, tag, push, and publish; `handoff` is explicit-only because it writes a file meant for one session.
- Distribution channels:
  - **npm**: `npm install -g @maccesar/aiskills` then `aiskills install` (works with Claude Code, Gemini CLI, Codex CLI).
  - **Claude Code plugin marketplace**: `/plugin marketplace add macCesar/aiskills` then `/plugin install aiskills@maccesar-aiskills` (Claude Code only).
- Architecture: ESM modules under `lib/`, commands in `lib/commands/`, CLI entry in `bin/aiskills.js`, skills live in `skills/<name>/SKILL.md` with optional `references/`, `assets/`, `scripts/`, and product UI policy under `agents/`.

## Release checklist (mandatory)

First satisfy the shared engine parity gate in AGENTS.md for affected core changes. Do not prepare or publish an affected release with an incomplete sibling port.

Every release that ships code or skill changes must bump **BOTH** version files and keep them in sync:

1. Code + tests green.
2. Update `CHANGELOG.md` with the new version entry.
3. Bump `package.json` → `"version"`.
4. Bump `.claude-plugin/plugin.json` → `"version"` to the **same number**.
5. Single commit including both bumps.
6. Tag `vX.Y.Z` pointing at that commit.
7. Push `main` + push the tag.
8. Nothing by hand — pushing the tag triggers `.github/workflows/publish.yml`, which publishes to npm over trusted publishing (OIDC).

The bundled explicit-only `repo-release` skill automates 2–7 end-to-end, and step 8 then happens on its own once the tag lands. There is no `npm publish` to run and no token stored anywhere: the workflow mints a short-lived OIDC credential that npm verifies against the trusted publisher registered for this package, and npm attaches provenance to the publish as a result. That registration names the workflow by filename, so renaming `publish.yml` breaks publishing until the trusted publisher on npmjs.com is updated to match.

Publishing by hand still works as a fallback, but it is interactive: since December 2025 `npm login` issues a two-hour session rather than a long-lived token, and each `npm publish` then needs a fresh OTP.

### Why both bumps matter

Claude Code caches marketplace-installed plugins in `~/.claude/plugins/cache/`. It compares the `version` field in `plugin.json` to decide whether to invalidate the cache. **If the code changes but `plugin.json` version does not, marketplace users keep the stale cached code** even after you push to GitHub.

Anthropic's exact wording: *"If you change your plugin's code but don't bump the version in `plugin.json`, your plugin's existing users won't see your changes due to caching."*

### Precedent (do not repeat)

The sibling repo TiTools shipped v2.6.0 with `plugin.json` frozen at `3.0.0` (pre-existing value from a feature branch). npm published 2.6.0 but the marketplace announced 3.0.0. Had to sync manually and amend the release. Both repos share the same `lib/` and the same release mechanics, so the rule applies identically here: **always sync before the release commit**.

### How a release propagates to each install channel (verified 2026-07-13, v1.15.0)

`npm publish` is **not** the whole story. A release reaches users through two independent channels, and `npm publish` only feeds one of them. Confirmed empirically when shipping `audit-codebase`:

- **npm channel** (`~/.agents/skills/`) — used by Gemini CLI, Codex CLI, and Claude Code via symlink. Updated by `npm update -g @maccesar/aiskills` (for end users) then **one** of `aiskills update` / `aiskills install` (not both — `update` already re-syncs skills). The maintainer's own CLI is `npm link`-ed to this repo: the first `aiskills install` symlinks each canonical skill directory to the checkout, so later edits and new references are visible immediately without another install. `npm publish` only refreshes other users.
- **Marketplace channel** (`~/.claude/plugins/cache/maccesar-aiskills/`) — used by Claude Code plugin installs (`aiskills:<skill>` prefix). **`npm publish` does nothing here.** It updates only inside Claude Code.

Marketplace channel facts (not in Anthropic's docs — confirmed by inspecting the cache):

- **Third-party marketplaces do NOT auto-update by default** (only official Anthropic ones do). So a release does *not* appear "tomorrow" on its own. Enable auto-update once via `/plugin` → Marketplaces → `maccesar-aiskills` → Enable auto-update, or refresh manually every release.
- The refresh command is **`/plugin marketplace update maccesar-aiskills`** (does the `git pull`), then **`/reload-plugins`** to apply in the live session. There is **no** `/plugin update <plugin>` command.
- The `source` in `marketplace.json` is `{github, repo}` with **no pinned version**, so the update tracks the **default-branch HEAD**, not the latest git tag. It moves to whatever `plugin.json` says at HEAD and **ignores the numeric version of the stale cache** — e.g. a leftover `2.0.0/` cache did not block moving to `1.15.0/`. (This is why the `plugin.json` bump still matters for *end users* whose cache compares versions, but the maintainer's `/plugin marketplace update` always jumps to HEAD.)
- **Duplicate-symlink cleanup:** while a new skill exists only on npm (not yet in the marketplace cache), `aiskills install` creates a `~/.claude/skills/<skill>` symlink so Claude Code sees it. Once the marketplace cache catches up (after `/plugin marketplace update`) and the user re-runs `aiskills install`, the CLI detects the marketplace now provides it and **removes that symlink** to avoid the "skill conflict" duplicate — leaving it marketplace-only, like the other skills.

**The maintainer does not use the marketplace channel — do not recommend refreshing it after a release.** Both `@maccesar/aiskills` and `@maccesar/titools` are `npm link`-ed to their checkouts, `~/.agents/skills/<skill>` are symlinks into `skills/`, and there is no `maccesar-*` entry in `~/.claude/plugins/cache/` (verified 2026-09-14). Edits are live the moment they are saved; the only step the maintainer runs is `aiskills update`, which adds symlinks for new skills. The marketplace facts above are for end users. Precedent: after v1.25.0 and v1.26.0 the closing message told him to run `/plugin marketplace update` → `aiskills install` → `/reload-plugins`, copied from the old version of this line; his answer: *«SIEMPRE me recomiendas actualizar el SKILL a través del Market Place.. PERO sabes perfectamente que tengo `npm link`»*.

## Code conventions

### Claude Code hooks format in `settings.json`

If a hook is added in the future, hooks must use the nested format:

```json
{
  "hooks": [
    { "type": "command", "command": "bash ${CLAUDE_PLUGIN_ROOT}/hooks/session-start.sh" }
  ]
}
```

NOT the flat `{ "command": "...", "timeout": 30000 }` format. The flat form causes a settings validation error on session start (caused TiTools's v2.4.0 → v2.4.1 hotfix; same `lib/`, same rule).

### `ora` spinner + child processes

When wrapping a shell command with `ora`, always use the async form:

```js
import { promisify } from 'node:util';
import { execFile } from 'node:child_process';
const run = promisify(execFile);
await run('npm', ['update', '-g', ...]);
```

Never `execFileSync` — it blocks the Node.js event loop, freezing the spinner animation (static dot instead of spinning). Same root cause as TiTools's v2.4.2 hotfix.

## Skill patterns

### Documentation-grounded skill template

`refactoring-ui` and `vscode-extension-dev` follow the same structural template — both are advisory skills that ground their answers in a body of external documentation (a book, an API reference). When adding a new skill of this kind, copy the structure below instead of reinventing it. If you change the contract here, update both existing skills to match.

The template, in `SKILL.md`:

1. **Step 1 — Open the relevant reference files**: a `| Task involves | Required reading |` table that routes each topic to a specific `references/<file>.md`. Keep one topic per row, granular enough that a typical question loads one reference, not the whole set.
2. **Step 2 — Output contract**: every cited rule, value, API, or behavior carries `[source: references/<file>.md]` inline. State the reason in the same shared wording all three skills use — a cited value and a remembered one look identical once written, so the citation is the only thing that tells them apart — then show one literal example. The reason is not decoration: an instruction whose purpose the model understands survives the cases the rule never anticipated, which a bare imperative does not.
3. **Step 3 — FROM_MEMORY fallback**: if the model answers without having read the reference that backs the claim, it must prepend `FROM_MEMORY (unverified):` to that claim. Do not hide it.
4. **Banned behaviors**: a short bullet list of things the skill must never do (invent values not in references, reproduce source prose verbatim, mix in unrelated doctrines, mark answer complete without listing read references). Give each one its half-sentence of *why*: an instruction the model understands the reason for survives situations the list never anticipated, and a bare prohibition doesn't.
5. **Anti-Patterns**: a table or bullet list of common mistakes in the domain. **Each anti-pattern should cite `[source: references/<file>.md]`** — same contract Step 2 enforces on responses.

Two things the template deliberately leaves out, because both were in these skills and both were dead weight:

- **No `## When to use` section in the body.** Anthropic's skill-creator is explicit that all trigger information belongs in the frontmatter `description`, which is what Claude actually reads when deciding to invoke a skill. A body section repeating it only loads *after* the decision is made — it can't affect triggering and it costs context every time.
- **One references table, not two.** The Step 1 routing table is the table. A second "Reference Files" listing at the bottom drifts out of sync with it and, in `vscode-extension-dev`, was 15 duplicated lines.

Existing instances:

- `skills/refactoring-ui/SKILL.md` — grounded in *Refactoring UI* by Adam Wathan & Steve Schoger
- `skills/vscode-extension-dev/SKILL.md` — grounded in https://code.visualstudio.com/api

If a third advisory skill arrives, copy from one of these and keep the contract identical so users get the same answer shape across skills.

## Parallel project: `TiTools`

`@maccesar/titools` lives at `~/Developer/openSource/TiTools`. The two repos are the **same tool shipped twice with different payloads**: same CLI (`install`, `update`, `auto-update`, `status`, `doctor`, `list`, `remove`), same `~/.agents/skills/` layout, same symlink mirrors, same marketplace-plugin detection, same release mechanics. What differs is the content — the skills each ships (TiTools: 9 Titanium skills; here: 14 general-purpose) and TiTools' three Titanium-specific slash commands (`ti-check`, `ti-new-screen`, `ti-audit`).

**A change to shared machinery belongs in both repos, in the same session.** Port the *behavior*, not the bytes — names and paths are supposed to differ.

`docs/project/context.md` § "Sibling project" carries the full contract: the table of what legitimately diverges (TiTools additionally has the `ti-pro` agent, the Knowledge Index / `sync`, and a `tiapp.xml` SessionStart hook — this repo has none of those), plus a measured per-file comparison. Read it before assuming two files should match.

### Private auditor parity

Follow the mandatory private auditor parity rule in AGENTS.md for changes from either project. Keep both physical copies synchronized in the same session, verify them independently and prohibit cross-project symlinks.

### Required engine parity check

Follow `AGENTS.md` § "Shared engine parity — mandatory completion gate" before
engine edits and before completion or release. Compare BOTH implementations,
port behavior AND regression tests, verify each repo independently, and record
corresponding paths/check results/exceptions in each status file. An unported or
unverified shared change is incomplete and blocks the affected release. This
applies to test-only and shared release/documentation changes too. Do not treat
one green suite, a prior note, or a product label as proof of parity. Preserve
separate release authorization and each repo's private-file tracking policy.

### Long-term direction

User intends to eventually merge TiTools + aiskills into a single CLI with skill categories (e.g. `aiskills install --only ti`, `--only ui`). Maintaining two near-duplicate codebases is a known tax. When that consolidation happens, the marketplace would either become one plugin with all skills or multiple plugins under one marketplace manifest.

## Testing

Tests live under `test/` using Node's built-in test runner (`node:test`):

```bash
npm test                            # all suites
node --test test/manifest.test.js   # single file
```

**Keep test files flat in `test/`.** The `test` script is `node --test test/*.test.js` — npm runs scripts through `sh`, where `**` collapses to a single `*`, so the original `test/**/*.test.js` pattern looked in `test/<subdir>/` and matched nothing. `npm test` reported `1..0` and passed for months while testing nothing. A file in a subdirectory would be silently skipped the same way.

`test/manifest.test.js` guards the wiring between the repo's contents and the files that declare them: skills present on disk but missing from `lib/config.js:SKILLS` (which happened to `session-log` — the skill shipped in the repo and the CLI never installed it), orphaned command files, frontmatter whose `name` disagrees with its directory, `references/*.md` pointers that resolve to nothing, and `package.json` / `plugin.json` versions drifting apart (the TiTools failure documented above). When adding a skill or command, this suite is what tells you the registration was actually done.

Add tests whenever a new command or skill-scripted behavior ships. Skills that include executable scripts should have tests covering: frontmatter validity, CLI help output, argument validation, shell syntax of any bash scripts.

## Files worth knowing

- `lib/config.js:SKILLS` — hardcoded list of which skills to install. Keep in sync when adding/removing a skill.
- `lib/config.js:LEGACY_SKILLS` — skills to actively remove during updates/uninstall. Use this when deprecating a skill so existing users get it cleaned up on their next `aiskills update`.
- `lib/config.js:COMMANDS` — slash commands installed to `~/.claude/commands/` (Claude Code only). Keep in sync when adding/removing a command file in `commands/`.
- `lib/config.js:LEGACY_COMMANDS` — commands to actively remove on update/uninstall.
- `lib/utils.js` — shared helpers used by every command in `lib/commands/`.
