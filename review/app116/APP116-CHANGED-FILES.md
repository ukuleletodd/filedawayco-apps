# APP116 Changed Files Manifest — Shared CSV Import How-To Panel Port (1099 Quarterly Tax Planner)

- **Branch:** `neon-app116` (local commit only; NOT pushed)
- **Baseline commit:** `49c7fab` (verbatim no-edit copy of `review/app101/1099-quarterly-tax-planner/` at `6087787`)
- **Model & effort:** Gemini 4 Neon, effort Extra High
- **Scope:** Strictly `review/app116/**`. Zero files modified outside `review/app116/1099-quarterly-tax-planner/**` (plus this manifest). `review/app101/` and `review/app95/` were read-only.

## Files modified

1. `review/app116/1099-quarterly-tax-planner/index.html` (+480 / -2 lines):
   - **Shared CSV Import Instructions CSS (`<style id="fa-csv-help-css">`):** Inlined verbatim from `review/app95/shared/fa-csv-import-instructions.css` directly before the first `</head>` (self-contained for offline `file://` use; zero `../shared` or cross-app references; zero `overflow-x:hidden` on `html` or `body`; 44px touch targets; mobile hairline stack on `<640px`, 2×2 grid on `>=640px`).
   - **Shared CSV Import Instructions JS & 1099 config (`<script id="fa-csv-help-js">`):** Inlined verbatim from `review/app95/shared/fa-csv-import-instructions.js` directly before the final `</body></html>`, registering `"1099-quarterly-tax-planner"` with its exact `review/app95/shared/configs.json` copy and voucher-green accent (`#1D5A42` accent, `#123B2B` headings, `#EAF2EC` privacy tint, `0px` radius).
   - **Primary CSV import surface (`openImportSheet()` / `commitImportedRows()` in `fa38-import-js`):** Mounted `<div id="faCsvHelpHost">` directly above `.fa38-imp-bar` (serves Home `#fa38ImportBtn`, Numbers/Income `#fa38TaxImpBtn`, Write-offs/Payments `#dedImportCsvBtn`, and 1099s `#fa38ImportBtn`) and wired `W.FA_CSV_HELP.markImported(SLUG)` on commit so the panel opens pre-import and auto-collapses to the `"How importing works"` bar post-import (`fa_csv_imp_done_1099-quarterly-tax-planner`).
   - **Secondary CSV import surface (`importSheet()` / `runImport()` in `fa11` Quick Add -> `"Have a list? Paste rows or pick a CSV file"`):** Replaced the bespoke inline instruction paragraph with `<div id="fa11CsvHelpHost">` rendering the same shared `FA_CSV_HELP.renderHTML(SLUG)` component (zero duplicate instruction boxes) and wired `W.FA_CSV_HELP.markImported(SLUG)` when rows land.
   - **AI disclosure in Help/About (`helpSheet()`):** Added one plain, no-hype line: `"This app was designed and built with help from AI tools and checked by a person."`
2. `review/app116/1099-quarterly-tax-planner/sw.js` (+1 / -1 line):
   - Bumped offline cache key from `faa25-1099-quarterly-tax-planner-v72a` to `faa25-1099-quarterly-tax-planner-v72a-app116`.
3. `review/app116/APP116-CHANGED-FILES.md` (this file).

## Preserved verbatim from `review/app101/1099-quarterly-tax-planner/` (`6087787`)
- Every `app94` (DPL-28) fix: `#faa2` Restore sheet reachability & archival voucher-green styling, backup/restore toast visibility & WCAG AAA contrast, buyer-entry preservation across Clear sample & Back to my data (`doClearSample1099`, `FAA2` `mergeBuyerFromSample` / `hasBuyerEntries`), dated 2020–2026 IRS business mileage table (`IRS_MILEAGE_RATES`, preset chips, collapsible source table, custom-rate badge/field), and LibreOffice-baked `BLANK.xlsx` / `SAMPLE.xlsx` workbooks.
- Every `app101` Fix Round 2 closure: state-driven `#sampleBanner` visibility across all 4 estimator tabs & restore/Back-to-my-data cycles, genuinely preview-only What-If slider (`__wiPreviewProfit` / `setPreviewProfit`, zero `localStorage` writes), and type-safe CSV column-mapper guessing (`defaultColMap` word-boundary + column value-type guard so `Payer` never maps to `Gross`).
- All untouched files under `review/app116/1099-quarterly-tax-planner/` (`bonus/**`, `workbook/**`, `manifest.webmanifest`, icons) remain byte-identical to baseline `49c7fab`.
