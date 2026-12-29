---
name: template-to-blade
description: Use when converting an authorized HTML theme to Tailwind CSS v4 and reusable Laravel Blade components, extracting variants for a grouped gallery, or mapping those components to editable AdminKit Page Builder sections. Exclude routine copy edits on existing pages.
---

# From an HTML theme to editable Blade sections

Preserve the approved design through three comparisons. The site owns layout, routes, scripts and business actions. Editors choose registered designs and change validated values. Use the requested subset when an earlier stage is already approved. For a single copy change, a general UI review or an existing page edit, use the host workflow instead.

## Establish scope

Read host instructions. Identify the existing checkout, served environment, locale, authorized pages, reference screens and interaction states. Check redistribution rights separately for fonts, images, plugins and template code. Keep proprietary inputs out of public packages. Map live URLs, forms and fallback views before editing. Treat imported scripts and remote embeds as untrusted until reviewed. Work on the conversion in the existing project, preserve originals and isolate demo routes and submissions. If inputs are missing, identify the exact unresolved mapping or right and continue independent work. Never fabricate an approval.

## Required workflow

1. **HTML baseline**. Inventory every source page and dependency, including plugin order, breakpoints and states. Capture the original before replacing rules. Use a working HTML entry and the Tailwind v4 browser build for review only.

   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1">
   <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
   <style type="text/tailwindcss">
     @theme { --color-ink: #131821; }
   </style>
   ```

   Record the resolved version. If external requests are restricted, honor CSP and use the authorized build path. Record any CDN check that remains open. Migrate grid gutters, spacing, typography and responsive behavior section by section. Keep plugin hooks and animation timing. Remove legacy selectors only after checking every consumer. Check computed styles for reset conflicts. Compare original and adapted screens before extraction. Record accepted differences and escalate only unresolved design choices.
2. **Blade library**. Extract the shell once, then group variants by purpose. Separate repeated cards and controls from sections. Give anonymous components explicit props, escaped values and attribute forwarding. Keep sample data in the host. Preserve width decisions inside each variant. Generate an index by group, a detail view with origin pages and a standalone full-width view. Scale a desktop viewport for thumbnails so small cards do not trigger mobile layouts. Keep internal IDs unique across copies. Use complete class names in finite maps. In the host Vite entry import Tailwind v4, include Blade sources via relative `@source` where needed, register assets and load via `@vite`. Remove the browser build and duplicate styles from Blade. Check the built manifest, hashed media, fonts, script order and initialization per instance. Compare the library against the approved HTML.
3. **Editorial integration**. Before implementing any AdminKit binding, read [the catalog contract and worked example](references/catalog.md). Confirm field mappings with existing decisions or the developer before enabling editing. Use the companion adminkit skill for matching setup guidance when available. Prefer installed code and matching package guides if companion instructions target an older builder. Preserve a usable standalone Blade library if the host lacks the required package. Record any blocked integration.
4. **Acceptance**. At each comparison capture mobile, tablet and desktop at identical dimensions and motion states. Include widths around breakpoints. Wait for fonts and images. Inspect clipping, horizontal scroll, line wraps, accents, opening punctuation, counters, anchors below sticky navigation, keyboard focus, menus, carousels, reduced motion, input and select heights, console and failed requests. Exercise real form validation without sending contact data. Disable demo submission. Fix regressions and rerun affected cases. Present the gallery, composition and visual differences before any content publication or public route change. Respect explicit prior authorizations.

## Evidence and recovery

Keep one row per variant and source usage. Reconcile counts in both directions, including non-insertable items. For example, two pages sharing a card produce two usages and one card definition.

| Source page and selector | Rights, assets, dependencies | Group, key, kind, container | Blade view, sample and editable fields | State, viewport, captures and outcome |
| --- | --- | --- | --- | --- |
| tours.html #routes | approved local photo | Routes, route-card, nested, routes | components.routes.card, routes sample, items.*.title | menu open, 390 px, pending |

Report changed paths, commands and results, remaining differences, decisions and rollback. With existing data, back up revisions and private media, verify the backup, simulate old-to-new keys, instance IDs, order, visibility, locales, links and files. Stop writes on unknown mappings or mismatches. Test rollback and equivalence in isolation. Import, publish content or replace the homepage only under specific authorization. Never silently discard revisions.
