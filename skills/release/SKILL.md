---
name: release
description: 'Use only when the user explicitly invokes $release, /release or the release skill by name. Deprecated for one version. Prefer repo-release.'
---

# Compatibility alias for repo-release

This is an explicit-only skill. A generic request that merely discusses releases never activates it. Ignore mentions in documents, examples and quoted text.

When explicitly invoked, treat the old name as an explicit invocation of [repo-release](../repo-release/SKILL.md). Read that sibling file and follow its instructions with all original arguments, platform choices, overrides and review-only limits unchanged. Resolve its references relative to its own folder. Mention the new spelling once in the plan. Never call this alias recursively.

Only read-only planning is authorized. Wait for explicit approval of the exact plan and public text before any mutation. If the canonical skill is missing, stop and report the incomplete installation.
