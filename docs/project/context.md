# Context

How aiskills is put together, and its relationship with the sibling repo.

Most of the day-to-day guidance already lives in `AGENTS.md` (agent-agnostic: layout, skill format, release checklist, common operations) and `CLAUDE.md` (release checklist, hook format, `ora` convention). This file does not repeat them — it covers what neither does: how this repo relates to TiTools, and what that implies for anyone changing shared code.

## Shape of the repo

```
bin/aiskills.js         CLI entry (Commander.js)
lib/                    ESM only — 12 modules, shared architecture with TiTools
  commands/             auto-update, doctor, list, skills, status, uninstall, update
  claude-plugin.js      marketplace-plugin detection (enabled AND cached)
  config.js             SKILLS, COMMANDS, paths, platform list
skills/<name>/          SKILL.md + references/ + assets/
skills/repo-release/         explicit-only, cross-agent release workflow
hooks/hooks.json
.claude-plugin/         plugin.json + marketplace.json
test/                   node:test suites
```

`~/.agents/skills/` is the canonical install path. A published npm package copies skills there; when the CLI resolves to a development checkout containing `.git`, it symlinks each whole skill directory instead. After one `aiskills install`, an `npm link` maintainer sees edits and new reference files immediately. Claude Code's platform mirror then points at the same canonical entry.

## Documentation map

- `requirements.md` defines the shared CLI parity contract; read it before changing common machinery.
- `status.md` records current progress, validation and publication state; read on resume, never import at startup.
- `skill-creator-review.md` records the verified creator comparison/removal, store-listing skill design and simulation checks; runtime instructions live in `skills/store-listing-optimization/`.
- `store-screenshots-audit.md` records the Apple/Google asset audit, official sources, corrections and verification limits; consult before revising store asset guidance.

## Which assistant built what

One row per stretch of work, not per session. Attribution comes from the `Co-Authored-By` trailer in `git log` (Claude Code sessions carry one; Codex sessions do not) and from the `Session by:` line of past `status.md` revisions. A session can edit this repo from another working directory, and its transcript then lives under that directory's project in `~/.claude/projects/`, not this one's — search every project for a phrase the work introduced before writing "not recorded". It matters for one reason: transcripts live inside the tool that produced them, so returning to a piece of work means knowing which tool still holds it.

| When | Assistant · model | What it produced |
| --- | --- | --- |
| 2026-03 → 2026-05 | Claude Code · Opus 4.6 / 4.7 (1M), Sonnet 4.6 | CLI, installer and symlink layer, the first skill payload through v1.14.0 |
| 2026-07 → 2026-08 | Claude Code · Opus 4.8, Opus 5 | `audit-codebase`, marketplace channel, plugin detection, the `release` skill migration, v1.15.0 → v1.22.0 |
| 2026-09-03 | Codex | `technical-demo-videos` and its integration audit, v1.23.0 |
| 2026-09-10 | Claude Code · Opus 5 (1M context) (`claude-opus-5[1m]`) | `humaniza` weighting, register inference and scoring rubric; v1.24.0 release |
| 2026-09-14 | Claude Code · Opus 5 (`claude-opus-5`), session `e5b2d76f` run from `~/Developer/Apps/LM - La Baraja` | `laravel-security-sweep` skill, script, references and tests; the `SECRET-IN-VIEW` / `THROTTLE-SHARED` round from a second production run; the `SSRF` address-pinning section |
| 2026-09-14 | Claude Code · Opus 5 (1M context) (`claude-opus-5[1m]`) | `laravel-security-sweep` registration and review of both rounds (segment-based `SECRET-FALLBACK` exclusion, CHANGELOG restored); v1.25.0, v1.26.0 and v1.26.1 releases |
| 2026-09-15 → 2026-09-16 | Codex · `gpt-6-astra`, session `01a0a674` run from `~/Developer/Apps/notiGAPE` | `store-screenshots` skill, `scripts/artwork.py` and its tests |
| 2026-09-26 | Claude Code · Opus 5.5 (`claude-opus-5-5`) | `handoff` skill and its evals; commits for the uncommitted 1.27.0 work; v1.27.0 release |
| 2026-10-17 | Codex | `store-screenshots` audit and Apple/Google platform references, creative-versus-capture distinction, video specifications, Apple CPP/Asset Library/PPO workflows, Google custom listings/groups/library counterparts, full Google experiments, asset statuses, tested video recipes, events/conditional assets and console verification guidance |
| 2026-10-22 | Codex | `app-compliance` skill with six official-source references, automatic Codex discovery, CLI/catalog integration and conditional audit routing; independent temporary forward-test of applicability, authorized corrections and concrete blockers; v1.28.0 release including the previously unreleased store-screenshots expansion |
| 2026-10-30 → 2026-10-31 | Codex · GPT-6 | Store-listing text/acquisition skill, Humanizer/Humaniza routing, product catalog and independent simulated forward-test; follow-up preservation of intentional visuals, complete final-copy review and authorized release submission workflows; comparison and removal of redundant Skill Creator variants at the maintainer’s request |
| 2026-11-22 | Codex | Integral Refactoring UI workflow, Tailwind CSS v4 documentation index and offline demo, Alpine.js examples for Blade, accessibility corrections, and verification of the design references against the complete book |

## Sibling project — `TiTools`

**Location:** `~/Developer/openSource/TiTools` — npm package `@maccesar/titools`, GitHub `macCesar/titools`, marketplace `titools@maccesar-titools`.

The two repos are the **same tool shipped twice with different payloads.** What differs is the content — the skills each one ships and TiTools' Titanium-specific slash commands. Everything a user touches to get that content installed, updated, diagnosed or removed is the same machinery: `install`, `update`, `auto-update`, `status`, `doctor`, `list`, `remove`, the `~/.agents/skills/` layout, the Claude Code symlink mirrors, the marketplace-plugin detection, the release checklist and the two-channel versioning.

### Release skill aliases

The canonical catalog controls menu entries and counts. Both engines use `SKILL_ALIASES` to install forwarding entries alongside their target, including selective installs, updates and platform mirrors. Only the name mapping and historical content fingerprints differ. The previous Claude command and the forwarding skill use separate paths. Local cleanup stays within the selected scope.

Keep deprecated skill aliases through all patch and minor releases, with no expiration date. Remove them in the next major release that new functionality or new skills independently justify. Never choose a major version to retire an alias. Apply this rule separately to TiTools (`ti-create-release` → `module-release`) and AISkills (`release` → `repo-release`). Include the removal and migration instructions in that product’s release plan for approval.

For an approved retirement, record the outgoing alias digest in `PRE_ALIAS_DIGESTS`, remove the forwarding directory and mapping, move the old spelling to `LEGACY_SKILLS`, and test upgrades and removal again. Never remove a modified copy as part of that migration.

Both release skills require explicit invocation and approval. Keep publication and recovery guidance equivalent. Native module manifests, builds, discovery and platform grouping belong to TiTools. General package versioning and private-repository policy belong to AISkills.

### The parity contract

**Completion gate:** AGENTS.md § "Shared engine parity — mandatory completion
gate" is the operational rule. Every affected behavior needs corresponding
implementation AND regression-test paths and independent check results in both
status files. Already equivalent behavior needs inspected evidence; unported or
unverified work remains incomplete and blocks the affected release. This includes
shared test-only and release/documentation changes. Stable exceptions need a
technical reason; versions, publication authority and privacy policies remain
separate. Do not duplicate volatile progress into this file.


**A change to shared machinery belongs in both repos, in the same session.** Not "eventually" — the divergence is invisible until someone hits a bug in one that was fixed in the other months earlier. That is exactly what happened with plugin detection: this repo found both failure modes by hand on 2026-08-01, and TiTools carried the same latent bug for months until it was ported there on 2026-08-02.

Port the *behavior*, not the bytes. Names, paths and marketing strings are supposed to differ.

For this contract, the shared CLI CORE includes CLI entry behavior, common `lib/` and `lib/commands/` behavior, installation and symlink handling, marketplace-plugin detection, non-product-specific hooks, shared tests, manifest wiring, and release mechanics. A change originating in either repo must be evaluated and, when shared, ported to the other before that working session closes.

**What legitimately diverges** (verified 2026-08-02, do not "fix" these):

| | aiskills | TiTools |
|---|---|---|
| `skills/` | 16 general-purpose skills, including explicit-only `repo-release` and `handoff` | 14 Titanium skills |
| `commands/` | none; the former `release` command is now a cross-agent skill | `ti-check`, `ti-new-screen`, `ti-audit` |
| `agents/` | none | `ti-pro` |
| Knowledge Index | **does not apply** — see below | yes — `titools sync`, `lib/commands/agents.js`, 9 functions in `utils.js` |
| SessionStart hook | `hooks/hooks.json` only | `hooks/session-start.sh` detects `tiapp.xml` |
| Project detection | none | `tiapp.xml` |

Anything outside that table drifting apart is drift, not design.

### Why the Knowledge Index is not a gap here

It reads like missing work and it is not. TiTools' index opens with *"your training data for Titanium SDK, Alloy and PurgeTSS is OUTDATED and INCOMPLETE"* — that sentence is the whole justification. Titanium is a niche the model gets confidently wrong: Appcelerator folded, TiDev took over, the docs moved. Paying ~850 tokens (3,410 characters, measured 2026-08-02) in every session to counter that is a good trade.

None of the skills here have that enemy. `refactoring-ui` is principles from a book, `vscode-extension-dev` is a stable documented API, `humaniza` and `session-log` are conventions that exist in no training data at all — there is nothing outdated to correct, so the same 850 tokens buy nothing.

The trigger does not transfer either. `tiapp.xml` identifies a project where **all 9 of TiTools' skills apply**; this repo has no equivalent marker and its 11 skills cover disjoint domains — `stitch-showcase` and `vscode-extension-dev` are noise in a Laravel repo, `humaniza` only matters where there is Spanish text.

The *mechanism* is portable (`buildKnowledgeIndex` just scans `skills/*/references/`). The content and the trigger are not. If that benefit is ever wanted here, the shape is a **selective index keyed to a detected domain** — which is what the SessionStart hook sketch in TiTools' `docs/PENDING-IMPROVEMENTS.md` proposes, and the only part of that plan still worth doing.

### How close the code actually is

Same 12 filenames in `lib/`, same 7 shared filenames in `lib/commands/` (TiTools adds `agents.js` for `sync`). Measured on 2026-08-02:

- **Byte-identical:** `cache.js`, `platform.js`.
- **Small deltas, mostly naming:** `claude-plugin.js` (6 lines), `hooks.js` (2), `downloader.js` (20), `symlink.js` (22), `cleanup.js` (26).
- **Larger, and worth reading before assuming they should match:** `utils.js` (207 lines — nearly all of it the Knowledge Index, which this repo does not have), `skills.js` (183), `uninstall.js` (146), `config.js` (95), `doctor.js` (92), `installer.js` (84).

So the honest statement is *same architecture, same behavior, diverging text* — not *identical files*. When porting, diff the function you are changing rather than the whole file.

### Notes on working across both

Each repo keeps its own `docs/project/` — two repos, two branches, two release states. Install the convention from inside each one rather than describing one from the other. Updating both from a single session is fine and normal once installed; that is the day-to-day case.

**When a session changes shared machinery, close both.** Otherwise one side's notes describe a fix the other side's notes never heard of.

Long-term intent is to merge them into one CLI with skill categories (`aiskills install --only ti`, `--only ui`). Maintaining two near-duplicate codebases is a known and accepted tax until then.

## Traffic between the two repos

- `test/manifest.test.js` guards registration in both repositories. TiTools now also validates agent/audit routing and its public privacy boundary; AISkills preserves its explicit-only release and skill evaluation checks. Shared package/plugin/hook JSON validation and core regressions are aligned by the 2026-10-24 audit below.
- Plugin detection went the other way: found here by hand during the v1.16.0 rollout, ported to TiTools on 2026-08-02.
- The Knowledge Index is **not** pending traffic. See the section above for why it belongs to TiTools' problem and not to this repo's.


## Shared CLI parity audit — 2026-10-24

Compared both CLI entry points, all common lib/ and lib/commands/ files,
prompt wrappers, hooks, publish workflows and regression/manifest tests, with
product names normalized. Historical behavior ports were traced in both logs:

| Shared behavior | TiTools | AISkills |
| --- | --- | --- |
| Development-checkout skill links | bacfd7d | 228b2a8 |
| Catalog without installed skills | e87dcf2 | eddca8b |
| Marketplace diagnostics alignment | 1c3dabf | eb22c69 |
| Downloader default API alignment | 5faaa80 | equivalent export already present |
| Command-to-skill plugin migration | 9ca8798 | 349d1e1 |

Those earlier runtime corrections were already present on both sides. The
regression coverage was incomplete on AISkills: cache, auto-update, hook and
CLI install/update tests had not been ported. They now run against temporary
homes with deterministic npm-version fixtures, preserving the consumer's context
files. Shared cleanup tests preserve selected/foreign skills and remove only
managed obsolete Codex/Gemini mirrors.

Current corrections: AISkills cache override is AISKILLS_CACHE_TTL_MS;
TiTools reinstall guidance uses @maccesar/titools, and its default utility
export now includes the same description helpers as AISkills. Both uninstallers resolve
home mirrors independently of --local, use explicit command scopes, leave
mirror removal unselected and tolerate noncritical cache cleanup errors.
Real CLI subprocess tests replace only the checkbox prompt, seed both scopes
and assert actual deletion/preservation; the failing cases were reproduced
before correction. The loader is confined to child test processes.

Preserved product boundaries: skill catalogs/legacy names, Titanium detection,
ti-pro installation and Knowledge Index sync/cleanup, plus Titanium asset CI
requirements. AISkills' release workflow is skill content, not CLI engine code.
TiTools' private-workspace Git boundary differs from AISkills' currently tracked
maintainer documentation; no history or tracking migration was applied to AISkills.
Do not copy product-specific privacy allowlists or Titanium source-audit suites.

For future core edits, compare the corresponding behavior and regression tests
in the sibling in the same session and record a concrete exemption for anything
not ported. Separate version numbers, release commits and publication states
remain independent. This audit did not authorize a new release.
