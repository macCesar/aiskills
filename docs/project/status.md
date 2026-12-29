# Session checkpoint — 2026-12-28

## AISkills 1.35.0 published

Codex · GPT-6 · 2026-12-28. Live. [v1.35.0](https://github.com/macCesar/aiskills/releases/tag/v1.35.0) is a stable public release. The annotated tag and main point to `5bda4f220bf74a96993e103555ea54ef9f0fb28f`. The plugin manifest served from main matches 1.35.0. [Publish to npm](https://github.com/macCesar/aiskills/actions/runs/52435336850) succeeded on the tag push. Verified `@maccesar/aiskills@1.35.0` on npm latest, including gitHead, all 195 archived files and both digests. The downloaded archive matches the local build byte for byte. SHA-1 `c624358d088d6632c3cdefc8b957223d2f09b33b`.

AISkills ships template-to-blade and the repo-release guard for native Titanium modules. The Ubuntu job passed 246 tests and skipped the optional SVG export test, which passed locally. Both projects passed ESLint and the local suites with 473 TiTools and 247 AISkills tests. Package installs exposed the expected CLI and preserved the selected skill and Claude mirror on upgrade. The npm warning concerned normalization of the leading ./ in the bin path. The registry reports the expected executable. No repeat publication is needed. Client-side marketplace refresh depends on the installed client.

## Release skill names and migration

Codex · GPT-6. The maintainer requested immediate retirement of the previous release names. TiTools now exposes only `ti-module-release` for native Titanium ZIPs. AISkills keeps `repo-release` for general releases. Its target check stops before recovery or planning when a native Titanium platform manifest identifies the requested module. The retired names remain only as migration data, historical references or negative tests. No version bump, commit or publication was performed for this change.

Shared engine parity verified in AISkills and TiTools. Both use `lib/config.js` for migration-only mappings and published fingerprints, `lib/skill-aliases.js` for managed selections, `lib/installer.js` for cleanup after installation, and `lib/commands/update.js` and `lib/sync-installed.js` to retain Claude mirrors across a rename. Both cover scoped updates, missing sources, customized copies and removal in `test/skill-aliases.test.js`, with package contents checked in `test/manifest.test.js`. The selection helpers, automatic sync and alias tests match byte for byte. The two CLI help messages, catalogs and release skills differ by product. AISkills checks routing in `test/repo-release.test.js`. TiTools verifies native ZIPs in `test/ti-module-release.test.js`.

Independent runs of `node --test test/*.test.js` with isolated homes passed all 247 AISkills tests and 473 TiTools tests. ESLint passed in both. Verified migration from tagged AISkills 1.34.0 and TiTools 5.7.0 files to a single canonical skill and mirror in each isolated home. Local development links and both CLI lists confirmed. Homebrew Python with Pillow and librsvg ran both suites without skips. Image tests also passed with the default Xcode Python and user-installed Pillow. Existing edits, including the TiSynthEngine 2.1.0 documentation, were preserved.

# Session checkpoint — 2026-12-14

## AISkills 1.34.0 published

The stable [GitHub release](https://github.com/macCesar/aiskills/releases/tag/v1.34.0) matches the approved notes. The annotated tag points to `5a76a2a541bab02aa0975f865431b6db2f121003`. The plugin manifest on main and npm latest both report 1.34.0. The deprecated release alias remains available.

All 246 local tests and ESLint passed. The shared alias implementation and regression tests matched TiTools, where all 11 alias tests and focused lint passed. [Publish to npm](https://github.com/macCesar/aiskills/actions/runs/49445636973) passed 245 tests and skipped the SVG export case that passed locally. After registry propagation, the verifier confirmed the tagged gitHead, 195 file paths and sizes, SHA-512 and SHA-1 (`62fea62ea1045306aed8a42452bdca30019b207a`) against the prepublication package report.

## Private maintainer auditor parity · 2026-12-14

AISkills and TiTools now use separate physical copies of the private auditor under each checkout’s .claude/skills directory. Each .agents entry resolves within that checkout. AGENTS.md and CLAUDE.md require same-session synchronization in both directions. In both checkouts the auditor’s scripts/check-parity.py confirmed 26 identical, independently stored files. Each checkout passed 14 Node tests, five catalog tests, one parity regression and skill metadata validation. Git exclusions and npm dry runs confirmed no private auditor files in either distribution. Shared CLI code was unaffected.

## Release skill alias policy · 2026-12-13

Keep both names through every patch and minor release. Retire each product's deprecated aliases when new functionality or skills independently warrant a major release of that product. See [Release skill aliases](context.md#release-skill-aliases). No version, commit, tag or publication change was part of this policy update.

Shared parity verified. Both checkouts document the rule in AGENTS.md, README.md and docs/project/context.md. TiTools bin/titools.js and lib/commands/list.js now match the deprecation wording in AISkills bin/aiskills.js and lib/commands/list.js. Both lib/config.js files recognize the affected published copies. TiTools skills/ti-create-release and skills/module-release and AISkills skills/repo-release describe the deprecated names. Only AISkills skills/repo-release/references/versioning.md and evals/evals.json cover repository bump decisions. TiTools module-release handles native module versions separately.

TiTools and AISkills each passed 11 tests in test/skill-aliases.test.js and focused ESLint on the CLI, list, config and alias tests. Verified help, list and installed skill links in each product. Isolated upgrades using the integrity-checked TiTools 5.6.0 and AISkills 1.33.0 npm skill files preserved edited copies, updated unmodified pairs and removed both names on uninstall. The AISkills scenario catalog parses with 20 unique IDs, including minor retention and independent major retirement.

## AISkills 1.33.0 published

Codex verified the stable [GitHub release](https://github.com/macCesar/aiskills/releases/tag/v1.33.0), its approved notes and the 1.33.0 plugin manifest on main. The annotated tag points to `8478e45b0fbe6f54d1832ad708f6587197362233`. The deprecated `release` alias still forwards to `repo-release`. No retirement date has been set.

All 240 local tests and ESLint passed. [Publish to npm](https://github.com/macCesar/aiskills/actions/runs/49176378479) passed 239 tests, skipped one and published via OIDC. The new verifier retried while registry metadata propagated, then confirmed `@maccesar/aiskills@1.33.0` as latest, the tagged gitHead, all 195 file paths and sizes, SHA-512 and SHA-1 (`580f6086e445c92833bb643b378fe16f1224f1bd`) against the prepublication pack report.

Shared installer parity verified in both checkouts. AISkills and TiTools use the same `lib/skill-aliases.js` and `test/skill-aliases.test.js` with product fingerprints in `lib/config.js`. All 11 alias cases passed in both repositories and TiTools passed focused ESLint. An isolated upgrade from the AISkills 1.32.0 npm archive updated both names, removed both on uninstall and preserved an edited alias. The extra alias fingerprint and revised deprecation wording are specific to AISkills because its forwarding skill changed. TiTools was checked without edits or publication.

## Release skill verification · 2026-12-13

Codex updated AISkills `skills/repo-release` after the 1.32.0 and 5.6.0 releases. It routes reviews separately, retains explicit approval and adds the read-only `scripts/verify_npm.py` with a configurable ten-minute retry budget. Both skills' `references/publication.md` and `references/recovery.md` cover unresolved visibility and pending delivery after CI success. TiTools `skills/module-release` retains its native versioning, compilation and ZIP checks. The npm helper and its offline tests are specific to AISkills. No versions, tags, releases or alias retirement changed.

Shared installer parity verified. Both repos register their own published canonical digest in `lib/config.js` and test preservation of edited copies in `test/skill-aliases.test.js`. Isolated installations using the npm archives for AISkills 1.32.0 and TiTools 5.6.0 accepted the exact skills, refused edited copies and kept both names. Focused Node tests passed in AISkills (114) and TiTools (122), including manifest dry packs and installation. ESLint on changed JS, skill validation, relative links, anchors and fences passed in both.

The npm helper matched all 271 files and both digests against the saved TiTools 5.6.0 pack report. Five offline Python cases cover retries, mismatches and deadlines. The AISkills catalog now has 18 release scenarios. An independent simulation checked four requests covering a delayed tarball, failed visibility lookups, a missing GitHub release and a review without a remote. No live publication was attempted. Alias retirement remains a separate decision for each product.

## AISkills 1.32.0 published

Codex verified the public stable [GitHub release](https://github.com/macCesar/aiskills/releases/tag/v1.32.0) and approved notes. The annotated tag points to `a79b0aad6f6debd17688199b0f74acf79c280428`. The release includes Humaniza’s expanded Spanish editing guidance, repo-release and its temporary release alias, and CLI migration fixes. The remote Claude plugin manifest reports 1.32.0.

All 237 local tests and ESLint passed. [Publish to npm](https://github.com/macCesar/aiskills/actions/runs/49169432101) passed 236 tests and skipped one SVG export case. npm marked `@maccesar/aiskills@1.32.0` latest at 2026-12-13T22:00:51Z with the same gitHead. The registry archive initially returned 404 during propagation. By 22:04:52Z it downloaded successfully. SHA-512 matched registry integrity and the local pack dry run. SHA-1 matched CI and the registry (`44e1942ba777ca7e13455e61bf3efdd0742655d5`). All 194 packaged files matched the tag byte for byte.

AISkills 1.32.0 introduced the deprecated `release` alias. It remains available in 1.33.0. Both projects now follow the release skill alias policy in context.md.

## Pre-release implementation evidence

Shared engine parity **verified** for the changed behavior in AISkills and TiTools. The following checks covered both working trees before publication.

| Behavior | AISkills | TiTools |
| --- | --- | --- |
| Explicit primary skill and forwarding entry | `skills/repo-release` and `skills/release` | `skills/module-release` and `skills/ti-create-release` |
| CLI help and registration | `bin/aiskills.js`, `lib/config.js` | `bin/titools.js`, `lib/config.js` |
| Canonical counts, selection, copy/link and scoped cleanup | `lib/skill-aliases.js`, `lib/installer.js`, `lib/symlink.js`, `lib/cleanup.js` | Same paths and behavior |
| Installation, migration, removal and diagnostics | `lib/commands/{skills,update,auto-update,uninstall,list,doctor}.js`, `lib/sync-installed.js` | Same paths and behavior |
| Regression coverage | `test/skill-aliases.test.js`, `test/manifest.test.js`, command collision checks in `test/{claude-plugin,uninstall}.test.js` | Same alias and manifest coverage, legacy scope checks in `test/cleanup.test.js` |

Both workflows require explicit invocation and approval of the consolidated plan and exact public copy. Their `references/publication.md` and `references/recovery.md` match. Compare remote tag commits, workflow owners and registry delivery before retrying. Product exceptions reflect the actual release units. AISkills handles package and versionless repositories and historical Claude command copies. TiTools handles platform manifests, ZIPs, discovery and read-only research routing through `ti-pro`, `ti-audit` and the Knowledge Index.

## Verification

- AISkills passed 154 focused Node tests. TiTools passed 160 including three native archive verifier tests with synthetic Android and Apple packages. Counts cover the installer, alias, manifest, plugin, CLI, automatic update, cleanup, list, uninstall and shared API cases. No failures or skips.
- Changed JavaScript passed ESLint in each repository. Package dry runs included both entry points, policies, references and engine helpers and excluded private project files. YAML, relative links and Markdown fences were checked. The generated Titanium index lists the six canonical references.
- Isolated upgrades from both pre-rename Git trees preserved coexistence. The original Claude command was removed, custom copies were preserved and local cleanup left home untouched. Verified global development links and Claude mirrors for both pairs. Canonical listings showed 16/16 and 14/14.
- Reviewed 12 repository and 13 module scenarios against the workflow instructions. They are offline evaluation prompts, separate from the automated test counts. These offline checks did not run a live model or compile native modules. AISkills publication checks are recorded above.

# Status — 2026-11-22

**Phase:** GitHub release and npm publication recorded. **Session by:** Codex. **Branch:** main.

## Result

- Published `v1.31.0` from `ea1c617671407593a7dd4a58c1a7b48f6695824f`. It contains the Tailwind v4 and Alpine expansion for `refactoring-ui`, the design and accessibility review against the complete book, and the editorial updates for `articulos-de-blog`.
- The GitHub release title and notes match the approved text. The annotated tag resolves to the release commit. https://github.com/macCesar/aiskills/releases/tag/v1.31.0
- The Claude Code marketplace manifest reports `1.31.0` on `main` and at the tag, matching the package and lockfile versions.

## Verification

- `npm test` passed locally with 222 tests. The tag-triggered GitHub Actions run completed the version checks, `npm ci`, `npm test` (221 passed, one skipped, zero failures) and `npm publish` through trusted publishing. https://github.com/macCesar/aiskills/actions/runs/45089613169
- npm reports `@maccesar/aiskills@1.31.0` as `latest` with registry timestamp `2026-11-23T00:36:56.683Z`. Its `gitHead` is the tagged commit and its SHA-1 `4583472e6edce7b30bc93fbbec86c4521899f6c2` matches the workflow log and the local package. The local archive also matches the registry’s SHA-512 integrity value. Its 21 files for `refactoring-ui` and `articulos-de-blog` match the tag byte for byte.
- The public npm tarball downloaded successfully and passed integrity and file-content checks against the tag. The tarball excludes `docs/project/`.
- The release changes two AISkills product-specific skill payloads. Shared engine parity is a **product-specific exception**. The paired version bump follows the existing release workflow.

## Next step

Release verification is complete.
