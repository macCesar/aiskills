# Host catalog and acceptance example

Check `composer show maccesar/adminkit`, its locked version, registered routes and `php artisan list`. The example targets AdminKit 5.9.0. Inspect the installed PageCatalog, Composition, Fields and host examples before adapting it. If commands differ, use installed help and record the gap. Do not upgrade dependencies implicitly.

## A host-owned page

Inspect `php artisan adminkit:pages:make --dry-run --no-interaction` before using the optional scaffold. Reuse existing providers. Register the host provider using its Laravel version's conventions. In its boot method accepting `Maccesar\AdminKit\Pages\PageCatalog $pages`:

```php
$title = ['type' => 'text', 'label' => 'Title', 'default' => 'Routes', 'max' => 70, 'required' => true];
$layout = [
    'key' => 'guide', 'label' => 'Guide', 'view' => 'pages.guide',
    'slots' => ['body' => false], 'max' => 8,
    'variants' => [[
        'key' => 'intro', 'group' => 'Text', 'label' => 'Introduction',
        'slot' => 'body', 'view' => 'pages.intro', 'max' => 3,
        'fields' => ['title' => $title],
    ]],
    'initial' => [['key' => 'intro'], ['key' => 'intro', 'data' => ['title' => 'Travel dates']]],
];
$pages->register('tours', 'Tours', ['en'], [$layout], ['title' => $title]);
```

In the host shell for `pages.guide`, escape the SEO title in the head. In the body:

```blade
@foreach ($blocks as $section)
    @include($section['view'], $section)
@endforeach
```

In `pages.intro` use `<h2 id="intro-{{ $id }}">{{ $data['title'] }}</h2>`. Use server-registered views only. Ensure isolated rendering works with one section and no siblings. Provide a complete `sample` view with assets for components that rely on a shell. Keep sample values public and synthetic. A public controller may return `$builder->renderPublished('tours', 'en') ?? view('tours.original')` with an injected `Maccesar\AdminKit\Pages\PageBuilder` and a real host fallback.

## Map the entire inventory

- Keep technical keys stable across label changes. A fixed slot declared true requires exactly one visible compatible section. A flexible slot declared false accepts ordered sections within template and variant limits. Model header and footer according to the design. Use `kind=section` for insertable designs, `nested` plus `container` naming an existing section for dependent pieces, and `demo` for reference-only designs. Explain restrictions in `description`. Check the full gallery separately from filtered add and replace dialogs.
- Define fields per variant with type, label, default, required status and limits. For lists define collection child fields and bounds. Check options, links and authorized references server-side. Never allow arbitrary Blade, HTML, CSS, route handlers or filesystem paths. Keep uploads on a private disk, validate dimensions and MIME, resolve photos through the package, and test fallback and alternate text. Check that **each** changed field affects the intended output and leaves siblings unchanged.
- A page name, section alias, SEO title and public slug serve different purposes. Keep the registered key and locale stable. Only opt into `creatable: true` for authorized templates. For derived pages only, configure an explicit named `slug_route` and a constrained host route returning `$builder->renderSlug($slug, $locale) ?? abort(404)`. Test duplicate slugs, unpublished copies and existing URL precedence.

## A nested design

Insert this before registration in the example above. Create both Blade views first. A missing flexible section view causes the catalog to report an error and omit that section and its dependent cards. A container must point to a section in the same template.

```php
$layout['variants'][] = [
    'key' => 'routes', 'slot' => 'body', 'group' => 'Routes',
    'label' => 'Routes', 'view' => 'pages.routes',
    'fields' => ['items' => [
        'type' => 'collection', 'label' => 'Routes', 'min' => 1, 'max' => 12,
        'fields' => ['title' => $title], 'default' => [['title' => 'Coast']],
    ]],
];
$layout['variants'][] = [
    'key' => 'route-card', 'kind' => 'nested', 'container' => 'routes',
    'group' => 'Routes', 'label' => 'Route card', 'view' => 'pages.route-card',
    'description' => 'Edit cards inside Routes.', 'fields' => ['title' => $title],
];
$layout['initial'][] = ['key' => 'routes'];
```

Use this loop in `pages.routes`. In `pages.route-card` use `<article id="card-{{ $id }}">{{ $data['title'] }}</article>`. The section owns the collection. The gallery can display a single public example independently.

```blade
@foreach ($data['items'] as $item)
    @include('pages.route-card', ['data' => $item, 'id' => $id.'-'.$loop->index])
@endforeach
```

## Rehearse and verify

Inspect migrations with `php artisan migrate --pretend --no-interaction`. Apply only authorized changes. Enable `adminkit.page_builder.enabled` in the intended environment. Check menu registration and permissions. From the host run:

```sh
php artisan adminkit:pages:list --no-interaction
php artisan adminkit:pages:validate --no-interaction
php artisan adminkit:pages:sync --dry-run --no-interaction
```

Reconcile expected page and language pairs before running sync without the dry-run flag. Sync creates missing pairs. It does not import revisions. Repeat the simulation to check idempotence. On validation failure inspect unavailable views, field defaults, invalid slot order and missing containers, correct the source and repeat before writing.

The gallery can render Blade directly. For PNGs configure an invokable `adminkit.page_builder.capture` converting sample HTML to PNG bytes, allow only approved asset origins and serve the public disk. Run `php artisan adminkit:pages:previews --dry-run --no-interaction`, then omit the dry run if configured and authorized. Check each image URL, dimensions and clipping. Change `assets_version` and regenerate when shared CSS or partials change. Keep drafts and private media out of public previews.

Use an isolated database and fake storage. Exercise independent duplicate sections, reorder, hidden items, preview before save, save, stale save conflict, publish, restore as a new draft and disable. Check anonymous, unverified where applicable, read-only, editor and publisher requests. Confirm private images stay inaccessible until published in visible content. Verify malformed input is rejected and the fallback stays available. Test the editor sidebar and controls at narrow widths. Record failures and recovery with the inventory.
