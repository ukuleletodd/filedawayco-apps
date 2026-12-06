# APP144-CHANGED-FILES — Debt Payoff Planner (FIX-5 Scoped Charm Fix)

- **Branch:** `neon-app144` (local commit only; not pushed)
- **Baseline commit:** `3109335` (`app144: baseline copy of review/app117/debt-payoff-planner (4a4320d), no edits`)
- **Base line preserved:** `review/app117/debt-payoff-planner` (Muse blind `9.6/9.6/9.6`, FINISHED YES, commit `4a4320d`) carrying `app104` decision-card strategy wiring (Muse blind `9.6/9.6/9.6`, FINISHED YES, commit `4c1a199`), `app71` Coupon-Stub Blue design pass, `app97` state-driven sample banner guard, and `app117` cobalt `FA_CSV_HELP` panel.
- **Model / Effort:** Gemini 4 Neon, Extra High (`xhigh`)
- **Scope:** ONLY `review/app144/debt-payoff-planner/index.html`, `review/app144/debt-payoff-planner/sw.js`, and `review/app144/APP144-CHANGED-FILES.md`. Zero edits to any other `review/appN` folder, Showcase, workbooks, bonus PDFs/CSVs, icons, or manifest.

## Changed Files

1. `review/app144/debt-payoff-planner/index.html`
   - **FIX-5 (1) — Retire `#arObjHero` & compact November payment status into a 1-row ribbon inside `#fa31Route`:**
     - Retired `#arObjHero` creation in `#fa33IdentityJs` (`mount()`/`sync()` remove any stale `#arObjHero`), retired hero art injection in `syncCouponHero()` (`#fa71-debt-design-js`), and hid `#arObjHero` defensively in `#fa144-charm-css` (`139 px` height reclaimed at `390x844`; `110 px` at `1366x900`).
     - Integrated the live strategy + estimated-interest summary line (`<p class="fa144-stub-sub" id="arObjSub">`) directly inside `#fa31Route .fa31-pagehd` (preserving live `fa34SetObj()` strategy updates and `app104` decision-card regression parity without duplicating `"Jan 2029"`), framed by a cobalt dashed coupon-perforation border.
     - Condensed populated `#fa31Alert` (November 2026 payments status) from a separate `190 px` card into a compact 1-row `44 px+` ribbon (`.fa144-nov-ribbon`, green `#EEF7F1` when all paid, brick-tinted when past due, cobalt-tinted in progress) inside `#fa31Route` with a `44 px` `Check-off ›` button.
     - Measured effect:
       - Phone (`390x844` SAMPLE): `#arObjHero` `exists=true (h=139px)` -> `exists=false`; `#fa31Route` top moved `y=628 (74.4% chrome)` -> `y=251 (29.7% chrome)`; `Store Card` moved `y=903..1021 (fullyInVp=false)` -> `y=644..756 (fullyInVp=true)` (with `Visa` also visible on screen one).
       - Desktop (`1366x900` SAMPLE): `#fa31Route` top moved `y=574 (63.8%)` -> `y=268 (29.8%)`; `Store Card` moved `y=785..903 (partiallyInVp)` -> `y=580..698 (fullyInVp=true)`, bringing all 3 sample debts cleanly above `900 px`.
   - **FIX-5 (2) — Above-fold cobalt trust strip & hide duplicate `#fa38HomeBar` on non-Plan tabs:**
     - Added `#dpTrustStrip` (`.dp-trust-strip`: inline cobalt padlock SVG + `Saved only on this device · No bank login · Planning estimate, not financial advice.`, `#162D47` on `#EDF3F8`, `>12:1` contrast) inside `#fa31Route` (populated/SAMPLE) and inside `#fa31Alert.fa71-empty-card` (EMPTY).
     - Measured trust position: `390` SAMPLE `y=2573..2591 (false)` -> `y=413..445 (trustFullyInVp=true)`; `390` EMPTY `y=347..395 (true)`; `1366` SAMPLE `y=1478..1496 (false)` -> `y=376..393 (trustFullyInVp=true)`; `1366` EMPTY `y=270..311 (true)`.
     - Hid `#fa40StripWrap` and `#fa38HomeBar` on non-Plan tabs (`html.faa-det`) in `#fa144-charm-css` and compacted `#sampleBanner` on non-Plan tabs into a single `62 px` horizontal ribbon with a `44 px` `Clear sample` button (killing the stacked `133..370 px` double sample banner on `Debts`, `Payments`, `Compare`, `Schedule`, `Budget`, and `Print`, reclaiming `~180 px` per inner tab while keeping `Plan` Home buttons untouched).
   - **FIX-5 (3) — Fix `'Sched >'` clip, align tab DOM order & keep exact AI disclosure:**
     - Wrapped `#faa .fa31-tabs` navigation inside `.fa144-tabs-sc` (`flex: 1 1 0%; min-width: 0; overflow-x: auto`) with `overflow-x: clip` on `#faa .fa31-tabs`, appended `Help` directly after `Print` at `build()` time, and zeroed CSS `order` on all 8 tabs (`domOrder === visOrder === ["Plan","Debts","Payments","Compare","Schedule","Budget","Print","Help"]`, `order: 0` on every tab).
     - Updated `#fa47-tab-gate-js` and `#fa144-charm-css` so `.fa47-swipe-cue` (`<span role="button" tabindex="0">`, `44x44 px` cobalt `›` dock) sits cleanly outside `.fa144-tabs-sc` (`x=346..390`) with alpha edge fade masks and `28 px` `.fa58-scroll-end` clearance, hiding automatically at scroll end (`cueOverlap: 48px -> 0px`, `cueAtEnd: false`, `Help` unobstructed at `x=297..350`).
     - Updated Help's AI disclosure (`#faAiDisclosure`) to the exact mandatory sentence: `This app was designed and built with help from AI tools and checked by a person.` (`aiExact: false -> true`).
   - **EXTRA ITEM — FA44 chip-count click-to-measure loop fix (`app110` pattern):**
     - Red check on baseline Debts tab confirmed `<script id="fa44-chip-counts">` was present and firing an infinite loop every ~326 ms (`48` programmatic chip clicks + `136` DOM mutations in 2.5 s idle; `42` clicks + `126` mutations in 2.5 s after user click).
     - Moved chip-count computation (`debtChipCounts(st)`) directly into `renderDebts()` (matching `debtMatch(d)` including live search filtering) and replaced `#fa44-chip-counts` with a zero-click no-op shim.
     - Green check verified accurate live counts (`All (3)`, `Still owed (3)`, `Cleared (0)`, `Cards (2)`, `Loans and other (1)`; search `"visa"` -> `All (1), Still owed (1), Cleared (0), Cards (1), Loans and other (0)`) with **`0` idle clicks, `0` post-click programmatic clicks, and `0` idle DOM mutations**.
   - **Small Muse leftovers folded in (same file, zero regressions):**
     - *Muse `app117` leftover #2:* Updated FA38 CSV preview table for `debt-payoff-planner` to display `Debt name · Balance · APR · Minimum` columns instead of generic `Date · Details · Gross / Main · Fees / Extra`.
     - *Muse `app104` leftover #1:* Aligned `#arDebtSampNote` in the Add-a-debt sheet to the real safer §6 behavior (`Anything you add is saved as yours alongside the sample — tap Clear sample data anytime to remove only the sample.`).
   - **Preserved verbatim:** All `app104` decision-card strategy wiring (35/35 regression checks PASS), `app117` cobalt `FA_CSV_HELP` across all 3 import surfaces + live CSV import / duplicate skip / Keep-prechecked boundary / Undo (33/33 checks PASS), canonical sample figures to the cent (`$9,690` total debt, Avalanche/Snowball `$1,563.68` / 26 mo / `Jan 2029`, Minimums `$6,341.31` / 96 mo / `Nov 2034`, savings `$4,777.63`), shared FiledAwayCo header geometry (`34x34@14,15`, name `x=58`, byline `y=36`, tabs `y=64`, cobalt coupon ticks), `overflow-x:clip` on `html,body`, and `0` banned UI elements.

2. `review/app144/debt-payoff-planner/sw.js`
   - Bumped offline cache key from `faa25-debt-payoff-planner-v117` to `faa25-debt-payoff-planner-v144` and updated header comment date (`app144, 2026-12-06`).

3. `review/app144/APP144-CHANGED-FILES.md`
   - Added this change log.
