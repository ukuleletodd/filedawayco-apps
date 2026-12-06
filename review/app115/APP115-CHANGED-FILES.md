# APP115 Changed Files Manifest — Shared CSV Import Instructions Panel Port (Self-Employed Money System Hub)

- **Branch:** `neon-app115` (local commit only; NOT pushed; NO Muse job filed)
- **Baseline commit:** `19d71c6` (no-edit copy of `review/app100/self-employed-money-system/` `638f955`, 22 files, verified byte-identical before editing)
- **Scope:** Strictly `review/app115/**` (all code changes strictly under `review/app115/self-employed-money-system/**`, plus this manifest at `review/app115/APP115-CHANGED-FILES.md`). Zero files touched outside `review/app115/**`. `review/app100/` and `review/app95/` left untouched (read-only).
- **Source of shared component:** Inlined directly from `review/app95/shared/` (`fa-csv-import-instructions.css`, `fa-csv-import-instructions.js`, `configs.json`) with zero external `../shared` or cross-`appN` references.

## Changed Files (10 total)

1. **`review/app115/self-employed-money-system/index.html`**
   - Inlined `<style id="fa-csv-help-css">` before `</head>` and `<script id="fa-csv-help-js">` before `</body></html>` using the `self-employed-money-system` config from `review/app95/shared/configs.json` (brass/gold accent `#9A6A00`, navy head `#16233F`, `0px` Arrival corners).
   - Mounted `#faCsvHelpHost` in FA38 `openImportSheet()` directly above `.fa38-imp-bar` and hooked `W.FA_CSV_HELP.markImported(SLUG)` in `commitImportedRows()`.
   - Replaced the legacy `<p class="fa11-p">` guide in Quick Add `importSheet()` (`#fa11F` "Import a list") with `W.FA_CSV_HELP.renderHTML(SLUG)` and hooked `markImported(SLUG)` in `runImport()` so there is never a duplicate instruction box.
   - Added one plain AI disclosure line (`p.fa-ai-note`) inside Help/About (`faqHtml()`): `"About this app: Designed and built with help from AI tools and checked by a person. Sample figures are fictional and shown as an example."`
   - Preserved 100% of `review/app100` (app97 `#sampleBanner` visibility sync, app98 live-storage reconciliation + one-tap Resync + Tax label clarity, app100 quiet empty-state profit `20/26px #5E5A52` and visible `14px` `.v35-desc`, app69 gold/brass cabinet, canonical `$8,913.42` / `14.1%` / `$1,256.79` / `$5,900` / `$275` sample figures).

2. **`review/app115/self-employed-money-system/parts/books.html`**
   - Inlined `<style id="fa-csv-help-css">` and `<script id="fa-csv-help-js">` using `small-business-bookkeeping` (`#1D4B3A` forest green accent, `#14372A` head, `#EAF2EC` privacy tint).
   - Mounted shared panel on FA38 modal (`#faCsvHelpHost`), native `#pane-import` tab (`data-fa-csv-slot="bk-pane-import"` directly above `Choose bank / card CSV`, hiding the legacy `#importHelpBtn` / `#importHelpBox` to prevent duplicate instruction boxes), and Quick Add `importSheet()`.
   - Hooked `markImported('small-business-bookkeeping')` in FA38 `commitImportedRows()`, native `#confirmDraftBtn` commit path (after validation passes), and `fa11` `runImport()`.
   - Added plain AI disclosure line (`p.fa-ai-note`) in `helpSheet()` and `faqHtml()`.

3. **`review/app115/self-employed-money-system/parts/owe.html`**
   - Inlined `<style id="fa-csv-help-css">` and `<script id="fa-csv-help-js">` using `freelancer-money-system` (`#1F3FB5` cobalt accent, `#162E87` head, `#EEF2FA` privacy tint).
   - Mounted shared panel on FA38 modal (`#faCsvHelpHost`), native `#pane-csv` tab (`data-fa-csv-slot="fl-pane-csv"` directly above `#csvPickBtn`), and Quick Add `importSheet()`.
   - Hooked `markImported('freelancer-money-system')` in FA38 `commitImportedRows()`, native `#confirmDraftBtn` commit path, and `fa11` `runImport()`.
   - Added plain AI disclosure line (`p.fa-ai-note`) in `helpSheet()` and `faqHtml()`.

4. **`review/app115/self-employed-money-system/parts/tax.html`**
   - Inlined `<style id="fa-csv-help-css">` before the first `</head>` (not the print-template string) and `<script id="fa-csv-help-js">` before closing `</body></html>` using `1099-quarterly-tax-planner` (`#1D5A42` green accent, `#123B2B` head, `#EAF2EC` privacy tint).
   - Mounted shared panel on FA38 modal (`#faCsvHelpHost`) and Quick Add `importSheet()`.
   - Hooked `markImported('1099-quarterly-tax-planner')` in FA38 `commitImportedRows()` and `fa11` `runImport()`.
   - Added plain AI disclosure line (`p.fa-ai-note`) in `helpSheet()` and `faqHtml()`.

5. **`review/app115/self-employed-money-system/parts/books.js`** — Rebuilt single-source directly from updated `parts/books.html` (`sha=e4f2426e`).
6. **`review/app115/self-employed-money-system/parts/owe.js`** — Rebuilt single-source directly from updated `parts/owe.html` (`sha=2443e9ba`).
7. **`review/app115/self-employed-money-system/parts/tax.js`** — Rebuilt single-source directly from updated `parts/tax.html` (`sha=e761e1e5`).
8. **`review/app115/self-employed-money-system/Self-Employed-Money-System-one-file.html`** — Rebuilt single-source directly from updated `index.html` + `parts/{books,owe,tax}.html` (4,177,802 bytes; byte-for-byte round-trip parity with `index.html` verified).
9. **`review/app115/self-employed-money-system/sw.js`** — Bumped offline cache key `faa25-self-employed-money-system-v100` → `faa25-self-employed-money-system-v115`.
10. **`review/app115/APP115-CHANGED-FILES.md`** — This manifest.

## Untouched Files
- All icons, `manifest.webmanifest`, `bonus/*` (PDFs + CSV template), and every folder outside `review/app115/**` are byte-identical to baseline `19d71c6`.
