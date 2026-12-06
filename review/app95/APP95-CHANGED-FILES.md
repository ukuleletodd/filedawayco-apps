# APP95 Changed Files Manifest — Shared CSV Import Instructions Rollout + Bookkeeping Combine (DPL-60)

- **Branch:** `neon-app95` (local commit only; NOT pushed)
- **Baseline commit:** `c0fe5f2` (no-edit assembly of latest review folders into `review/app95`, shell from `review/app92` `5e5a463` + latest product overlays per `inputs/SOURCE-MAP.txt`)
- **Scope:** Strictly `review/app95/**`. Zero files touched outside `review/app95/**`. `wt-csv-import-instructions` (`1003593`) left completely untouched (read-only).

## 1. Shared Component Library of Record (`review/app95/shared/`)
- `review/app95/shared/fa-csv-import-instructions.css` — Compact mobile-first shared stylesheet (`.fa-csv-help*`), hairline-divided stack on `<640px` (drops Bookkeeping 390px pre-import height from 706px to 485px while staying open before first import) and 2x2 grid on `>=640px`, high-specificity inner element protection against `#fa38ModalCard p` overrides, `#fa38ModalCard > p:first-of-type { margin-right: 52px }` close-button clearance, `#fa38ModalScrim` 3-ID visibility guard (fixes `true-hourly` app82 Home modal hide collision), dark-mode contrast overrides, 44px touch targets, 0 `overflow-x:hidden` on `html`/`body`, 0 `"FiledAway"` strings.
- `review/app95/shared/fa-csv-import-instructions.js` — Zero-dependency offline IIFE (`window.FA_CSV_HELP`), exact 4-part standard (`1 · Get your file`, `2 · Bring it in`, `3 · Check it landed`, `Your file stays here`), open before first import, auto-collapses to 46px `"How importing works"` bar post-import (`fa_csv_imp_done_<key>`), 0 `"FiledAway"` strings.
- `review/app95/shared/configs.json` — Per-app copy (why-style, first line tuned per app) for all 21 import-bearing apps (25 surface configs), using each app's actual design-pass accent colour (no palette flattening).
- `review/app95/shared/inject.mjs` — Deterministic idempotent injector using `html.indexOf('</head>')` (not `lastIndexOf`), replacing bespoke design-pass guides in `landlord-rent-schedule-e`, `trades-quote-desk`, `if-something-happens-binder`, `student-os`, and `freelancer-money-system` `#pane-csv` so no app shows duplicate instruction boxes, asserting 0 `"FiledAway"` hits on Caregiver, and rebuilding `self-employed-money-system/parts/{books,owe,tax}.js` and `Self-Employed-Money-System-one-file.html` from single source.
- `review/app95/shared/README.md` — Library contract and integration reference.

## 2. Small Business Bookkeeping Combine (`review/app95/small-business-bookkeeping/`)
- Preserved 100% of app77 (`79e6594`) green-ruled ledger design pass (`fa-bk-design-pass-css`, `fa-bk-design-pass-js`, canonical `$2,507.80` Est. taxable net, P&L paper preview, running cash balance pills, receipt meter, sample tour).
- Ported 100% of app65 (`8e9e923`) split Debit/Credit import fix: paired `Money out / Debit` and `Money in / Credit` mapping, `One Amount column` toggle, explicit sign-required guard on unsigned Amount, `Type / DR-CR` column support, robust money/CSV parser (BOM, BoA summary headers, `$`, commas, `()`, trailing `-`, `$0.00` skip, both-sides-filled netting), signed preview + symmetric totals + post-import summary with `Undo this import`, and `#pane-import` `parseBankCSVRows` / `populateMapping` sync, harmonized with app77 `#1D4B3A` forest green & `0px` Arrival corners.
- Compacted CSV instruction box on 390px from **706px → 485px** open pre-import (file picker `Choose CSV / file` + `Download blank CSV template` both visible above fold at `y=705..801` inside `844px`), collapsing to **46px** post-import.

## 3. Apps Receiving Shared CSV Import Instructions (21 apps + SEMS Hub drawers & one-file)
1. `review/app95/small-business-bookkeeping/index.html` (+ `sw.js`) — FA38 modal + `#pane-import`
2. `review/app95/1099-quarterly-tax-planner/index.html` (+ `sw.js`) — FA38 modal
3. `review/app95/debt-payoff-planner/index.html` (+ `sw.js`) — FA38 modal
4. `review/app95/first-100k-banked-planner/index.html` (+ `sw.js`) — FA38 modal
5. `review/app95/self-employed-money-system/index.html`, `parts/{books,owe,tax}.{html,js}`, `Self-Employed-Money-System-one-file.html` (+ `sw.js`) — Hub FA38 modal + all 3 drawers + single-source one-file bundle
6. `review/app95/tips-overtime-deduction-tracker/index.html` (+ `sw.js`) — FA38 modal
7. `review/app95/freelancer-money-system/index.html` (+ `sw.js`) — FA38 modal + `#pane-csv`
8. `review/app95/seller-dashboard/index.html` (+ `sw.js`) — FA38 modal + native `.imp-drop`
9. `review/app95/clear-wedding-planner/index.html` (+ `sw.js`) — FA38 modal (guests + payments) + native guests
10. `review/app95/delist-alert-reseller-tracker/index.html` (+ `sw.js`) — FA38 modal + native sales & inventory
11. `review/app95/ugc-creator-kit/index.html` (+ `sw.js`) — FA38 modal
12. `review/app95/well-kept-host-kit/index.html` (+ `sw.js`) — FA38 modal + native CSV
13. `review/app95/true-hourly/index.html` (+ `sw.js`) — FA38 modal (plus `#fa38ModalScrim` Home visibility fix)
14. `review/app95/load-in/index.html` (+ `sw.js`) — FA38 modal + native gig CSV & calendar dialogs
15. `review/app95/catch-up-bookkeeping/index.html` (+ `sw.js`) — Standalone modal
16. `review/app95/landlord-rent-schedule-e/index.html` (+ `sw.js`) — Standalone modal (bank + units; replaced bespoke `.ll-imp-guide`, kept units blank-template button)
17. `review/app95/trades-quote-desk/index.html` (+ `sw.js`) — Standalone modal (rates + clients; replaced bespoke `csvGuideHtml`)
18. `review/app95/gig-driver-pay/index.html` (+ `sw.js`) — Standalone modal (upserted compact shared component)
19. `review/app95/if-something-happens-binder/index.html` (+ `sw.js`) — Standalone modal (replaced bespoke `importGuideHTML()`)
20. `review/app95/caregiver-medication-schedule/index.html` (+ `sw.js`) — Standalone modal (separate shop; verified **0** `"FiledAway"` hits across all files)
21. `review/app95/student-os/index.html` (+ `sw.js`) — Standalone modal (csv + ics; replaced bespoke `guideHtml`)

## Untouched Scope
- `qr-generator/`, `timer-suite/`, `index.html` (Showcase), `sw.js` (Showcase), `_shots/`, `bonuses/`, all `*/bonus/**`, all `*/workbook/**`, and every folder outside `review/app95/**` are byte-identical to baseline `c0fe5f2`.
