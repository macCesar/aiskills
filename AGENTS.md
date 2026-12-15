# AGENTS.md

Guidance for AI agents — **Claude Code, Gemini CLI, Codex / OpenAI Codex CLI, GitHub Copilot CLI, and any other LLM-driven coding assistant** — working **inside** this repository.

If you are an agent invoked by a user to *use* a skill (e.g. "humanize this text", "review my UI"), read the relevant `skills/<name>/SKILL.md` directly and follow it — not this file.

## Project state

- `docs/project/requirements.md` — what the system must do
- `docs/project/context.md` — architecture, and the parity contract with TiTools
- `docs/project/status.md` — where the work stands right now

Read `status.md` when resuming work. Do not import it at startup: it changes constantly, and loading it invalidates the cached prefix behind it.

## What this repo is

aiskills ships two things from a single source:

1. **An npm CLI** (`@maccesar/aiskills`) that installs and updates general-purpose AI coding assistant skills into `~/.agents/skills/` (universal) plus mirror symlinks for Claude Code. Gemini CLI and Codex CLI read the universal path directly.
2. **A Claude Code plugin marketplace** (`aiskills@maccesar-aiskills`) that exposes the same skill content as a plugin via `/plugin marketplace add macCesar/aiskills`.

Skills conform to the [agentskills.io specification](https://agentskills.io/specification) so any compatible agent can load them. The CLI itself is ESM Node.js with Commander.js and `ora` spinners.

Sibling project: **`@maccesar/titools`** at `~/Developer/openSource/TiTools` — the same tool shipped twice with different payloads. Same CLI, same install paths, same plugin detection, same release mechanics; what differs is the skills each ships (9 Titanium ones there, 11 general-purpose here) and TiTools' slash commands. TiTools additionally carries the `ti-pro` agent, the Knowledge Index (`titools sync`) and a `tiapp.xml` SessionStart hook.

**When you change shared machinery, port it there in the same session.** The full contract, including the table of what legitimately diverges and a measured per-file comparison, is in [docs/project/context.md](docs/project/context.md) § "Sibling project".

## Shared engine parity — mandatory completion gate

TiTools and AISkills share one CLI engine with different product payloads.
This is a delivery requirement, not a suggestion to consider the sibling later.
It applies in both directions, including fixes, refactors and test-only changes.

**Scope:** CLI entry points, shared `lib/` and `lib/commands/` behavior, prompts,
installation/copy/symlink/cleanup, cache and auto-update, marketplace detection,
common hooks, package/manifest validation, shared regression tests and release
mechanics. A change to tests or documentation for shared behavior still counts.
A product-specific catalog change does not exempt a shared helper changed with it.

Before changing the engine:

1. Locate both sibling checkouts (`../TiTools` and `../AISkills`). Read each repo's instructions,
   current status and parity contract; inspect each working tree. Preserve
   unrelated edits. Do not infer synchronization from a past session note.
2. Identify the corresponding behavior and regression tests in the sibling.
   Compare implementation, callers and observable behavior before choosing a
   direction. Either repo may contain the correction the other needs.

Before declaring the work complete, preparing a release or publishing:

3. Review every changed shared file/hunk and port the behavior AND its relevant
   regression coverage in the same session. Include CLI-facing help, configuration
   names, package wiring and publishing guidance when affected. Adapt product
   names and payloads; do not blindly copy whole files.
4. Run the focused checks independently in BOTH repos and lint the changed code.
   Use isolated homes and deterministic fixtures for installer/updater/remover
   tests. A passing suite in one repo is not evidence for the other. Expand tests
   only for a concrete affected dependency or a mandatory release requirement.
5. Record evidence in each repo's existing `docs/project/status.md`: changed
   behavior, corresponding paths in BOTH repos, checks/results for EACH repo,
   and any exception with its technical reason. If already equivalent, record
   the inspected paths and verification; "already synchronized" alone is not
   evidence. Keep stable product exceptions in `context.md`.
6. Report parity as **verified**, **product-specific exception**, or **incomplete**.
   Only verified behavior and justified product exceptions satisfy this gate.
   Missing sibling access, an unported test or failed verification means the
   shared task remains incomplete: continue safe work and report the concrete
   blocker. Do not silently defer the port, claim completion, or ship the affected
   release. Request information only when it is genuinely unavailable.

Legitimate product boundaries include catalogs/legacy names, Titanium skills and
commands, `ti-pro`, `tiapp.xml` detection, Knowledge Index/sync, and dependencies
required only by a product's assets. Tests for those capabilities stay with that
product; shared test infrastructure and equivalent core cases must still match.
New exceptions require a technical explanation, not a label invented to avoid a port.

This gate does not authorize commits, pushes, tags, releases or history changes.
Keep each repo's version/release state and private-file tracking policy intact.
Do not force-add ignored instructions or session evidence to prove compliance.

## Layout

```
.
├── README.md             # human-facing index
├── AGENTS.md             # this file (agent-agnostic guidance)
├── CLAUDE.md             # Claude Code-specific notes (release checklist, code conventions)
├── CHANGELOG.md
├── package.json          # npm publish manifest
├── .claude-plugin/
│   └── plugin.json       # Claude Code plugin manifest (version must match package.json)
├── bin/
│   └── aiskills.js       # CLI entry point
├── lib/                  # CLI source (ESM)
│   ├── commands/         # one file per CLI subcommand
│   ├── config.js         # SKILLS, COMMANDS lists, paths, platforms
│   ├── cleanup.js        # legacy artifact removal on update/uninstall
│   ├── utils.js          # helpers
│   └── platform.js
└── skills/
    └── <skill-name>/
        ├── SKILL.md      # required: skill entry point
        ├── references/   # optional: deep references
        └── assets/       # optional: scripts, templates
```

One skill per folder under `skills/`. The folder name **must** equal the `name:` field in the skill's YAML frontmatter (kebab-case, letters/digits/hyphens only).

## Mandatory parity for the private maintainer auditor

Keep independent physical copies of the private skill auditor in AISkills and TiTools. Each local agent entry must resolve inside its own checkout. Never link these projects to each other. Before editing either auditor, inspect both copies and run its `scripts/check-parity.py` with Python 3. Reconcile existing differences without losing independent edits. Port every auditor change in either direction in the same session, including additions, removals, scripts, tests, references and evaluations. Run affected checks and the parity checker from both roots before declaring completion. A missing sibling or any remaining difference means incomplete parity. Preserve Git and npm exclusions. Keep project-specific reports outside the shared auditor.

## Skill acceptance before handoff

For every new or updated skill, apply the local maintainer auditor when available. Record the scope, evidence, remaining gaps and verdict privately. A read-only review stays read-only. For reference skills map the declared source revision to the skill and check the reverse direction, including unchanged material, exceptions and examples. For workflows test the promised result, a failure and recovery, permissions and side effects. Apply both checks to mixed skills. Use an independent consumer scenario, check links and packaging, and review removed content. Passing metadata or script tests alone cannot establish completeness. Report partial coverage whenever evidence is missing. Keep private skills and audit records outside public catalogs and packages.

## Skill format

Every `SKILL.md` starts with YAML frontmatter:

```markdown
---
name: <kebab-case-name>
description: Use when <triggering conditions, symptoms, file markers>. ~500 chars or less.
---

# <Skill title>

## Overview
What it is. Core principle in 1-2 sentences.

## When to use
Bullet triggers + when NOT to use.

## Workflow / Steps
...
```

Rules:

- **Frontmatter total ≤ 1024 chars.** See [agentskills.io/specification](https://agentskills.io/specification).
- `description` describes **when to use** the skill — concrete triggers, error messages, user requests — *not* a summary of the workflow. Future agents read the description to decide whether to load the full skill; a workflow summary may cause them to follow the summary instead of the skill.
- Start the description with `Use when…` (third person). For Spanish-targeted skills, `Úsalo cuando…` is the equivalent form.
- If the description contains `:` characters, wrap it in single or double quotes so YAML strict parsers don't interpret mid-line colons as nested mappings.
- Set `metadata.internal: true` on skills meant for maintainers only — that hides them from public skill-installer menus.

### Required workflow pattern (recommended for non-trivial skills)

For skills with multiple reference files, add an explicit "Required workflow" section near the top of `SKILL.md` so the agent must:

1. **Open the relevant reference files** before responding — provide a task → reference table.
2. **Cite sources** in every claim using `[source: references/<file>.md]` format.
3. **Flag unverified claims** with `FROM_MEMORY (unverified):` prefix when the agent answers without consulting a reference.

This output contract makes non-compliance visible in the agent's response and is the strongest mitigation against agents answering from training data instead of from the skill. See `skills/refactoring-ui/SKILL.md` and `skills/vscode-extension-dev/SKILL.md` for concrete examples.

## Design principles for skills

- **Concrete file paths, commands, and API names.** Reference real files (`package.json`, `tsconfig.json`, `.vscodeignore`), real CLI invocations (`vsce publish`, `npx yo code`), and real API symbols (`vscode.window.createTreeView`, `context.secrets`). Avoid pseudo-code that the agent will need to invent details for.
- **Tool / SDK neutral within scope.** Skills target a domain broadly (UI design, VS Code extensions, text humanization) — avoid hard-coding one third-party library or vendor inside triggers and examples unless the skill is explicitly about that library.
- **Verify before claiming success.** A green build / passing test / rendered output is the proof, not the agent's assertion.
- **Define explicit hand-back conditions.** State when the agent should stop and ask the human (e.g. *"after 2-3 failed bundle attempts"*, *"when the user needs to make a subjective tone call"*).
- **No backwards-compat noise.** Move version history out of `SKILL.md` into `references/version-history.md` or `CHANGELOG.md` so the entry point stays focused on current behavior.

## CLI code conventions

### ESM modules

All `lib/` files are ESM. No CommonJS. Imports use `import { foo } from './bar.js'` with the `.js` extension explicit.

### Spinners + child processes

When wrapping a shell command with `ora`, **always use the async form** of `execFile`:

```js
import { promisify } from 'node:util';
import { execFile } from 'node:child_process';
const run = promisify(execFile);
await run('npm', ['update', '-g', '@maccesar/aiskills']);
```

Never `execFileSync` — it blocks the Node.js event loop, freezing the spinner animation. This is the same lesson TiTools learned in its v2.4.2 hotfix; since both repos share the same `lib/` infrastructure, the rule applies identically here.

### Claude Code hook format

If a hook is added in the future, in `settings.json` it must use the nested form:

```json
{
  "hooks": [
    { "type": "command", "command": "bash ${CLAUDE_PLUGIN_ROOT}/hooks/session-start.sh" }
  ]
}
```

NOT the flat `{ "command": "...", "timeout": 30000 }` form. The flat form triggers a settings validation error on session start.

### Files worth knowing

- `lib/config.js:SKILLS` — hardcoded list of which skills to install. Update when adding/removing a skill.
- `lib/config.js:LEGACY_SKILLS` — skills to actively remove during `update`/`uninstall`. Use when deprecating a skill so existing users get a clean migration.
- `lib/config.js:COMMANDS` — slash commands copied to `~/.claude/commands/` on install (Claude Code only). Update when adding/removing a slash command.
- `lib/config.js:LEGACY_COMMANDS` — commands to actively remove during `update`/`uninstall`.

## Tests

Tests live under `test/` using Node's built-in test runner (`node:test`):

```bash
npm test                        # all suites
node --test test/list.test.js   # single file
```

Add tests whenever a new command or skill-scripted behavior ships. Skills with executable scripts should have tests covering: frontmatter validity, CLI help output, argument validation, shell syntax of any bash scripts.

## Release checklist (mandatory)

Keep deprecated skill aliases through all patch and minor releases, with no expiration date. Remove them in the next major release that new functionality or new skills independently justify. Never choose a major version to retire an alias. See [Release skill aliases](docs/project/context.md#release-skill-aliases) for the migration procedure.

Before preparing or publishing a release, satisfy [the shared engine parity gate](#shared-engine-parity--mandatory-completion-gate) for every affected core change; an incomplete sibling port blocks the affected release.

Every release that ships code or skill changes must bump **BOTH** version files and keep them in sync. Anthropic's marketplace caches plugins by `version` in `plugin.json`; if code changes without the bump, marketplace users keep stale code.

1. Code + tests green (`npm test`).
2. Update `CHANGELOG.md` with the new version entry.
3. Bump `package.json` → `"version"`.
4. Bump `.claude-plugin/plugin.json` → `"version"` to the **same number**.
5. Single commit including both bumps.
6. Tag `vX.Y.Z` pointing at that commit.
7. Push `main` + push the tag.
8. Nothing by hand — pushing the tag triggers `.github/workflows/publish.yml`, which publishes to npm over trusted publishing (OIDC).

The bundled explicit-only `repo-release` skill automates steps 2–7 end-to-end (semver bump inference, CHANGELOG update, commit, tag, GitHub release). Invoke it as `/repo-release` in Claude Code, `$repo-release` in Codex, or by naming the skill explicitly in Gemini CLI; step 8 then happens on its own once the tag lands.

### Precedent (do not repeat)

This exact mismatch happened in the sibling repo TiTools: v2.6.0 shipped with `plugin.json` frozen at `3.0.0` (a stale value from a prior feature branch). npm published 2.6.0 but the marketplace announced 3.0.0. Had to sync manually and amend the release. **Always sync before the release commit** — applies here identically.

### npm authentication

Releases authenticate over trusted publishing (OIDC) from GitHub Actions, so a normal release needs no token, no OTP and no login. Publishing by hand is the fallback and it is interactive: since December 2025 `npm login` issues a two-hour session rather than a long-lived token, and each `npm publish` then needs a fresh OTP — even if a prior publish in the same session succeeded. Pass it via `--otp=XXXXXX` or respond to the prompt.

## Common operations

### Add a new skill

1. Pick a kebab-case `<skill-name>`.
2. Create `skills/<skill-name>/SKILL.md` with frontmatter ≤ 1024 chars.
3. Add the skill to `lib/config.js:SKILLS`.
4. Add a row in the README skills table.
5. If the skill has scripts, add tests under `test/`.
6. Bump version per the Release checklist.

### Deprecate a skill

1. Move the skill name from `SKILLS` to `LEGACY_SKILLS` in `lib/config.js`. This makes `aiskills update` remove it from existing user installs.
2. Delete the `skills/<name>/` folder.
3. Bump version + CHANGELOG entry explaining the deprecation.

### Edit a skill's frontmatter

1. Keep total chars ≤ 1024.
2. If the `description` semantics change meaningfully, update the README row.
3. Don't add fields the spec doesn't define. The [agentskills.io specification](https://agentskills.io/specification) defines exactly six: `name` and `description` (required), plus optional `license`, `compatibility` (max 500 chars, only when the skill has real environment requirements), `metadata` (string→string map) and `allowed-tools` (experimental). Product-specific controls belong in `agents/<product>.yaml` when that product supports a sidecar. This is functional, not cosmetic: Codex 0.151 rejects a universal `SKILL.md` carrying Claude's `disable-model-invocation` extension instead of merely ignoring it.
4. The 1024-character cap is on the `description` field alone, not on the whole frontmatter block. The spec sets no limit on the block, and `name` is separately capped at 64.

### Don't

- ❌ Skip the `plugin.json` version bump when shipping code changes. Marketplace users will get stale cache.
- ❌ Use `execFileSync` inside an `ora` wrapper. Freezes the spinner.
- ❌ Use the flat hook format in `settings.json`. Validation fails.
- ❌ Add a feature to aiskills without considering whether the equivalent belongs in TiTools.
- ❌ Commit without explicit user authorization. See `CLAUDE.md` § "Git Safety Protocol" in the user's global instructions.

## Resources

- Skill spec (cross-agent): <https://agentskills.io/specification>
- Claude Code skills: <https://docs.claude.com/en/docs/claude-code/skills>
- Codex CLI: <https://github.com/openai/codex>
- Gemini CLI: <https://github.com/google-gemini/gemini-cli>
- GitHub Copilot CLI: <https://docs.github.com/en/copilot/github-copilot-in-the-cli>
- Sibling repo (`@maccesar/titools`): <https://github.com/macCesar/titools>
