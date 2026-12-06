# APP118 Changed Files Manifest — Shared CSV Import How-To Panel Port (Catch-Up Bookkeeping)

- **Branch:** `neon-app118` (local commit only; NOT pushed)
- **Baseline commit:** `7eb8a56` (`app118: baseline copy of review/app106/catch-up-bookkeeping (1c3591e), no edits`, 15 files)
- **Model / Effort:** Gemini 4 Neon, Extra High (`gemini-4-neon-xhigh`, `--effort xhigh`)
- **Scope:** Strictly `review/app118/**` (product edits only under `review/app118/catch-up-bookkeeping/**`, plus this manifest at `review/app118/APP118-CHANGED-FILES.md`). Zero files touched outside `review/app118/**`. `review/app106/` and `review/app95/` left strictly read-only.

## Files Modified / Added

1. `review/app118/catch-up-bookkeeping/index.html`
   - Embedded verbatim shared CSV Import Instructions stylesheet (`<style id="fa-csv-help-css">`) from `review/app95/shared/fa-csv-import-instructions.css` inline before `</head>` (zero `../shared` or cross-`appN` references; zero `overflow-x:hidden` on `html`/`body`).
   - Embedded verbatim shared CSV Import Instructions script (`<script id="fa-csv-help-js">`, `window.FA_CSV_HELP`) from `review/app95/shared/fa-csv-import-instructions.js` inline before `</body>`, registering the `catch-up-bookkeeping` entry from `review/app95/shared/configs.json` (verbatim per-app why-style copy + Catch-Up Bookkeeping's deepened Rescue-Orange accent `#B34700`, headColor `#16233F`, `0px` corners, and `#FDF3EA` privacy tint).
   - Replaced `app106`'s bespoke `#cuCsvGuideWrap` / `#cuCsvGuide` / `#cuCsvDef` markup and `.cu-csv-guide*` CSS block in `renderImportSheet()` with `window.FA_CSV_HELP.renderHTML("catch-up-bookkeeping")` directly above the account and CSV file picker so there is never a duplicate instruction box.
   - Wired `window.FA_CSV_HELP.markImported("catch-up-bookkeeping")` on CSV import commit (sets `fa_csv_imp_done_catch-up-bookkeeping = "1"` and collapses live/future renders to the 46px `How importing works` toggle bar with 44px button target).
   - Updated the Help/About AI disclosure line (`renderHelp`) to the binding plain disclosure: *"This app was designed and built with help from AI tools and checked by a person. Made-up sample figures are fictional and labelled as a sample."*
   - Preserved 100% of `review/app106/catch-up-bookkeeping/` design-pass features, closures, and math unchanged: Rescue-Orange palette & Arrival stationery craft floor, locked 64/70px Figma header geometry, fixed-width Sample/Import bar + contract sentence, Rescue Runway & Gauge Plate (`#cuRescueRunway`), 2-column Rescue Desk & welcoming empty state, Trust Plaque (`#cuTrustPlaque`) + `#cuHomeHelpLink`, collapsible 10-second Guided Sample Tour (`#cuSampleTour`), Sort Backlog Progress Meter (`#cuSortMeter`), Quick-Pick Category Chips (`.cu-qchips`), 0px-jump Sort scroll-anchor preservation, Closed-Month archival stamp card, Tax Top Print CTA (`#cuTaxTopPrint`), Deductible uncategorised split (`#taxKpiDedUnsort`), Proportional Expense Mix Bar (`#cuExpMix`), Inline Paper Preview (`#cuTaxPreviewCard`), `@media print` upgrades, Save Boundary Keep/Replace, JSON Backup/Restore, and cent-exact Schedule C figures (`$15,240.00 / $4,438.82 / $89.10 / $10,712.08`).

2. `review/app118/catch-up-bookkeeping/sw.js`
   - Bumped offline cache key from `faa106-catch-up-bookkeeping-v106a` to `faa118-catch-up-bookkeeping-v118a`.

3. `review/app118/APP118-CHANGED-FILES.md`
   - This manifest.

## Untouched Assets (Byte-Identical to Baseline `7eb8a56`)
- `review/app118/catch-up-bookkeeping/manifest.webmanifest`
- All 6 icon PNGs (`apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`)
- All 4 static bonus PDFs under `review/app118/catch-up-bookkeeping/bonus/`
- Both Excel workbooks under `review/app118/catch-up-bookkeeping/workbook/`
