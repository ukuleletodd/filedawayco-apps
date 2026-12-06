# review/app104 — Debt Payoff Planner Decision-Card Fix

Commission: `START-ANTIGRAVITY.txt` — `=== 2026-12-06 04:28 ET — DEBT DECISION-CARD FIX: THE CARD WRITES THE STRATEGY IT DISPLAYS (main's commission under the Confidence Rule, via Digital Products) ===`

Base: Verbatim copy of `review/app97` (`aba8209`), which carries `review/app71`'s Debt Payoff Planner coupon-book design pass WITH the `app97`-verified state-driven sample-banner fix and Showcase Debt card `"estimated interest"` wording.

## Files Modified Strictly Under `review/app104/**`

1. `review/app104/debt-payoff-planner/index.html`
   - Added `v31SetStrategy(k)` on `window.__DEBT.setStrategy` and routed `[data-strat]` clicks through it so strategy chips and the Plan-tab Decision card share one canonical write path (`state.strategy = k; persist(); renderAll(); FAA.refresh(true)`).
   - Updated `v31Plans(override)` to honor optional state/strategy overrides while keeping zero-argument calls identical.
   - Updated `#arPatDeck` Decision card (`fa32-patterns`): reads `fac_debt_payoff_v2.strategy` as the single source of truth (`fa32_dec_debt-payoff-planner` mirrors it rather than leading it); picking an order on `[data-ar-pick]` writes `fac_debt_payoff_v2.strategy`, recomputes the plan immediately, updates card buttons in-place, and refreshes `fa34` verdicts and `fa71` live pace curve synchronously.
   - Updated `syncDebt()` (`fa34-live-verdicts`): computes Avalanche, Snowball, and active plans under each option's own order via unmodified `window.__DEBT.simulatePlan(...)` so each option's sub-line displays its own computed interest (e.g., `$435.58` vs `$483.54` on the non-tie case, `$1,563.68` tie on the sample, honest minimums prompt when unpaid), and syncs the decision card's `"Current pick"` indicator whenever strategy changes from any control or restore.
   - Exposed `window.__fa34SyncDebt` and `window.__fa71SyncAll` for flicker-free synchronous refreshes.
   - Untouched: calculation engine (`simulatePlan` / `simulatePlanCore`), `app97` banner state behaviour (`renderBanner`, `fa40-s1-css`, `fa38-polish-css`, `fa46-shell-js`), canonical sample figures (`$9,690` / `$1,563.68` / `26 months` / `Jan 2029`), coupon-book design CSS, and restore file inputs (`#faa2File` and `#restoreFile`).
2. `review/app104/debt-payoff-planner/sw.js` — bumped offline cache key `v71` -> `v104`.
3. `review/app104/sw.js` — bumped Showcase offline cache key `v58` -> `v104`.
4. `review/app104/APP104-CHANGED-FILES.md` — this change log.
