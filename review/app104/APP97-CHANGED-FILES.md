# APP97 CHANGED FILES — Suite-Level Sample-Banner State Fix (2026-12-06)

- **Job block**: `=== 2026-12-06 00:47 ET — FIX ROUND: SUITE-LEVEL SAMPLE-BANNER STATE FIX (main's commission under the Confidence Rule, via Digital Products) ===`
- **Baseline assembly**: Clean no-edit assembly of all 16 classic Arrival-suite apps from their latest design-pass builds (`app69` Hub, `app71` Debt, `app72` 1099, `app73` $100K, `app74` Freelancer, `app75` Seller, `app76` Tips, `app77` Bookkeeping, `app78` UGC, `app79` Host, `app80` Wedding, `app81` Delist, `app82` True Hourly, `app84` Timer, `app92` LOAD-IN & QR) + `app93` Showcase.

## Root Cause Fixed Once in Shared Component
1. **Shared CSS specificity regression (`fa40-s1-css` + `fa38-polish-css` + `fa79-host-design-css`)**:
   - `<style id="fa40-s1-css">` set `html:not(.faa-home) #sampleBanner:not([hidden]) { display: flex !important; }` (specificity 1,2,1), overriding `<style id="fa38-polish-css">` Item 8 `#sampleBanner[style*="display: none"]` (specificity 1,1,0) and forcing `#sampleBanner` visible on every non-Home tab whenever an app hid `#sampleBanner` via `style.display = "none"` without `.hidden = true`.
   - Fixed once in the shared `fa40-s1-css` selector (`:not([hidden]):not([style*="display: none"]):not([style*="display:none"]):not([data-fa-sample-off="1"])`), strengthened `fa38-polish-css` Item 8 across all 16 classic apps + Hub parts + Hub one-file, and applied the same guard to `well-kept-host-kit`'s `fa79-host-design-css` `#sampleBanner` rule.
2. **Shared JS state-driven sync (`fa46-shell-js`)**:
   - Added a state-driven `#sampleBanner` visibility guard inside `normalizeButtonRow()` across all 16 classic apps + Hub one-file: sets `data-fa-sample-off` and `style.display = "none"` / `.faa-samp.hidden = true` from actual sample state (storage `sample` boolean + `FA38.isSampleNow()`) without mutating `#sampleBanner.hidden` (preserving `FAA.isSample()` / Timer Suite's `!sban.hidden` contract on sample reload).
   - Added `#clearSampleBtn` click synchronization in `fa46-shell-js` so clearing sample from any non-Home tab immediately refreshes Home's `#fa38SampleBtn` and `.faa-samp`.
3. **One-by-one sample deletion retirement (no data-model changes)**:
   - `first-100k-banked-planner/index.html`: derives `hasS` from actual sample entries/flags, syncs `state.sample`, and retires sample furniture (`sample`, `goals`, `bills`, `autoPlan`, `burnSample`, `plan30`) when the last `sample:true` deposit is deleted or converted via edit (preserving all user-owned entries and full-state Undo). Clears both the `"Sample saver: Maya"` banner and the lingering `"Needs a look (1)"` scheduled-transfer reminder + Deposits tab `"1"` badge.
   - `debt-payoff-planner/index.html`: removes sticky `state.sample ||` self-OR in `renderBanner()`, syncs `data-fa-sample-off`, and retires sample `payments` / `windfalls` / `budgetFinder.items` when the last `sample:true` debt is deleted (preserving user-owned entries and full-state Undo).
   - `freelancer-money-system/index.html`: removes sticky `state.sample ||` self-OR in `renderBanner()` and syncs `data-fa-sample-off`. Restore/import copy untouched.
4. **Riding along (Showcase Debt card wording only)**:
   - `index.html`: `"the exact interest a payoff plan saves"` -> `"estimated interest a payoff plan saves"` (1 replacement, 0 other edits).

## Files Modified (22 total, strictly under `review/app97/**`)
1. `review/app97/1099-quarterly-tax-planner/index.html`
2. `review/app97/debt-payoff-planner/index.html`
3. `review/app97/first-100k-banked-planner/index.html`
4. `review/app97/freelancer-money-system/index.html`
5. `review/app97/self-employed-money-system/index.html`
6. `review/app97/self-employed-money-system/parts/books.html`
7. `review/app97/self-employed-money-system/parts/owe.html`
8. `review/app97/self-employed-money-system/parts/tax.html`
9. `review/app97/self-employed-money-system/Self-Employed-Money-System-one-file.html`
10. `review/app97/seller-dashboard/index.html`
11. `review/app97/tips-overtime-deduction-tracker/index.html`
12. `review/app97/small-business-bookkeeping/index.html`
13. `review/app97/ugc-creator-kit/index.html`
14. `review/app97/well-kept-host-kit/index.html`
15. `review/app97/clear-wedding-planner/index.html`
16. `review/app97/delist-alert-reseller-tracker/index.html`
17. `review/app97/true-hourly/index.html`
18. `review/app97/timer-suite/index.html`
19. `review/app97/load-in/index.html`
20. `review/app97/qr-generator/index.html`
21. `review/app97/index.html`
22. `review/app97/APP97-CHANGED-FILES.md` (this file)

## Standalone Apps Carrying Their Own Native Sample-Bar Variant (Not Merged)
Per `escalate_when`, the 8 newer standalone apps do not carry `#sampleBanner`, `fa40-s1-css`, `fa38-polish-css`, or `fa46-shell-js` and were NOT force-merged:
- `catch-up-bookkeeping`, `landlord-rent-schedule-e`, `trades-quote-desk`, `gig-driver-pay`, `student-os`, `creator-content-system`, `if-something-happens-binder`, `caregiver-medication-schedule`.
