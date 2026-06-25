# Document Upload List — AGENTS.md

WordPress block plugin: upload and display documents in a list with download links.

## Quick facts

- Block name: `kpfu/doc-uploadlist`, textdomain: `kpfu-doclist`
- Built with `@wordpress/scripts` — run `npm run build` after any `src/` changes
- Dev server: `npm start` (wp-scripts start, watches src/)
- PHP entry: `document-upload-list.php` calls `register_block_type(__DIR__ . '/build/')`
- Render: static (save.js), `render.php` is empty and unused
- viewScript: `src/view.js` — DOMContentLoaded click tracker, nothing more
- No tests, no typechecking, no CI

## i18n

- All user-facing strings use `__('...', 'kpfu-doclist')` in `src/edit.js`
- `.pot` template lives in `languages/kpfu-doclist.pot` (hand-crafted, small)
- `npm run make-pot` requires WP-CLI (not bundled); manual update of `.pot` is simpler
- `.po` / `.mo` files for each locale go in `languages/` (e.g. `kpfu-doclist-ru_RU.po`)

## Structure

```
document-upload-list.php   -- plugin bootstrap (register_block_type)
src/
  block.json               -- metadata, attributes, textdomain
  edit.js                  -- editor UI (React), all i18n strings
  save.js                  -- static front-end markup
  view.js                  -- front-end JS tracking
  render.php               -- empty, unused
  index.js                 -- registerBlockType
build/                     -- wp-scripts output, committed
languages/                  -- .pot / .po / .mo files
```

## Gotchas

- `None` attribute type in block.json allows `null` — documents default to `[]`
- `showFileSize` toggle controls whether size appears next to title in both edit and save
- `formatFileSize` is duplicated in edit.js and save.js (known TODO to extract)
- Plugin zip: `npm run plugin-zip`
- Works with WordPress >= 6.1