# APP65 Changed Files

- **Build folder:** `review/app65`
- **Branch:** `neon-app65` (local only; not pushed)
- **Baseline commit:** `9d3af38` (exact copy of `origin/main:review/app58` `b909142`, branched from `origin/main` `4ec884a`)
- **Job:** `JOB 2026-12-05 APP64 BOOKKEEPING IMPORT FIX` (targeted fix pass on top of `app58` addressing all 8 prioritized fixes from Muse's blind rescore `MUSE-RESULT-2026-12-05-app58-header-standard-blind.txt`, plus Muse's CSV Import Instructions box on Small Business Bookkeeping only)

## Changed Files (strictly inside `review/app65/**`)

1. `review/app65/small-business-bookkeeping/index.html`
   - **FIX 1 (Split Debit/Credit import + explicit sign rules + edge cases + preview & summary + CSV instructions box):**
     - Replaced `fa38-import-js` and extended `fa38-import-css` with paired `Money out / Debit` and `Money in / Credit` column mapping (case/spacing-tolerant auto-guess for Debit, Withdrawal, Withdrawals, Money out, Paid out, Payment, Charge / Credit, Deposit, Deposits, Money in, Paid in), toggleable `One Amount column` mode, and optional `Type / DR-CR column` support.
     - Enforced explicit sign selection (`Money out (expense, -)` / `Money in (income, +)` / `Signed (negative = money out)` / `Use Type / DR-CR column`) on every mapped amount column; unsigned single Amount columns remain unset with a visible alert and disabled Import button until the buyer explicitly selects a sign meaning.
     - Added robust money/CSV parsing for `$`, commas, spaces, `(1,250.50)` parentheses negatives, leading/trailing `-`/`−`, `DR`/`CR` suffixes, UTF-8 BOM, quoted commas, Bank of America multi-line summary headers, blank sides, `$0.00` rows (skipped with reason), and both-sides-filled rows (netted into single signed entries and explicitly reported in preview and post-import summary).
     - Added signed pre-import preview (desktop table + 0px-overflow mobile 2-line cards showing e.g. `-$12.50 expense` / `+$40.00 income`), symmetric totals grid (`Rows ready`, `Duplicates skipped`, `Skipped / blank`, `Money in`, `Money out`, `Net`), post-import summary modal with exact totals + skip reasons + working `Undo this import`, and valid `CATS` category mapping (`Other Expense` / `Sales Income`) so the Edit form matches saved rows and dashboard profit updates by the exact file net.
     - Synced split Debit/Credit & both-sides netting updates to `#pane-import` (`parseBankCSVRows` / `populateMapping`).
     - Added inline `FA_CSV_HELP` component (`#fa-csv-help-css`, `#fa-csv-help-js`, accent `#1D4B3A`) above the file picker in the Bookkeeping import modal and `#pane-import` (hiding the legacy `#importHelpBtn` / `#importHelpBox`), open by default until first completed import and collapsing thereafter to `"How importing works"`.
   - **Part D self-critique polish:** Added modal subtitle right-clearance (`52px` away from `×`), auto-scroll to preview on file upload, responsive mobile preview cards (`0px` horizontal table overflow at 390px), compact 2×2 desktop help layout so the file picker stays above the fold at 1366px, and 3×2 / 2×3 CSS Grid totals.
2. `review/app65/small-business-bookkeeping/sw.js`
   - Bumped cache version to `fac-bookkeeping-v65` (`app65`).
3. `review/app65/debt-payoff-planner/index.html`
   - **FIX 2 (Debts-tab stale sample banner):** Synced `#sampleBanner` `.hidden` alongside `style.display` in `renderBanner()`, deferred `window.FA38.syncHomeBar()` via `setTimeout(..., 0)` so restoring sample data never collides with delegated click bubbling, and suppressed the duplicate legacy `#sampleBanner` via CSS so `#fa38HomeBar` provides strictly one sample control per state across Home and the Debts tab (clean empty state when cleared, sample state synchronized with Home, buyer own entries preserved across 4+ cycles).
4. `review/app65/debt-payoff-planner/sw.js`
   - Bumped cache version to `fac-debt-v65` (`app65`).
5. `review/app65/tips-overtime-deduction-tracker/index.html`
   - **FIX 5 (Quick-add sheet footer at 360/390/412px):** Moved `#fa39KeepOpenLbl` checkbox above `.fa11-row` (instead of between `Cancel` and `Add it`) and adjusted `.fa11-pn` / `.fa11-row` spacing (`18px` side padding, `12px` gap, `44px` tap height) so both buttons sit cleanly inside the sheet with full breathing room at 360, 390, and 412px.
6. `review/app65/tips-overtime-deduction-tracker/sw.js`
   - Bumped cache version to `fac-tips-v65` (`app65`).
7. `review/app65/1099-quarterly-tax-planner/index.html`
   - **FIX 6 (1099 column mapper auto-guess):** Replaced naive substring matching (`'pay'` matching `'payer'`) in `defaultColMap(headers, fields, rawRows)` with whole-word keyword matching plus sample-cell money/date parsing; hard-rejects mostly-text or date columns for money fields, leaves money fields unmapped (`-1`) rather than guessing a text column, and keeps `#fa38ImpCommit` disabled until required fields are validly mapped.
8. `review/app65/1099-quarterly-tax-planner/sw.js`
   - Bumped cache version to `fac-1099-v65` (`app65`).
9. `review/app65/first-100k-banked-planner/index.html`
   - **FIX 7 (First $100K `BANKED SO FAR` left inset):** Updated mobile `@media (max-width: 959px)` `.fa31-page` padding from `10px 8px 12px` to `10px 10px 12px 18px` (and matching `.more` negative margins) so the heading has a clean `9px` gap from the passbook dashed border at 360/390/412px (`14px` at 1366px) with `0px` horizontal overflow.
10. `review/app65/first-100k-banked-planner/sw.js`
    - Bumped cache version to `fac-100k-v65` (`app65`).
11. `review/app65/self-employed-money-system/index.html`
    - **FIX 8 (One-tap drawer sync from Today mismatch banner):** Added `window.__SEMS65_SYNC_NOW` (with pre-sync `localStorage` snapshot and working `Undo` toast) and rendered a 44px `"Sync drawers to Books"` button (`#v35SyncNowBtn`) directly inside the Today mismatch banner while preserving the honest mismatch explanation and full drawer functionality; fixed `.a2-toast` flex layout so `Undo` is never clipped on 390px phone screens.
12. `review/app65/self-employed-money-system/parts/books.html`
    - Synced FIX 1 split Debit/Credit import engine and Part D responsive preview improvements from `small-business-bookkeeping/index.html` (without the CSV instruction box, per job scope limiting the box to standalone Bookkeeping in this round).
13. `review/app65/self-employed-money-system/parts/books.js`
    - Rebuilt from `parts/books.html` via single-source pipeline (`window.__FAC_BOOKS_HTML`).
14. `review/app65/self-employed-money-system/parts/tax.html`
    - Synced FIX 6 numeric-aware `defaultColMap` mapper fix from `1099-quarterly-tax-planner/index.html`.
15. `review/app65/self-employed-money-system/parts/tax.js`
    - Rebuilt from `parts/tax.html` via single-source pipeline (`window.__FAC_TAX_HTML`).
16. `review/app65/self-employed-money-system/Self-Employed-Money-System-one-file.html`
    - Rebuilt single-file bundle from updated `index.html`, `parts/books.js`, `parts/tax.js`, and untouched `parts/owe.js`.
17. `review/app65/self-employed-money-system/sw.js`
    - Bumped cache version to `fac-sems-v65` (`app65`).
18. `review/app65/index.html`
    - **FIX 3 (Showcase Tips card title):** Retitled `"Tips & Overtime Log"` to `"Tips & Overtime Tracker"` (fits on 1 line = 21px at 390px; `"Tips & Overtime Deduction Tracker"` wrapped to 2 lines = 42px).
    - **FIX 4 (Showcase Debt card copy):** Softened `"the exact interest a payoff plan saves"` to `"the estimated interest a payoff plan saves"`.
    - Updated internal build comment from `app58` to `app65`.
19. `review/app65/sw.js`
    - Bumped Showcase cache version to `fac-showcase-v65` (`app65`).
20. `review/app65/APP65-CHANGED-FILES.md`
    - Added this change log.

## Byte-Identical Untouched Scope

Verified via `git diff --stat 9d3af38..HEAD` and per-folder canonical SHA-256 hash comparison:
- All 10 other apps (`clear-wedding-planner`, `delist-alert-reseller-tracker`, `freelancer-money-system`, `load-in`, `qr-generator`, `seller-dashboard`, `timer-suite`, `true-hourly`, `ugc-creator-kit`, `well-kept-host-kit`), `bonuses/`, `_shots/`, `self-employed-money-system/parts/owe.*`, and every `*/bonus/**` and `*/workbook/**` are byte-identical to baseline `9d3af38`.

## Standing Guards & Notes

- **Header standard:** Unchanged (`0px` delta across all 6 apps at 360/390/412/1366px vs `app58`).
- **Touch scroll:** `grep-gate` = 0 violations; unchanged `touch-scroll-test.mjs` passed on both the 6 money apps and the full `review/app65` suite (`PASS: every tested state scrolls by touch`), plus Bookkeeping CDP touch-scroll passed with the CSV instruction box open and collapsed.
- **TODO (Start Here / PDFs):** No Start Here pages or PDFs were created or edited in this job. When Start Here or PDF guides for Small Business Bookkeeping are next updated, write them in Todd's voice (first person, plain and casual, true facts only) to reflect the new split Debit/Credit importer and in-app CSV instruction box.
