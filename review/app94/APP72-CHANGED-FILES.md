# review/app72 — Changed Files (1099 Quarterly Tax Planner — Deeper Design Pass 2 of 24)

Baseline: verbatim copy of `review/app58` (`b909142`, blind 9.6/9.6 FINISHED) in commit `850903b`.

## Files modified or added on top of baseline
1. `review/app72/1099-quarterly-tax-planner/index.html`
   - Committed Deep Voucher-Green Archival 1040-ES Folio visual system (`#fa72-1099-design-css`, zero-shadow Arrival geometry, unified pine/cream/brass colour ramp, AAA text contrast, locked `1099 Tax Planner` masthead & Sample/Import geometry preserved).
   - Fixed 7 visual/layout bugs found in BEFORE audit: `#fa28Lines` badge text overlap (`padding-left: 48px`), desktop `.app` flush-left lopsided layout on Tabs 2–5 (centered `1120px`), voucher lead-line/how-got ordering (`#fa40VoucherLead` directly under `$2,661` + balanced 2×2 action grid + compact desktop folio masthead), Step 6 (`6 1099s`) Estimate-table bleed-through (clean 2-column 1099 cards), calm Empty State with 3-step micro-guide (`#fa72EmptySteps`), mixed button radii & era colours, and upgraded archival printables (`FA6.printSheet`, `buildExportHTML`, Print Preview chrome, and `@media print` 1-page summary).
   - Added 3 additive, removable, zero-data-model, zero-math-change extras (`#fa72-1099-design-js`):
     1. Printable 4-Quarter Cut-Out Form 1040-ES Reference Voucher Sheet (`#fa72PrintVouchersBtn`, `#fa72PayPrintVouchersBtn`).
     2. Quick Paycheck Split ("Got paid today?") read-only collapsible calculator on Estimate (`#fa72PaySplitCard`).
     3. Quiet "Paying on IRS Direct Pay?" payment-day reference drawer on Step 5 Payments (`#fa72DirectPayDrawer`).
2. `review/app72/1099-quarterly-tax-planner/sw.js` — bumped offline cache name to `faa25-1099-quarterly-tax-planner-v72a`.
3. `review/app72/sw.js` — bumped Showcase cache key with `-app72` suffix.
4. `review/app72/_shots/1099-quarterly-tax-planner.jpg` — refreshed 880×550 Showcase thumbnail showing the updated `1099 Tax Planner` header, all 7 unclipped tabs, and the `$2,661` Payment Voucher 4 of 4.
5. `review/app72/APP72-CHANGED-FILES.md` — this file.

## Unchanged
- All tax-calculation formulas, 2026/2027 IRS/SSA tables, mileage split rates (72.5¢ / 76¢), safe-harbor logic, CSV mapper, and `localStorage` schemas are untouched and verified bit-for-bit identical to `review/app58`.
- All sibling apps and all other `review/appN` folders are untouched.
