# Repository versioning

1. **Detect version source** (first match wins):
   - `package.json` → npm (`npm version "$VERSION" --no-git-tag-version`)
   - `tiapp.xml` → Titanium. Edit only the **top-level** `<version>` element; never touch `<module version="...">` entries.
   - `composer.json` → PHP (edit `"version"` if present; many composer projects are versionless)
   - `Cargo.toml` → Rust (edit `[package] version = "X.Y.Z"`)
   - `*.podspec` → CocoaPods (edit `s.version`)
   - None → **versionless** mode (commit + push + optional tag).

   **Then check for secondary version files.** They accompany the primary one, they do not replace it, and they must reach the **same** number in the **same** commit:
   - `.claude-plugin/plugin.json` → a Claude Code plugin manifest. Claude Code compares this `"version"` field to decide whether to invalidate its cached copy of the plugin, so a repo that ships both to npm and to a plugin marketplace can publish new code while marketplace users keep running the old one indefinitely.

2. **Detect CHANGELOG strategy:** if `CHANGELOG.md` exists and has `## [Unreleased]` → **promote mode**; if exists without it → **generate mode**; if missing → **skip CHANGELOG entirely** (do not create one without asking).

## Decide the next version

For **TiTools and AISkills only**, decide the bump for each product before considering alias retirement. Keep deprecated skill aliases across all patch and minor releases without a time limit. When new functionality or new skills independently warrant a major release, include that product's deprecated aliases and their replacements in the removal plan and migration notes for approval. A routine feature addition, a major override alone or a past deprecation notice cannot trigger retirement. Never propose a major bump just to remove aliases.

Look at **both** sources of changes and take the highest level:

- Existing commits since the last tag (from `git log`).
- The N **proposed** semantic commits from the working tree.

Apply Conventional Commits rules across that combined set:

- Any `BREAKING CHANGE:` or `!:` → **major**
- Any `feat:` (no breaking) → **minor**
- Otherwise → **patch**

An explicit invocation override (`patch` / `minor` / `major`) takes precedence over the inference.

Check public API, runtime and platform requirements and documented behavior as well as commit labels. Treat confirmed incompatible changes as breaking. Respect an established pre-1.0 convention, prerelease identifiers and maintenance branches. Flag overrides that conflict with compatibility or an existing published version. Never overwrite an existing version.

For versionless projects omit fabricated version edits and release commits. Keep the approved semantic commits, optional tag and push. Check every secondary version and generated lockfile against the final approved version before tagging. Preserve independent dependency versions. Resolve disagreement between manifests, registry and tags before computing a new release.
