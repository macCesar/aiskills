# Approval and publication

## Before confirmation

Read repository instructions, requirements, current status, remotes and release conventions. In a review, inspect only. Defer even local edits, builds, metadata changes, fetches and generated files until approval. For AISkills or TiTools, verify shared-engine parity in both checkouts first. Never ship a shared fix with a missing port or regression test. Keep private workspace files private.

Resolve the intended repository's visibility before proposing distribution. On GitHub use `gh repo view "$SLUG" --json visibility -q .visibility`, then `gh api "repos/$SLUG" --jq .visibility` if unknown. If the CLI is unavailable, use an available read-only repository API on the same host. Treat missing, conflicting or inaccessible data as unknown. Never infer public visibility from a URL or absent credentials. Defer only visibility-dependent actions (including any push that would trigger them) until resolved. Continue independent checks and approved safe work.

- Without a remote, plan local commits only. For a non-GitHub remote, follow its verified distribution rules and skip GitHub publication.
- PRIVATE skips tags by default and always skips GitHub Releases. Offer `con tag` / `with tag` only with the exact proposed tag and its downstream effects shown. This modifier can accompany a branch integration choice. Never trigger an automated private GitHub Release.
- PUBLIC or INTERNAL normally includes a tag and GitHub Release. Check local and remote tags and `gh release list --repo "$SLUG" --limit 1`. Warn separately before the first tag and first release. Distinguish empty results from lookup failures. Without `gh`, explain how to complete manual GitHub publication and verify any CI-owned output independently.

Map each output to one producer. Check both extensions of workflow files, branch and tag filters, release events, reusable workflows, CI scripts and registry configuration. Trace the actual triggers, including pushes before tagging. Record the commit, workflow name, event and ref expected for each stage. If automation owns a GitHub Release, skip manual creation. A workflow that only publishes a package does not own the GitHub Release. If CI generates different public text automatically, resolve how to publish the approved wording before triggering it.

Use the conversation language for the plan. Keep each project's artifact language and existing formatting. Review the complete proposed release title and body, PR title and body, and other public prose with `humaniza` for Spanish (including its scanner) or `humanizer` for English when available. If unavailable, flag that and edit directly for accuracy, natural voice and concision. Preserve facts, identifiers, limitations and attribution. Use “ ” for Spanish prose and omit terminal periods in headings.

Present one plan covering the repository, branch, base SHA, destination, exclusions, proposed commits with paths, version decisions, manifest and README edits, full CHANGELOG entry, checks, builds, exact tags, artifacts, automation, channels, visibility, release flags, optional integration and session log. Include the complete exact title and body of each public action before approval. Label shared text once if identical. Show any metadata changes. Include first-release warnings. A read-only review ends here. Otherwise wait for explicit approval. A change to approved copy needs review of that new text. A changed source or publication scope needs an updated plan for affected actions. Do not ask again for unchanged approved actions.

## Execution and verification

1. Recheck HEAD, pending changes, staged paths, branch and remote against the plan. Keep unrelated edits out of commits. Run focused tests, lint and required repository gates before publishing. Review deletions in documentation. Verify lockfiles, manifests, package contents and generated outputs. Capture the full release SHA with `git rev-parse HEAD`. Use the existing checkout. Never reset, stash, duplicate the project or bypass hooks.
2. Recheck [recovery](recovery.md) before each external mutation. Publish only approved refs, in dependency order. Use the project's historical tag spelling. For a new annotated tag, target the exact SHA, for example `git tag -a "$TAG" "$SHA" -m "$ANNOTATION"`. Never push all tags. Verify the remote branch and peeled tag after the push. If creating a release also creates its tag, use the full SHA as target. For a verified existing remote tag use `--verify-tag`.
3. For manual GitHub publication, write the approved body verbatim to a UTF-8 file outside the checkout after approval. Use `gh release create "$TAG" --repo "$SLUG" --verify-tag --title "$TITLE" --notes-file "$NOTES"` for a verified tag. Supply exact asset paths, never globs. Honor drafts and prereleases. Use `--latest=false` for older stable lines where appropriate. Never promote a beta or displace a newer stable release by accident. Review actual CLI support before using flags.
4. Match runs using `gh run list --repo "$SLUG" --workflow "$WORKFLOW" --commit "$SHA" --json databaseId,headSha,headBranch,event,status,conclusion,url`. Verify event, ref and run time against the approved trigger, including retries. Watch each matching ID with `gh run watch "$ID" --repo "$SLUG" --exit-status`. An unrelated green run, a queued run or no visible run is insufficient. On failure inspect logs and apply recovery before continuing.
5. Read the release back from the intended remote. Compare the title, body, tag, SHA, visibility, draft/prerelease/latest state, exact asset names and sizes. Download each expected asset to a fresh temporary destination and compare `shasum -a 256` with the built file or trusted CI digest. Read each registry directly at the approved version. For npm use [npm verification](#npm-verification).
6. Report verified and pending channels separately. Record evidence in an existing project log under its tracking policy and run `git status --short`. Report outstanding paths and the reason. A post-release notes commit never changes the release SHA.

## npm verification

For a public npmjs package, retain the approved build's `npm pack --dry-run --json` output in a temporary file outside the checkout before publication. Use the same packaging inputs as CI, including generated assets. For recovery use the original evidence or a reproducible build from the approved SHA. Never derive the expected report from the downloaded archive.

After a successful publish, run the read-only [verifier](../scripts/verify_npm.py) with the intended distribution tag (default `latest`):

```sh
python3 "$SKILL_DIR/scripts/verify_npm.py" "$PACKAGE" "$VERSION" "$SHA" "$PACK_JSON" --tag "$DIST_TAG" --timeout 600
```

The JSON result reports verified (exit 0), error (1), or pending after the retry budget (2 with a pending result). Invalid CLI arguments also exit 2 with usage text. A missing gitHead is reported as unavailable. Verify provenance independently before claiming it. A digest or file mismatch requires investigation, including differences in build inputs or archive encoding. Never publish again to fix a verification failure.

Without Python 3, or for other registries, use the configured client. Read `npm view "$PACKAGE@$VERSION" version gitHead dist dist-tags --json --prefer-online`, compare the exact version, commit when present and intended tag, download dist.tarball to a fresh temporary location and compare SHA-512 (base64 SRI), SHA-1 and the file inventory against registry and build evidence. Verify generated files against the approved build. Report any unavailable evidence. For transient metadata or download failures after CI success, retry reads after 5, 10, 20, 40 and then 60 seconds, stopping at the configured budget (default ten minutes). Report pending delivery separately. Authentication failures and conflicting evidence require investigation immediately.
