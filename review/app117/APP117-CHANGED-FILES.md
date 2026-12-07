# APP117 Changed Files Manifest — Shared CSV Import How-To Panel Port (Debt Payoff Planner)

- **Branch:** `neon-app117` (local commit only; NOT pushed)
- **Baseline commit:** `d230e92` (`app117: baseline copy of review/app104/debt-payoff-planner (4c1a199), no edits`)
- **Scope:** Strictly `review/app117/**` (app edits strictly inside `review/app117/debt-payoff-planner/**`, plus this manifest at `review/app117/APP117-CHANGED-FILES.md`). Zero files touched outside `review/app117/**`; `review/app104/` and `review/app95/` untouched (read-only).

## Changed Files
1. `review/app117/debt-payoff-planner/index.html`
   - Inlined `<style id="fa-csv-help-css">` verbatim from `review/app95/shared/fa-csv-import-instructions.css` before `</head>` (zero `../shared` or cross-`appN` references; zero `overflow-x:hidden` on `html`/`body`).
   - Inlined `<script id="fa-csv-help-js">` verbatim from `review/app95/shared/fa-csv-import-instructions.js` + `W.FA_CSV_HELP.register("debt-payoff-planner", ...)` using the exact `debt-payoff-planner` entry from `review/app95/shared/configs.json` (own accent `#2F5D8A`, `headColor` `#16233F`, `privacyBg` `#EDF3F8`, `radius` `0px`, Debt-specific first line and 4-part why-style copy) before `</body>`.
   - Wired the shared CSV import how-to panel onto **all three** CSV import surfaces in Debt Payoff Planner (sharing storage key `fa_csv_imp_done_debt-payoff-planner`, open before first import, collapsed to the 46px `How importing works` toggle bar after first import):
     - Primary FA38 modal (`openImportSheet()` -> `#faCsvHelpHost` directly above `.fa38-imp-bar`; `markImported(SLUG)` in `commitImportedRows()`).
     - Secondary FAUX modal (`Add a debt` -> `Paste or import my debt list` -> `FAUX.importSheet()` -> `#faCsvHelpFauxHost` directly above `.faux-opt`; `markImported(SLUG)` in `FAUX` `commit()`).
     - Tertiary fa11 modal (`Add a debt` -> `Quick add` -> `Have a list? Paste rows or pick a CSV file` -> `fa11` `importSheet()` -> `#faCsvHelpFa11Host` directly above `#fa11Ta` / `#fa11Pick`; `markImported(SLUG)` in `runImport()`).
   - Tightened `commitImportedRows()`'s `debt-payoff-planner` `replaceSample` branch to also clear sample `windfalls` and `budgetFinder.items`, matching `app97`/`app104` `renderBanner()` sample retirement so replacing the sample via CSV import never leaves orphan sample budget items.
   - Added the required plain AI disclosure line inside Help/About (`helpSheet()`): `"About this app: designed and built with help from AI tools and checked by a person."`
   - Preserved 100% of `review/app104/debt-payoff-planner` (and `app97`) work: single-source `fac_debt_payoff_v2.strategy` wiring (`v31SetStrategy`, `window.__DEBT.setStrategy`, `v31Plans(override)`, `liveDebtStrategy`, `applyDecButtons`, `syncDecPick`), per-option Avalanche/Snowball interest sub-lines via live `simulatePlan`, stale `fa32_dec_debt-payoff-planner` healing, honest unpaid-budget sub-lines, state-driven `#sampleBanner` (`data-fa-sample-off`), full sample-retirement on last sample debt deletion, `#clearSampleBtn` shell refresh, `fa71-debt-design` Coupon Book accent `#2F5D8A` and header geometry, and Sample + `Back to my data` contract.
2. `review/app117/debt-payoff-planner/sw.js`
   - Bumped offline cache key from `faa25-debt-payoff-planner-v104` to `faa25-debt-payoff-planner-v117`.
3. `review/app117/APP117-CHANGED-FILES.md`
   - This manifest.

## Untouched Assets
- `review/app117/debt-payoff-planner/manifest.webmanifest`, all icons (`apple-touch-icon.png`, `favicon-32.png`, `icon-*.png`), all `bonus/**` files, and all `workbook/**` files are byte-identical to baseline `d230e92`.
