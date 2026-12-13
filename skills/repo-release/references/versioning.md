# Repository versioning

1. **Detect version source** (first match wins):
   - `package.json` → npm (`npm version --no-git-tag-version`)
   - `tiapp.xml` → Titanium. Edit only the **top-level** `<version>` element; never touch `<module version="...">` entries.
   - `composer.json` → PHP (edit `"version"` if present; many composer projects are versionless)
   - `Cargo.toml` → Rust (edit `[package] version = "X.Y.Z"`)
   - `*.podspec` → CocoaPods (edit `s.version`)
   - None → **versionless** mode (commit + push + optional tag).

   **Then check for secondary version files.** They accompany the primary one, they do not replace it, and they must reach the **same** number in the **same** commit:
   - `.claude-plugin/plugin.json` → a Claude Code plugin manifest. Claude Code compares this `"version"` field to decide whether to invalidate its cached copy of the plugin, so a repo that ships both to npm and to a plugin marketplace can publish new code while marketplace users keep running the old one indefinitely. This is not hypothetical: a project shipped 2.6.0 to npm with `plugin.json` still reading 3.0.0, and the marketplace announced a version that did not exist. If the repo also has a CI job that compares the tag against its version files, an unbumped `plugin.json` fails the release outright.

2. **Detect CHANGELOG strategy:** if `CHANGELOG.md` exists and has `## [Unreleased]` → **promote mode**; if exists without it → **generate mode**; if missing → **skip CHANGELOG entirely** (do not create one without asking).

## Decide the next version

Look at **both** sources of changes and take the highest level:

- Existing commits since the last tag (from `git log`).
- The N **proposed** semantic commits from Step 1.5.

Apply Conventional Commits rules across that combined set:

- Any `BREAKING CHANGE:` or `!:` → **major**
- Any `feat:` (no breaking) → **minor**
- Otherwise → **patch**

An explicit invocation override (`patch` / `minor` / `major`) takes precedence over the inference.

Check public API, runtime and platform requirements and documented behavior as well as commit labels. Treat confirmed incompatible changes as breaking. Respect an established pre-1.0 convention, prerelease identifiers and maintenance branches. Flag overrides that conflict with compatibility or an existing published version. Never overwrite an existing version.

For versionless projects omit fabricated version edits and release commits. Keep the approved semantic commits, optional tag and push. Check every secondary version and generated lockfile against the final approved version before tagging. Preserve independent dependency versions. Resolve disagreement between manifests, registry and tags before computing a new release.
