# aiskills - AI Skills CLI

<div align="center">

![npm](https://img.shields.io/npm/dm/@maccesar/aiskills) ![npm](https://img.shields.io/npm/v/@maccesar/aiskills) ![NPM](https://img.shields.io/npm/l/@maccesar/aiskills)

</div>

`aiskills` is a toolkit of curated skills for AI coding assistants. It provides skill files for Claude Code, Gemini CLI, or Codex CLI.

Each skill is a small knowledge package: a `SKILL.md` file with YAML frontmatter plus optional references, scripts, and invocation policy. Most activate when a prompt matches; sensitive workflows such as `repo-release` can require explicit invocation.

---

## Installation

### Option A: Plugin Marketplace (Claude Code only)

```bash
/plugin marketplace add maccesar/aiskills
/plugin install aiskills@maccesar-aiskills
```

### Option B: CLI (Claude Code, Gemini CLI, Codex CLI)

```bash
# 1) Install the CLI
npm install -g @maccesar/aiskills

# 2) Install skills globally
aiskills install

# 3) Start your AI coding assistant
claude   # or gemini, or codex

# 4) Ask a question that matches a skill
```

Installed files:
- All skills to `~/.agents/skills/`
- Platform symlinks in `~/.claude/skills/` (Gemini CLI and Codex CLI auto-discover from `~/.agents/skills/` — no platform-specific symlink needed)

### Which option should I use?

|                  | Plugin (Option A) | CLI (Option B)    |
| ---------------- | ----------------- | ----------------- |
| **Claude Code**  | Recommended       | Supported         |
| **Gemini CLI**   | Not available     | Supported         |
| **Codex CLI**    | Not available     | Supported         |
| **Auto-updates** | Via marketplace   | `aiskills update` |

---

## Compatible platforms

| Platform                                                  | Status    | Installation Path                     |
| --------------------------------------------------------- | --------- | ------------------------------------- |
| [Claude Code](https://claude.ai/claude-code)              | Supported | `~/.claude/skills/`                   |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli) | Supported | `~/.agents/skills/` (auto-discovered) |
| [Codex CLI](https://developers.openai.com/codex/cli/)     | Supported | `~/.agents/skills/` (auto-discovered) |

All three platforms use the same Agent Skills format: a `SKILL.md` file with YAML frontmatter that tells the assistant when to use the skill and what to do.

---

## Available skills

| Skill                      | Domain             | Source                                          | Reference Files      |
| -------------------------- | ------------------ | ----------------------------------------------- | -------------------- |
| refactoring-ui             | Design             | "Refactoring UI" by Wathan & Schoger + AISkills | 10 files             |
| humaniza                   | Writing (es)       | Curated Spanish/es-MX style rules               | 7 files              |
| articulos-de-blog          | Writing (es-MX/en) | Editorial guide for technology company blogs    | 5 files              |
| app-compliance             | App Controls       | Current official legal/provider sources         | 6 files              |
| audit-codebase             | Auditing           | Evidence-based audit methodology                | 2 files              |
| laravel-security-sweep     | Security (Laravel) | Patterns from confirmed breaches                | 2 files + 1 script   |
| vscode-extension-dev       | VS Code            | VS Code Extension API docs                      | 14 files             |
| stitch-showcase            | Design Tools       | Google Stitch export workflow                   | 16 files             |
| store-listing-optimization | Store Copy / ASO   | Verified app behavior and Apple/Google guidance | 4 files              |
| store-screenshots          | Store Artwork      | Apple/Google specs, real captures, SVGs         | 13 guides + 1 script |
| session-log                | Project            | Convention + 3 A/B rounds                       | 2 files              |
| handoff                    | Project            | Disposable handoff after `/clear`               | 1 file               |
| technical-demo-videos      | Video Production   | Reproducible macOS technical demos              | 9 guides + 4 scripts |
| template-to-blade          | Laravel / Blade    | HTML themes, Tailwind v4 and AdminKit sections  | 1 guide              |
| repo-release               | Publishing         | Portable, confirmation-gated workflow           | 4 guides + npm verifier |
| seo-launch                 | Web / SEO          | Head tags, share cards, server files            | 5 files              |
| npm-supply-chain           | npm / CI           | npm and GitHub changelogs, 2025–2026            | 5 files              |

Use `aiskills list` to see available skills from the command line. Pull requests are welcome.

### App compliance controls

`app-compliance` reviews and fixes technical controls for children and age, external fonts, session recording, marketing email, recurring subscriptions, and user content/DMCA. For COPPA reviews it checks consent for third-party disclosures, security programs and retention. It checks applicability and current official sources, shows evidence before editing, and verifies data flow and provider behavior. It works across stacks and responds in your language; these six areas do not constitute a complete legal audit.

For example: “Use app-compliance to inspect our session replay and subscription cancellation, then fix the applicable controls and verify them.” Review-only requests produce findings without edits. Implementation requests continue within existing authorization and identify concrete missing facts, access or decisions.

### Store listing text and acquisition

`store-listing-optimization` reviews App Store and Google Play copy against the actual app, localizations and acquisition evidence. The platform references cover localized release notes, Apple keywords and App Review notes. Full audits also inventory storefront/media coverage and available growth/promotion tools, with eligibility, current use, prerequisites and priorities. It presents concrete improvements and asks to implement them when authorization is missing. When the task includes an app update, it coordinates authorized compilation if needed, build upload/selection, localized release notes and final review submission on each requested store. It distinguishes clicks from acquisitions, installed base from activity, and saved drafts from submitted or public changes. English copy uses Humanizer when available; Spanish uses Humaniza, including its scanner. It preserves unrelated drafts and intentional existing visuals; replacements need a concrete reason, and production/experiments use `store-screenshots`. Forecasts remain explicit proportional scenarios; paid campaigns require separate scope and budget.

### Store screenshots and creative assets

`store-screenshots` covers real Android/iOS screenshots, editable SVG masters and verified PNG exports, Apple Header/Search Results artwork (including the universal image), and Google Play feature graphics. Its platform references cover foldable screen sizes and distinguish screenshot slots, safe-area templates, required uploads and promotional recommendations. It also specifies and checks Apple App Previews and Google Play YouTube previews; video recording/editing uses an appropriate production workflow. Store rules are checked against current official sources before export.

Apple workflows also cover Custom Product Pages for audiences/campaigns, Asset Library states/compatibility/reuse/review, and Product Page Optimization treatments, traffic allocation and Analytics interpretation. Google guidance covers custom listings, group inheritance, Asset Library and Store listing experiments. Conditional references cover icons/device-specific banners, In-App Events, Promotional Content, Play Shorts and per-asset AI provenance/declarations. Store-video production includes reproducible FFmpeg export and verification recipes. Page and experiment manifests preserve locale mappings, inherited assets and actual publication/test state.

### Technical demo videos

`technical-demo-videos` turns a conversational tutorial idea and a project path into a reviewable storyboard, a permanent recorder, an event log, narration and caption sources, and a verified delivery master. It loads the appropriate framework or domain skills before writing technical claims, prepares VS Code outside the capture, announces every real recording with a clapperboard, and keeps all production sources needed to recreate the result. When project policy allows copies, the recorder uses a fresh disposable project for each take outside the source tree. For approved in-place recordings, cleanup leaves the project intact. YouTube upload automation and vertical derivatives remain opt-in.

Automated YouTube publication requires an explicit channel and playlist choice (including an explicit no-playlist choice), validates both against the authenticated account, and binds execution to a reviewed dry run with a confirmation token.

The workstation geometry and temporary-copy directory are configuration, not assumptions baked into the skill. A team can calibrate one profile and reuse the same workflow for a CLI, web app, mobile simulator, build process, or another technical tutorial.

---

## Explicit-only repo-release skill

End-to-end release janitor that works across project types: npm, Titanium (`tiapp.xml`), Composer, Cargo, CocoaPods, or versionless (git-tag-only) repos. **Designed for a dirty working tree** — it groups your uncommitted work into semantic commits, then ships the release on top.

Unlike the other skills, `repo-release` is never supposed to activate merely because a repository looks ready. Name it explicitly:

| Platform    | Invocation                                                |
| ----------- | --------------------------------------------------------- |
| Claude Code | `/repo-release [patch\|minor\|major]`                          |
| Codex CLI   | `$repo-release [patch\|minor\|major]`                          |
| Gemini CLI  | `Use the repo-release skill [with a patch\|minor\|major bump]` |

Codex carries platform-specific metadata that disables implicit invocation. Claude Code has its own equivalent frontmatter field, but adding it to this universal `SKILL.md` makes Codex reject the skill; the common body therefore enforces the boundary for Claude and Gemini: the prompt must name `repo-release` before the workflow may proceed. Gemini still asks for activation consent. Every platform then stops again at the release plan and requires a second explicit confirmation before any mutation.

When to use it:
- You have weeks of work in the working tree (with maybe a few interim commits you made along the way) and want one workflow to clean everything into proper semantic commits and ship a release.
- You maintain `CHANGELOG.md` in Keep-a-Changelog format and want the `[Unreleased]` section promoted automatically.
- You want the bump level inferred from Conventional Commits across both your existing commits and the proposed new ones, with the option to override.

Example prompts:
```
/repo-release
/repo-release minor
$repo-release major
Use the repo-release skill with a patch bump
```

How it works:
1. **Detect** — reads git status, last tag, existing commits since the tag, version file, `CHANGELOG.md`, `README.md`, `gh` availability, and `.github/workflows/` to see what a pushed tag will set off. Secondary version files count: a repo carrying `.claude-plugin/plugin.json` gets it bumped to the same number in the same commit, because Claude Code compares that field to invalidate its plugin cache and marketplace users otherwise keep running the old code.
2. **Group the working tree** — reads each modified/untracked file's diff, infers intent, and groups files into N proposed semantic commits (`feat`, `fix`, `refactor`, `chore`, `docs`, `test`, `build`, `ci`). Excludes screenshots in repo root, scratch files, suspicious binaries — and lists them so you can override.
3. **Infer bump** — across the union of (existing commits since tag) + (proposed semantic commits): `BREAKING CHANGE` / `!:` → major, any `feat:` → minor, otherwise patch. An argument overrides.
4. **Compose CHANGELOG** — promotes `[Unreleased]` if present, or generates a Keep-a-Changelog entry from the union of all commits being shipped.
5. **Show one compact plan and stop** — header line, optional warnings, the N proposed commits with their files, the CHANGELOG entry, the release commit summary, the push/tag/release lines. If the current branch is not main/master, also offers to fast-forward merge or open a PR. **Waits for explicit confirmation.** You can ask it to merge, split, or skip any of the N commits before confirming.
6. **Execute** — lands each semantic commit (one at a time, with explicit `git add <files>` per commit, never `git add -A`), then the release commit (bump + CHANGELOG + README), pushes the branch, tags, and creates the GitHub release via `gh` only if CI does not already create it. Optionally fast-forward merges to main or opens a PR if you confirmed that mode.
7. **Close the session note** — only when the repo has `docs/project/status.md`. After the publish is observed, it rewrites the notes following `session-log` with the release commit hash, the tag, the workflow outcome and the version the registry serves, then commits them as `docs(project): …` only if the approved plan and project tracking rules allow it. Private notes stay private. When the file is absent it creates nothing.

Confirmations:
- `proceed` / `sí` / `commitea` → release on current branch only.
- `merge` → release + fast-forward merge to main + push main, and leaves you on `main`. Aborts cleanly if main has diverged.
- `PR` → release + open pull request to main via `gh`.
- `con tag` / `with tag` (modifier, combinable with any of the above) → on a private repo, force-create the git tag (the GitHub release stays skipped). No effect on public/internal repos.

Private-repo behavior:
- When `gh repo view` reports the repo as `PRIVATE`, the workflow skips both the git tag and the GitHub release by default — tags/releases are distribution artifacts that aren't usually needed for private projects. The version bump in `package.json` / `tiapp.xml` / etc. plus the `CHANGELOG.md` entry remain. Add `con tag` / `with tag` to your confirmation if you want the tag anyway.

Language policy (two independent axes):
- **Axis 1 — Interaction with you** — always in your language. The command detects the language from your messages and locks it before printing anything; if you switch, it switches with you.
- **Axis 2 — Project artifacts** (CHANGELOG entry, README edits, commit message, tag annotation, GitHub release title **and** body) — all share **one** language, detected from `README.md`. A Spanish README means everything in Spanish (typical for private / local projects); an English README means everything in English (typical for open source). No mixed-language releases. Tie-breaks fall back to `CHANGELOG.md` then `git log`; you can override before confirming.

Hard restrictions:
- Never `--force-push`, `--amend` published commits, or `--no-verify`.
- Aborts on merge conflicts or rebase-in-progress.
- Warns before creating the first tag or GitHub release in a public/internal repository.
- Without a remote, keep the approved commits local. Without `gh`, skip manual GitHub publication. If GitHub visibility remains unknown after a second lookup, defer visibility-dependent actions, including any push that would publish through CI.

Before approval, review the complete public title and body, test and build plan, target branch, artifacts and automation. The workflow checks existing tags and incomplete publications first. It verifies the remote commit, release, workflow runs, registry and applicable artifact hashes without creating a second release when CI owns it.

For public npm packages, the [read-only verifier](skills/repo-release/references/publication.md#npm-verification) compares the registry version, distribution tag, available commit, archive digests and files with the approved build. It retries delayed reads for up to ten minutes by default. A timeout leaves verification pending and never triggers another publish. Python 3 is optional. The same checks can be performed manually.

Distribution note:
- The deprecated `release` alias continues to forward to `repo-release`, including existing bump arguments. Install either spelling through the canonical menu entry. Updating preserves the selected skills and installs both names. The alias stays available through all patch and minor releases until new features or skills warrant a major AISkills release. A modified or unrelated copy at a migration path is preserved and reported. If an older updater installed only the forwarding entry, run `aiskills update` with the current CLI to restore the pair.
- The release workflow now ships through both installation options as one Agent Skill. An unmodified copy of the former Claude-only `commands/release.md` is removed automatically on the next `aiskills update` or `aiskills install`.
- If npm updates before an enabled Claude marketplace cache, the CLI keeps the old plugin command as the temporary `/release` provider and suppresses the new same-name mirror rather than creating a duplicate. Refresh with `/plugin marketplace update maccesar-aiskills`, run `aiskills install`, then `/reload-plugins` to finish the handoff to the skill.

## How skills work

Most skills activate based on what you ask. You can write prompts normally:

```
"How do I create better visual hierarchy in this UI?"
"What's the best way to build a color palette from scratch?"
"This interface feels too dense. How do I fix the spacing?"
```

The assistant reads the skill's `SKILL.md`, checks whether the request fits, and then loads the reference files for that skill. That keeps the answer tied to the source material.

You do not normally need to name a skill explicitly. `repo-release` is the deliberate exception because it can commit, tag, push, and publish; invoke it using the platform-specific form documented above.

---

## Skill details

### refactoring-ui

A design skill inspired by *Refactoring UI* by Adam Wathan and Steve Schoger, with complementary guidance and an AISkills workflow for reviewing an app, dashboard, or admin panel end to end.

When it activates:
- Asking how to improve a UI's appearance
- Building or refining a color system
- Choosing typography scales and line lengths
- Designing layout and spacing systems
- Creating depth with shadows
- Handling images in interfaces
- Adding finishing touches (empty states, borders, icons, backgrounds)
- Design reviews and critiques
- Refactoring a whole interface across several modules
- Implementing a Tailwind interface or diagnosing a missing Tailwind class

Example prompts:
```
"How do I make this dashboard feel less cluttered?"
"What's the right way to build a 9-shade color palette in HSL?"
"My text hierarchy looks flat, how do I fix it without changing font sizes?"
"What's the rule for line-height on large headlines?"
"How do I handle text over a photo background?"
"My empty state looks like a broken page. How should I design it?"
"Refactor the entire admin panel using these example screens for inspiration."
```

Reference files:
| File                                                                                | Topics                                                                                                        |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 01-foundations.md                                                                   | Project mindset: feature-first work, scope discipline, defining systems, picking a voice                      |
| 02-page-mechanics.md                                                                | Visual hierarchy, layout, white space, spacing scales, typography                                             |
| 03-visual-treatment.md                                                              | Color systems (HSL, shades, greys, contrast), depth and shadows, image handling                               |
| 04-polish.md                                                                        | Borders, accents, empty states, decorative defaults, sharpening design intuition                              |
| 05-motion.md                                                                        | Motion system, hover/press states, loading patterns, `prefers-reduced-motion`                                 |
| 06-dark-mode.md                                                                     | Dark mode color tokens, text contrast, shadows, images, theme toggle                                          |
| 07-component-patterns.md                                                            | Modals (focus, layout), forms (labels, validation), tables (density, alignment)                               |
| 08-integral-refactoring.md                                                          | Screen inventory, shared patterns, browser review, and coverage at handoff                                    |
| [09-tailwind-v4.md](skills/refactoring-ui/references/09-tailwind-v4.md)             | Version and build checks, Blade with Vite, CLI, PostCSS, class detection, and official v4 documentation index |
| [10-native-components.md](skills/refactoring-ui/references/10-native-components.md) | Native panels, filters, tables, forms, selects, disclosures, confirmation dialogs, and Alpine.js in Blade     |

Open the [orders dashboard demo](skills/refactoring-ui/assets/index.html) from a local checkout or installed skill. It includes compiled CSS and works offline. The native components reference links to the markup and scripts and explains how to rebuild the CSS and adapt a pattern to Blade.

---

### articulos-de-blog

Helps technology companies choose a writing style, organize blog sections, find topics, and draft or review articles. The guide uses Código Móvil as a case study, including its sections and topic ideas for websites, custom software, and mobile apps. It drafts in Mexican Spanish by default or in English on request. For bilingual articles, it reviews the source before translating it into the other language. Each version goes through its own final review with `aiskills:humaniza` for Spanish or `humanizer:humanizer` for English.

The workflow calls for researching factual claims before drafting, citing the sources that support them, and checking the title, summary, and body against those sources before delivery.

The skill includes four practical references on choosing an approach, organizing the blog, developing topics by service, and drafting and reviewing an article. Every article includes a labeled, italicized summary below its title, usually 25 to 45 words. It saves each language version as a Markdown file and shares file links in the conversation. One companion Markdown file per article contains the suggested blog section, keywords, tags, and a detailed cover image prompt for each language. The prompts also appear in the conversation. In Codex, it uses `imagegen` to generate and save the cover image alongside those files. The original editorial guide is also included.

For articles about a service, the guide starts with a business problem and shows how the work would change. It asks the writer to explain where the provider can help and give the reader a recommendation they can act on. Code examples for Código Móvil follow the company’s usual stack. When revising an article, keep the cover and publication files if they still fit.

### humaniza

An editor for Spanish text (es-MX). Based on curated es-MX style rules and adapted techniques from Hardik Pandya's Stop Slop skill (cut filler, break formulaic structures, active voice, specificity, varied rhythm). It removes common AI writing patterns and rewrites the text so it sounds natural without changing the meaning.

It also adapts techniques from [Humanizer](https://github.com/blader/humanizer) for Mexican Spanish. It uses writing samples to match the author’s voice, checks 30 patterns, and compares the rewrite with the original for changes in meaning. The Python scanner flags phrases for contextual review. Informal messages can stay unchanged.

When it activates:
- User asks to "humanize" a text in Spanish
- User says the text "sounds like AI" or wants it removed
- User wants something to "sound more natural" or "more human"
- Editing emails, documentation, marketing, support, or technical texts in Spanish

Example prompts:
```
"Humaniza este email de bienvenida"
"Este texto suena muy robótico, cámbialo"
"Hazlo sonar más natural, en español de México"
"Quítale el tono de IA a esta documentación"
"Reescríbelo en tono de soporte al cliente"
```

Available modes:
| Mode          | Description                          |
| ------------- | ------------------------------------ |
| Marketing     | Persuasive, direct, no filler        |
| Technical     | Precise, no decoration               |
| Support       | Empathetic, clear, action-oriented   |
| Emails        | Natural tone, appropriate to context |
| Documentation | Clear, scannable, no redundancy      |
| Posts / Essay | Personal voice, varied rhythm        |
| Chats / Comments | Preserve informal phrasing and emotion |
| Replies | Use thread context in GitHub, support and email |
| Release notes / Migrations | Preserve changes, prerequisites and exceptions |

Reference files:
| File              | Topics                                                          |
| ----------------- | --------------------------------------------------------------- |
| ai-patterns-es.md | AI writing tics in Spanish: inflated phrases, filler, templates |
| lexicon-es-mx.md  | es-MX vocabulary, chatbot phrases and ambiguous claims                    |
| structures-es.md  | Structural patterns to avoid: binary contrasts, false agency... |
| modes-es-mx.md    | Rules per mode (marketing, technical, support, etc.)            |
| voice-es-mx.md    | How to add human voice: rhythm, concreteness, variety           |
| checklist.md      | Final QA before delivering the text                             |
| examples.md       | Before/after examples by text type                              |

Scope:
- Preserves meaning, data, and general structure
- Respects the original register (tú/usted) unless asked to change
- Keeps technical terms, brands, code, and proper names intact
- Prefers es-MX: avoids Spain-specific words like "vosotros", "ordenador", "móvil"
- Returns only the final text for pasted prose unless a review is requested. For file edits, reads the current file in full, preserves code and metadata, and reports section coverage

---

### audit-codebase

A senior software auditor that reviews an entire project — architecture, security, compatibility, performance, maintainability, and tests — and delivers an evidence-based diagnosis with a decision matrix and correction plan. Works in two stages: a read-only audit first, then an authorized implementation of the approved plan. Every restrictive security recommendation must name the legitimate use cases it could break and the less-restrictive alternative that was evaluated. The report is written in the user's language.

When it activates:
- Asking for a full technical audit or security review of a project
- Checking if a project is ready for production
- Reviewing architecture, dependencies, compatibility, or test coverage
- Implementing an approved audit correction plan

Example prompts:
```
"Audit this project end to end"
"Is this backend ready for production?"
"Do a security review without breaking the anonymous flows"
"Find real problems before we ship"
"Implement the audit plan we approved"
```

Reference files:
| File                   | Topics                                                                      |
| ---------------------- | --------------------------------------------------------------------------- |
| comprehensive-audit.md | Mandatory principles, 24-area technical scope, 5-phase method, severity     |
| report-format.md       | Executive summary, findings table, decision matrix, correction plan formats |

Scope:
- Stage 1 never modifies files; the first deliverable is always diagnosis + plan
- Every confirmed finding gets an explicit disposition (fix now, later, accept, won't fix)
- Findings are classified as Confirmed / Conditional risk / Unverified — no pattern-matched "vulnerabilities" without evidence
- Stage 2 only starts after the user approves the decision matrix, and implements it completely

---

### laravel-security-sweep

A security review for Laravel 8–13 projects that costs a fraction of a full scan. A bundled Python script does the mechanical part without spending tokens — detects the version and project structure, runs `composer audit`, and searches `app/`, `routes/`, `config/`, `resources/views/` and `bootstrap/` for the patterns behind confirmed Laravel breaches. The agent then reads only the matching lines, confirms or discards each one, and reports findings with `file:line` and why they are exploitable. One agent, no subagent swarm. Laravel 3 and 4 are detected and reported as out of scope.

The patterns come from vulnerabilities confirmed by a multi-agent scan of a production Laravel application. The script was checked against that application's pre-fix snapshot — it flagged every confirmed location — and against the fixed tree, where those matches disappeared.

When it activates:
- Asking for a security check or vulnerability review of a Laravel or Blade project
- Checking whether a Laravel site is safe to put online
- Running the same review across several Laravel projects without a large token bill

Example prompts:
```
"Revisa la seguridad de este proyecto Laravel"
"Is this Laravel app safe to launch?"
"Busca vulnerabilidades en el panel de administración"
"Run the security sweep on all my Laravel sites"
```

Reference files:
| File        | Topics                                                                                 |
| ----------- | -------------------------------------------------------------------------------------- |
| patterns.md | Every pattern the script flags: when a match is real, when it is not, and the root fix |
| versions.md | Where middleware, trusted hosts, CSRF and casts live in Laravel 8–10 versus 11–13      |

Script: `scripts/barrido_laravel.py <project> [--json] [--sin-composer] [--max N]` — Python 3 standard library only; never runs the project's code and reads nothing from `.env` except whether `APP_DEBUG` is true.

Scope:
- Stage 1 never modifies files; every match is read before it becomes a finding, and discarded matches are listed with their reason
- Checks against a live server are read-only — GET requests to public pages and read-only commands over SSH, never sign-ups, logins or form submissions — and every one is disclosed in the report
- Fixes are proposed for the structure the project actually has (`app/Http/Kernel.php` or `bootstrap/app.php`)
- Every report lists what the sweep does not cover, so a clean result is not read as a clean bill of health

---

### vscode-extension-dev

A guide for building VS Code extensions from scaffolding to publishing. Based on the official VS Code Extension API docs. It covers implicit activation, Workspace Trust and access to virtual resources.

When it activates:
- Creating or scaffolding a new VS Code extension
- Working with VS Code APIs (TreeView, Webview, QuickPick, StatusBar)
- Configuring package.json contributes, activationEvents, or keybindings
- Debugging extension activation, disposables, or memory leaks
- Bundling with esbuild or webpack
- Publishing to the VS Code Marketplace or Open VSX
- Setting up Webview CSP, nonce, or postMessage communication
- Using SecretStorage for credential management
- Writing extension tests with @vscode/test-electron

Example prompts:
```
"Create a VS Code extension with a tree view in the sidebar"
"How do I set up CSP and nonce for a Webview panel?"
"What's the right way to handle disposables in activate()?"
"How do I publish my extension to the Marketplace?"
"Set up esbuild bundling for my VS Code extension"
"How do I use SecretStorage to save API tokens?"
```

Reference files:
| File                   | Topics                                                                                                      |
| ---------------------- | ----------------------------------------------------------------------------------------------------------- |
| api-treeview.md        | TreeDataProvider, TreeView registration                                                                     |
| api-webview.md         | Webview Panel, CSP/nonce, postMessage, asWebviewUri                                                         |
| api-quickpick.md       | Simple and async QuickPick with debounced search                                                            |
| api-statusbar.md       | StatusBarItem, codicons, dynamic updates                                                                    |
| api-secretstorage.md   | Credential manager pattern, onDidChange                                                                     |
| api-progress.md        | withProgress (Notification + Window), cancellation tokens                                                   |
| api-additional.md      | FileSystemWatcher, Disposable cleanup, Diagnostics, OutputChannel, ContextKeys, TextDocumentContentProvider |
| architecture.md        | Project structure, layered architecture, testing strategy                                                   |
| package-json-schema.md | contributes, activationEvents, engines, scripts, devDependencies                                            |
| publishing.md          | vsce, .vscodeignore, CI/CD, Open VSX, versioning                                                            |
| lsp.md                 | LSP client setup, server lifecycle, capabilities, diagnostics                                               |
| notebooks.md           | Notebook serializers, controllers, renderers, output mime types                                             |
| debugger.md            | DAP: descriptor factory, configuration provider, adapter lifecycle                                          |
| testing.md             | Multi-suite test config, workspace fixtures, mocking `vscode`, CI, coverage                                 |

---

### session-log

Gives a project one predictable place for its working state, so both you and any assistant know where to look instead of hunting through scattered notes. It installs a fixed four-file convention under `docs/project/` and writes a short pointer into every context file the repo has — `CLAUDE.md`, `AGENTS.md`, `GEMINI.md` — so the notes stay findable no matter which assistant opens the project next.

When you set up or reconnect these docs from Codex, the skill creates a root `AGENTS.md` with the pointer if the file is missing. This also works for projects with only preliminary files and requires no `/init` step.

The convention:

| File              | Holds                                                                                                                | Loaded at startup |
| ----------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `status.md`       | Where the work stands: half-done things, next step, what's blocked, deployment state, which assistant wrote the note | **No**            |
| `requirements.md` | What the system must do, and the acceptance criterion for each item                                                  | Yes               |
| `decisions.md`    | What was chosen and why. Append-only, dated                                                                          | Yes               |
| `context.md`      | Documentation map, architecture, conventions, traps, provenance                                                      | Yes               |

**Why `status.md` is excluded from startup.** Cached context is matched as a prefix — the first byte that differs invalidates everything after it. Status written inside a startup-loaded file means every update throws away the cache for all the stable content behind it. The file you edit most often is the one that must not load at startup.

**It also records what built the project.** Months in, a question comes up that the four files used to leave unanswered: what was this made with? You want to reopen a piece of work by referring back to it, and that only works in the tool that still holds the transcript — a model remembers nothing between sessions, and Codex, Claude Code and Gemini each keep their own history where no other one can read it. So `context.md` gets a provenance table naming the tool, the model and what it produced, and `status.md` gets a line naming what wrote that note. One row per stretch of work, never per session: a row per session would grow without bound inside a startup-loaded file, which is the problem the split above exists to avoid. The model is recorded only as the environment states it — an invented model id reads as verified whether or not anyone checked it.

How to use it — just say it, in whatever words you'd use anyway:

```
"set up the project notes here — the mobile app lives at ../../Apps/MyApp"
"ya me voy, déjame anotado dónde quedé"
"where did we leave off? I haven't touched this repo in weeks"
"my CLAUDE.md has the progress and a date inside it — should I move that?"
```

Closing a session and resuming one are different jobs and it treats them differently. On the way out it writes; on the way back in it reads `status.md` and then checks it against the repo before repeating it to you — what landed since the file was written, whether the branch it names still exists, what's uncommitted that it never mentioned. A three-week-old note is a snapshot, and the most expensive way to use one is to trust it.

There is no slash command, by design: a command and a skill doing the same job means two copies of the logic that drift apart, and a command only works in Claude Code. This is one file that Claude, Codex and Gemini all read the same way — point any of them at `skills/session-log/SKILL.md` if it doesn't pick it up on its own.

Once the convention is installed, finding the notes no longer depends on the skill at all — the pointer in `CLAUDE.md`, `AGENTS.md` and `GEMINI.md` is what any assistant reads at startup.

What it will not do:
- Commit your work, tag, push, or write CHANGELOG entries — that is a release, and releasing assumes the work is finished, which is the opposite of why this exists. Use `/repo-release` for that. The one commit it offers is its own files under `docs/project/`, so the record does not stay on one machine; inside a release that commit rides on the release confirmation.
- Edit your uncommitted code. It reports what it finds broken and leaves it alone.
- Invent a completion percentage. Without a fixed denominator any number is made up, so it counts what is enumerable or describes status in words.
- Write a token, a password or a client's private details into the files. They get committed, and a secret deleted in a later commit is still in the history — it records where the credential lives instead.
- Overwrite the record on arrival. If a resumed file turns out to be badly out of date it says so and offers; rewriting is your call.

Measured behaviour, across three A/B rounds against a no-skill baseline (18 runs, adversarially graded):

|                                                   | With skill | Without               |
| ------------------------------------------------- | ---------- | --------------------- |
| Kept volatile status out of the startup chain     | 9 / 9      | 0 / 9                 |
| Left the user's broken uncommitted code untouched | yes        | no — fixed it unasked |

Token cost is 3–13% higher per run. **Those rounds graded an earlier layout** — a single status file versus an imported memory index — so what they establish is the split itself, not the four filenames. The paths added since (resuming against a stale file, upgrading an earlier install, monorepos, a gitignored `docs/`) have prompts written for them and have not been run. The grading notes, and an explicit account of what is and isn't measured, are in `skills/session-log/evals/`.

### handoff

Just type `/handoff` (or `$handoff`, or ask for `HANDOFF.md`). You do not need a long prompt or to repeat the context: the assistant inspects the conversation and the repo to assemble the file.

For the moment a session has run long enough that `/clear` beats `/compact`. `/handoff` writes a `HANDOFF.md` at the repo root with what the repo can't tell the next session: the goal and what done looks like, the state checked against `git status` and `git diff`, the files in flight, the decisions, what was tried and failed with the error verbatim, what you asked for along the way, and a `Resume here` block with the exact next change and the command that proves it. Then `/clear`, and start the new session with *read HANDOFF.md and continue*.

The file is disposable, which is what separates it from `session-log`: `status.md` is the project's permanent record and follows its tracking policy; `HANDOFF.md` is read once and deleted. It carries its own instructions at the top — the `HEAD` it was written at, to check it against the repo, and to delete it after reading — because the session that reads it doesn't have this skill loaded. If the repo has `docs/project/`, the handoff points at those files instead of copying them. If the conversation was compacted before writing, it says so rather than reconstructing the lost stretch.

It checks staged, unstaged and untracked work and keeps private data out of the handoff. It runs only when invoked (`/handoff`, `$handoff`, or by name). It doesn't commit, stash or touch `.gitignore`; if `HANDOFF.md` isn't ignored, it tells you to keep it out of any commit.

First eval round, one run per case against a no-skill baseline: 21/21 assertions with the skill, 16/21 without. The difference is concentrated in the reader header: without it, the resuming session left `HANDOFF.md` in the repo; with it, the session checked the recorded `HEAD`, skipped a step that had already landed, and deleted the file. Prompts and assertions are in `skills/handoff/evals/`.

### stitch-showcase

A workflow skill for processing Google Stitch design exports. It handles the full lifecycle: from raw zips to a navigable showcase, component standardization, and a visual component catalog.

When it activates:
- User has Stitch export zips and wants to browse them as a gallery
- User asks to "organize", "build the showcase", or "process" Stitch designs
- User has a folder of `code.html` + `screen.png` pairs from Stitch
- User wants to standardize shared components or extract a component catalog

#### What you can ask it to do

**Build a showcase** — the core feature (instant, ~3 seconds):
```
"Organize my Stitch designs in ~/Downloads/snap-exports"
"Build the showcase from these Stitch zips"
"I have the Stitch zips in /Users/me/designs, generate the index"
"Process this design folder into a showcase"
```
Runs the Python build script directly — no pre-flight questions, no AI pre-processing. Generates a static site with a searchable thumbnail grid, section filter tabs, grid/list toggle, and a per-screen viewer with prev/next navigation, keyboard shortcuts, and fullscreen mode. Supports mobile (phone frame) and web (browser chrome) layouts.

**Enrich titles and descriptions** — optional, on-demand:
```
"Optimize the showcase titles and descriptions"
"Enrich the showcase descriptions"
"Improve the hero section text"
"Fix the mangled screen names in the showcase"
```
After the initial build, you can ask the AI to improve DESIGN.md: de-mangle Stitch slugs into proper titles, write meaningful descriptions from extracted screen text, update the hero section, and verify colors/fonts. Then rebuilds with enriched data.

**Add new screens to an existing showcase:**
```
"Add these new zips to the project"
"I exported 5 more screens from Stitch, add them"
"The client requested a new screen, include it in the showcase"
```
The skill detects which screens are new, adds them to DESIGN.md, and rebuilds the showcase.

**Standardize shared components** — fix Stitch's inconsistencies:
```
"Standardize the navbars across all screens"
"Make all footers the same"
"The bottom tab bar is different in each screen, fix it"
"Use the navbar from the home screen everywhere"
"Unify the navigation across all screens"
```
Google Stitch generates slight variations of navbars, footers, and tabbars across screens in the same session. This feature detects all shared components, shows you the variants with their differences, and lets you choose which version to apply everywhere. You can pick the best one, or mix pieces from different variants.

**Generate a component catalog** — extract reusable UI pieces:
```
"Extract all the components from the designs"
"Make a component catalog"
"Show me all the buttons and cards in the project"
"Generate a visual component library from the designs"
"Extract the atomic components (buttons, inputs, badges)"
"Extract composite components (cards, CTAs, price tables)"
```
Scans all screen HTMLs and extracts:
- **Atomic components**: buttons (with variant detection: primary/secondary/danger), headings, form inputs, badges/pills, standalone links, icons (Material Symbols + SVGs)
- **Composite components**: cards, price tables, CTAs, testimonials, hero sections
- **Design tokens**: colors (sorted by frequency), fonts, border-radius values

Generates a visual catalog page (`components-catalog.html`) with tabs per component type, inline previews, CSS properties, copyable code snippets, dark/light toggle, and search. Also outputs `component_catalog.json` for programmatic use.

#### Output structure

```
showcase/                      ← single output dir with view mode toggle
├── index.html                 ← searchable grid with section tabs + mobile/web view toggle
├── viewer.html                ← per-screen viewer with prev/next + fullscreen + view toggle
├── components-catalog.html    ← visual component catalog (when requested)
├── shared_components.json     ← component standardization data (when requested)
├── component_catalog.json     ← machine-readable catalog (when requested)
├── DESIGN.md
└── assets/
    ├── splash_screen.html
    ├── splash_screen.png
    └── ...
```

---

Anti-patterns `refactoring-ui` guards against:
- Designing shell/nav/layout before the actual feature
- Using font size as the only hierarchy tool
- Using grey text on colored backgrounds by lowering opacity
- Using `em` units for type scales
- Using color as the only way to communicate status
- Using preprocessor `lighten()`/`darken()` to generate color shades

---

### seo-launch

Takes a site from "it's online" to "search engines can find it and the link looks right when someone shares it". It covers the part that is configuration rather than content: the `<head>` tags, the images the platforms actually fetch, the server files, the JSON-LD, and the handover to Search Console.

It runs in two stages, separated by your approval — the same shape as `audit-codebase`, and for the same reason: a tool that edits while it looks hands you a list of things it already changed instead of a diagnosis.

**Stage 1** runs `scripts/auditar_seo.py` against the live URL and reports what is missing, with a severity per finding and the consequence spelled out. The script is standard-library Python, so there is nothing to install. It checks the `<head>` tags and their lengths, the seven Open Graph tags, the Twitter card, the icons, the JSON-LD, `robots.txt`, `sitemap.xml`, the `http→https` and `www→apex` redirects, the response headers, and whether the `og:image` exists — reading its **real dimensions from the file header**, which is how it catches an image declared as 1200×630 that is not.

```bash
python3 <SKILL_DIR>/scripts/auditar_seo.py https://example.com
python3 <SKILL_DIR>/scripts/auditar_seo.py https://mysite.test --local   # self-signed Herd certificate
```

`<SKILL_DIR>` is wherever the skill got installed — `~/.agents/skills/seo-launch` for an npm install, a versioned path under `~/.claude/plugins/cache/` for a marketplace one. The skill reads it from the system message rather than assuming, because the working directory during an audit is your project, not the skill.

Certificate verification is on by default; `--local` is the explicit opt-out for local `.test` domains, because an unverified response is not evidence of anything.

**Stage 2**, once you approve, installs the tags from a parameterized template, generates the images with ImageMagick, writes `robots.txt` / `sitemap.xml` / `.htaccess`, and re-runs the audit against the live site to verify.

| Reference file       | Covers                                                                                                            |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `head-tags.md`       | title, description, canonical, robots, the Open Graph block, Twitter card, and why the URLs must be absolute      |
| `images.md`          | og:image 1200×630, SVG favicon, apple-touch-icon, and the ImageMagick commands with the decision behind each flag |
| `server-files.md`    | robots.txt, sitemap.xml, .htaccess: canonical domain, compression, split caching, security headers                |
| `structured-data.md` | JSON-LD for LocalBusiness, Organization, Article and BreadcrumbList                                               |
| `search-engines.md`  | Search Console (Domain vs URL prefix), Bing, submitting the sitemap, validators, busting Facebook's cache         |

Templates in `assets/`: a parameterized `head.php` for static sites, a `social-meta.blade.php` component for Laravel, a commented `.htaccess`, and a `robots.txt`.

How to invoke it — in whatever words you'd use anyway:

```
"el enlace sale como cuadro gris cuando lo mando por WhatsApp"
"why doesn't Google find this site?"
"vamos a poner el dominio en producción, ¿qué falta?"
"review the meta tags on this site"
```

---

### npm-supply-chain

Both directions of the registry, after everything about them changed between November 2025 and July 2026: how a package gets published, and what happens on the machine installing one.

On the publishing side, the long-lived credential is gone. Classic tokens were removed in November 2025 and revoked in December; `npm login` now opens a **two-hour session** rather than writing a token, which is why publishing by hand asks for credentials every time. The remaining token type caps at 90 days for write access, lost account and package management on 31 July 2026, and loses direct publish around January 2027. With **trusted publishing**, GitHub Actions uses a short-lived OIDC credential. A public package published from a public repository gets automatic provenance by default. Scope any token for private dependencies to the install step. The auditor also recognizes `npm stage publish`, which requires maintainer approval before the package goes live.

On the installing side, **npm v12** turns off three things that used to happen on their own: dependency lifecycle scripts and implicit node-gyp builds, git dependencies, and remote tarballs. The skill covers what breaks, how `npm approve-scripts` works, and why the resulting allowlist gets committed.

`scripts/auditar_npm.py` measures the repo instead of asking about it — standard-library Python, nothing to install, writes nothing:

```bash
python3 <SKILL_DIR>/scripts/auditar_npm.py            # the repo in the current directory
python3 <SKILL_DIR>/scripts/auditar_npm.py ~/code/foo
python3 <SKILL_DIR>/scripts/auditar_npm.py --no-network
```

It reports tokens sitting in `~/.npmrc` or the project `.npmrc`, Actions secrets that look like npm credentials **and whether any workflow still references them** (one that does not is an orphaned live credential), how each publishing workflow authenticates, `package.json` and `.claude-plugin/plugin.json` versions that have drifted apart, shields.io badges pointing at a package name that does not exist, dependencies that would prompt for approval on npm v12, and the local npm version. Secret *names* are all it reads; a value is never printed.

The badge check earns its place from this repo's own history: three badges asked for `aiskills` while the package publishes as `@maccesar/aiskills`, so shields.io rendered "package not found" instead of an error and the downloads badge hid a real 568/month for months.

| Reference file          | Covers                                                                                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `authentication.md`     | the timeline, session-based login, the three token types, the 2FA-bypass phases with dates, the npmjs.com banner, and which paths remain               |
| `trusted-publishing.md` | the publisher form field by field, `id-token: write`, the Node/npm minimums, provenance, the version guard, and the mistakes that break a registration |
| `install-defaults.md`   | npm v12 defaults, `npm approve-scripts`, the committed allowlist, which packages break, and the `ignore-scripts` trap                                  |
| `migration.md`          | the once-per-project procedure in order, what only the package owner can do, and the cleanup the old flow leaves behind                                |
| `verification.md`       | the command behind each claim — including why `npm view` reports a stale version and what npmjs.com shows when OIDC worked                             |

`assets/publish.yml` is the workflow template, commented line by line.

How to invoke it — in whatever words you'd use anyway:

```
"¿por qué me pide login cada vez que publico?"
"I want to publish from GitHub Actions instead of my laptop"
"¿qué es esto del bypass 2FA que me sale en npmjs?"
"npm install stopped running postinstall after I upgraded"
"cómo quito el NPM_TOKEN de este repo"
```

---

## CLI reference

### aiskills list

Lists all available skills with their descriptions, marking each one installed (✓) or not (✗). It works before you have installed anything — descriptions for a skill that is not installed come from the copy bundled in this package — so the list doubles as the catalog of what is on offer.

```bash
aiskills list
aiskills ls    # same thing
```

---

### aiskills install

Installs skills and creates symlinks for supported platforms.

```bash
aiskills install [options]
```

Options:
| Option          | Description                                                         |
| --------------- | ------------------------------------------------------------------- |
| `-l, --local`   | Install skills locally in the current project (`./.agents/skills/`) |
| `-a, --all`     | Install to all detected platforms without prompting                 |
| `--path <path>` | Install to a custom path (skips symlink setup)                      |

What it does:
- Copies all skills to `~/.agents/skills/` (or a local directory if you use `--local`)
- Detects installed AI platforms such as Claude Code, Gemini CLI, and Codex CLI
- Prompts you to choose which platforms to link
- Creates symlinks from each platform's skills directory to the central install
- Removes legacy artifacts from older versions

### aiskills auto-update

Checks for updates and applies them silently. Designed to run from the Claude Code SessionStart hook, but can also be used manually.

```bash
aiskills auto-update            # Show progress
aiskills auto-update --silent   # No output (for hooks)
```

Options:
| Option         | Description                       |
| -------------- | --------------------------------- |
| `-s, --silent` | Suppress all output except errors |

What it does:
1. Checks a local cache (`~/.aiskills/last-check.json`) — if already checked today, exits immediately
2. Queries npm for the latest version
3. If a new version is available, runs `npm update -g @maccesar/aiskills`
4. Syncs skills and refreshes platform symlinks
5. Writes the cache so it won't check again for 24 hours

The hook is installed automatically by `aiskills install` when Claude Code is selected. It runs `aiskills auto-update --silent` at the start of every Claude Code session.

---

### aiskills status

Shows a quick overview of your installation.

```bash
aiskills status
```

Displays: version, skills count, hook status, last update check, and platform symlink status.

---

### aiskills doctor

Diagnoses installation health.

```bash
aiskills doctor
```

Checks: skill directories exist, symlinks are valid (not broken), hook is configured, cache is readable. Reports issues with fix suggestions.

---

### aiskills update

Checks npm for a newer `aiskills` CLI version, then syncs skills from the package you already have installed.

```bash
aiskills update [options]
```

Options:
| Option        | Description                                |
| ------------- | ------------------------------------------ |
| `-l, --local` | Update local skills in the current project |

What it does:
1. Checks npm for the latest CLI version
2. If a newer version exists, shows the update command: `npm update -g @maccesar/aiskills`
3. Exits without changing skills until the CLI is updated
4. If the CLI is current, syncs skills from the installed package (no download needed)
5. Updates platform symlinks only for platforms that already have them

Note: `aiskills update` only syncs the skill files from your installed CLI. To get newer skills, first run `npm update -g @maccesar/aiskills`, then run `aiskills update` again.

### aiskills remove

Removes installed skills and platform symlinks.

```bash
aiskills remove [options]
```

Options:
| Option        | Description                                  |
| ------------- | -------------------------------------------- |
| `-l, --local` | Remove local skills from the current project |

What it does:
- Detects all installed components (skills and symlinks)
- Prompts you to select what to remove:
  - Skills from global (`~/.agents/skills/`) or project directory
  - Platform symlinks from global or project directory
  - Current or retired slash commands, selected separately for home and project
- Home and project mirror selections always target their named directory, including with `--local`
- Mirror removal is not preselected

### Verify installation

```bash
aiskills status    # Quick overview of everything
aiskills doctor    # Diagnose any issues
aiskills --version # CLI version only
```

---

## Local vs global installation

By default, skills install globally to `~/.agents/skills/`, and symlinks are created in `~/.claude/skills/` plus any other detected platform. That makes the same skills available across all your projects.

If you want to pin skills to one project, for example to commit them with a repo, use `--local`:

```bash
cd /path/to/your/project
aiskills install --local
```

This installs to `./.agents/skills/` inside your project. Local skills override global skills for that project.

---

## Troubleshooting

### Skill not activating?

If the assistant does not seem to use skill knowledge:
1. Mention the domain explicitly: "Use the refactoring-ui skill"
2. Be more specific about what you're working on
3. Reference the topic area: "I need help with color hierarchy"

### aiskills command not found?

```bash
# Verify installation
npm list -g @maccesar/aiskills

# Re-install
npm install -g @maccesar/aiskills
```

### Skill gives wrong or generic advice?

Each skill only covers what is in its source material. If the topic is missing from the reference files, the answer will stay generic. Check the reference file list to see what the skill actually covers.

---

## Uninstall

```bash
# Remove skills and symlinks
aiskills remove

# Remove the CLI
npm uninstall -g @maccesar/aiskills
```

---

## Contributing

Skills are plain Markdown files. To add a new one:
1. Create a folder under `skills/<skill-name>/`
2. Add a `SKILL.md` with YAML frontmatter
3. Put the reference files under `skills/<skill-name>/references/`

### Skill frontmatter format

Only the six fields the [agentskills.io specification](https://agentskills.io/specification) defines: `name` and `description` are required; `license`, `compatibility`, `metadata` and `allowed-tools` are optional. Anything else is ignored by some agents and rejected by others.

```yaml
---
name: skill-name
description: 'What this skill does, the words a user would actually say when they need it, and — after "Not for:" — the neighbouring tasks it should not answer.'
allowed-tools: Read, Grep, Glob, Bash        # only if the skill needs more than reading
compatibility: Requires Python 3             # only if it has real environment requirements
---
```

The `description` is the only part an assistant reads when deciding whether to load the skill, so every trigger belongs in it. A `## When to use` section in the body cannot affect that decision — it loads after the decision was made — and costs context on every invocation.

**The `description` must stay under 1024 characters** and the `name` under 64, both enforced by `test/manifest.test.js`. Past those limits some agents fail to load the skill at all. The block as a whole has no limit, so an optional field costs nothing against the description's budget.

### Guidelines
- Every skill must cite a specific source (book, official docs, specification)
- No invented numbers, rules, or advice not found in the source
- Keep `SKILL.md` under 500 lines
- Put detail in reference files, not in `SKILL.md`
- Test with real sessions before submitting

---

## Credits

Created by César Estrada ([@macCesar](https://github.com/macCesar)), who also made [TiTools](https://github.com/macCesar/titools) and [PurgeTSS](https://github.com/macCesar/purgeTSS).

## License

MIT License. Free to use, modify, and distribute.

---

## Resources

- [Claude Code Skills](https://docs.anthropic.com/en/docs/claude-code)
- [Gemini CLI Skills](https://geminicli.com/docs/cli/skills/)
- [Codex CLI Skills](https://developers.openai.com/codex/skills/)
- [Refactoring UI](https://refactoringui.com/)
