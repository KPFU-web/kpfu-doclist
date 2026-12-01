# Document Upload List — AGENTS.md

WordPress block plugin: upload and display documents in a list with download links.

## Quick facts

- Block name: `kpfu/doc-uploadlist`, textdomain: `kpfu-doclist`
- Built with `@wordpress/scripts` 37 — run `pnpm run build` after any `src/` changes (build uses `--blocks-manifest`)
- Dev server: `pnpm start` (wp-scripts start, watches src/)
- PHP entry: `document-upload-list.php` calls `wp_register_block_types_from_metadata_collection(__DIR__, __DIR__ . '/build/blocks-manifest.php')` (efficient registration API, WP 6.8+). Base path is the plugin root, not `build/`: manifest keys are folder names relative to the base path
- Loads the textdomain on `plugins_loaded` so block.json title/description/keywords and JS editor strings translate
- Render: static (save.js), `render.php` is empty and unused
- No front-end view script (removed in 0.2.0; block needs no front-end JS)
- No tests, no typechecking, no CI

## i18n

- All user-facing strings use `__('...', 'kpfu-doclist')` in `src/edit.js`
- Two translation layers:
  - `.mo` files (PHP side): block title/description/keywords from `block.json` are translated by core via the textdomain; requires `load_plugin_textdomain` (already in the plugin bootstrap)
  - JED-JSON catalogs (JS side): `languages/kpfu-doclist-<locale>-kpfu-doc-uploadlist-editor-script.json`. Core prints the editor script catalog from a JSON file named by script handle and does NOT convert `.mo`; the JSON must be shipped
- Workflow (all require WP-CLI except the last): `pnpm run make-pot` (regenerates `.pot`, then `scripts/clean-pot.cjs` strips `build/` refs), `wp i18n make-mo <po>`, `pnpm run make-i18n-json` (regenerates the JS catalogs from `.po`, only for locales with real translations)
- Shipped locales: ru_RU (translated), en_US (identity `.po`/`.mo`, no JS catalog)
- Only `src/*.js` strings go into the JS catalog; block.json strings are PHP-side only

## Structure

```
document-upload-list.php   -- plugin bootstrap (textdomain + wp_register_block_types_from_metadata_collection)
eslint.config.cjs          -- extends @wordpress/scripts default, ignores .agents/
pnpm-workspace.yaml        -- pnpm 12 allowBuilds for native deps
scripts/
  clean-pot.cjs            -- strips build/ refs from the generated .pot
  build-script-translations.cjs -- .po to JED-JSON editor catalogs
src/
  block.json               -- metadata, attributes, textdomain
  edit.js                  -- editor UI (React), all i18n strings
  save.js                  -- static front-end markup
  render.php               -- empty, unused
  index.js                 -- registerBlockType
build/                     -- wp-scripts output (incl. blocks-manifest.php), committed
languages/                 -- .pot / .po / .mo / JED-JSON files
```

## Gotchas

- `None` attribute type in block.json allows `null` — documents default to `[]`
- `showFileSize` toggle controls whether size appears next to title in both edit and save
- `formatFileSize` is duplicated in edit.js and save.js (known TODO to extract)
- Package manager is pnpm (not npm): `pnpm install`, `pnpm run ...`. `package-lock.json` was replaced by `pnpm-lock.yaml`
- Plugin zip: `pnpm run plugin-zip`
- Requires WordPress >= 6.8 (apiVersion 3 + metadata collection registration) and PHP >= 7.2.24
- Tested up to WordPress 7.1
