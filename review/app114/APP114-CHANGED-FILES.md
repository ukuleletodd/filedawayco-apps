# APP114 Changed Files Manifest — CSV How-To Panel Port (First $100K Banked Planner)

- **Branch:** `neon-app114` (local commit only; NOT pushed)
- **Baseline commit:** `d7b4c28` (`app114: baseline copy of review/app97/first-100k-banked-planner (aba8209), no edits`)
- **Source references (read-only):** `review/app95/shared/{fa-csv-import-instructions.css,fa-csv-import-instructions.js,configs.json,inject.mjs,README.md}` and `review/app97/first-100k-banked-planner/`
- **Scope:** Strictly `review/app114/**` (`review/app114/first-100k-banked-planner/index.html`, `review/app114/first-100k-banked-planner/sw.js`, and this manifest). Zero files touched outside `review/app114/**`.

## Files Modified / Added
1. `review/app114/first-100k-banked-planner/index.html`
   - Embedded the shared CSV Import Instructions stylesheet (`<style id="fa-csv-help-css">`) verbatim before `</head>` (zero `../shared` or cross-app references; zero `overflow-x:hidden` on `html`/`body`; 44px touch targets; hairline stack on `<640px`, 2×2 grid on `>=640px`).
   - Embedded the shared CSV Import Instructions script (`<script id="fa-csv-help-js">`) verbatim before `</body>` with the `first-100k-banked-planner` entry from `review/app95/shared/configs.json` (accent `#4E1525`, headColor `#4E1525`, radius `0px`, privacyBg `#F8EEF0`, per-app why-style copy).
   - Mounted `<div id="faCsvHelpHost">` directly above `.fa38-imp-bar` in `openImportSheet()` (primary Home `#fa38ImportBtn` import surface) and wired `W.FA_CSV_HELP.markImported(SLUG)` in `commitImportedRows()` so the panel opens pre-import (`data-open="1"`) and collapses post-import (`data-open="0"`, `"How importing works"` toggle bar).
   - Wired secondary import entry points so every import surface carries the exact same panel without duplicate instruction boxes:
     - Header `+ Add` / `Add a deposit` -> `Import my savings account file` (`startImport`) routes to `window.FA38_IMPORT.open()` (unified CSV importer + shared panel, preserving sample until user confirms).
     - `FAUX.importSheet()` / `FAUX.commit()` fallback renders `FA_CSV_HELP.renderHTML('first-100k-banked-planner')` and calls `markImported`.
     - Quick Add `#fa11QaBtn` -> `#fa11Imp` (`FA11` `importSheet()` / `runImport()`) replaces the old bespoke `<p class="fa11-p">` guide with `FA_CSV_HELP.renderHTML('first-100k-banked-planner')` and calls `markImported` when rows land.
   - Aligned `commitImportedRows()` `replaceSample` branch for `first-100k-banked-planner` with app97's sample-furniture retirement (`goals`, `bills`, `autoPlan`, `burnSample`, `plan30`) so replacing sample via CSV import cleanly hides `#sampleBanner` across all tabs.
   - Added one plain, no-hype AI disclosure line (`#faAiDisclosure`) in `helpSheet()`: `"About this app: Designed and built by FiledAwayCo with help from AI tools and checked by a person."`
   - Preserved 100% of app97 (`aba8209`) state-driven `#sampleBanner` fixes (`retireSampleFurnitureIfEmpty()`, `renderBanner()`, `data-fa-sample-off`, `fa38-polish-css` Item 8, `fa40-s1-css`, `fa46-shell-js`, one-by-one sample deletion + full-state Undo), Passbook Burgundy design pass (`fa-100k-deep-design`), header geometry, canonical sample numbers (`$12,400`, `$87,600`, `12.4%`), and Sample / Back to my data contract.
2. `review/app114/first-100k-banked-planner/sw.js`
   - Bumped offline cache key from `faa25-first-100k-banked-planner-v73a` to `faa25-first-100k-banked-planner-v114`.
3. `review/app114/APP114-CHANGED-FILES.md` (this file).

## Untouched Scope
- All icons, `manifest.webmanifest`, `bonus/*`, `workbook/*`, and every folder outside `review/app114/**` are byte-identical to baseline `d7b4c28`.
