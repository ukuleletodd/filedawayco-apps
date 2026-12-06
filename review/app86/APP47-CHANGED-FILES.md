# APP47 Changed Files & Targeted Score-Climb Summary

- **Baseline**: `review/app47` (exact copy of `review/app46` at `e7f0018`, local commit `c0b8841` on branch `neon-app47` in `D:\FiledAwayCo\wt-app47`).
- **Scope**: Strictly under `review/app47/**` (0 edits to `review/app46` or older, 0 edits outside `review/app47/**`, 0 banned commits).
- **Money maths & identity guard**: Zero changes to formulas, rounding, totals, or per-app palettes/accents/motifs/fonts. Zero `overflow-x:hidden` added to `html` or `body`.

## Targeted Fixes in `review/app47/**`

1. **P0-1 Showcase card title overlap (Todd t342u) + Muse #4 lead thumbnail & lighter fold** (`review/app47/index.html`)
   - Replaced `#fa46-showcase-css` with `#fa47-showcase-css`: `h2` placed on auto-sized grid row 1 and `.ben` on grid row 2 (eliminating hardcoded `margin: 28px 0 0` overlap — `21` overlaps across 360/390/412 -> `0`).
   - Changed `.card .ph` to `112x70` (`16:10`, matching the real `880x550` screenshots) with `object-position: left top` so `"Seller Dashboard"` is never left-clipped (`"ashboard"` -> `"Seller Dashboard"`).
   - Spanned `.fa39-inside` (`"What's inside & free extras"`) full width (`grid-column: 1 / -1`) and tightened phone fold rhythm (`leadCtaBot=712px` at 390, down from `761px`).

2. **P0-2 Hub `"profit is not defined"` root-cause fix** (`self-employed-money-system/parts/owe.html`, rebuilt into `parts/owe.js` and `Self-Employed-Money-System-one-file.html`)
   - Removed the stray strict-mode undeclared assignment `profit = round2(Number(st.hubBooksProfit));` inside `computeQuarterlySummary(st, year)` (line 3266) that threw `ReferenceError: profit is not defined` whenever `hubBooksProfit` was populated by Books sync.
   - Verified `>= 10` full sample cycles + explicit `hubBooksProfit` stress at 390 & 1366 on both folder and one-file builds with `0` page/console errors.

3. **P1-1 1099 Quarterly Tax Planner desktop nav at 1366px** (`1099-quarterly-tax-planner/index.html`)
   - Guarded `.fa46-hide-mob` assignment to `window.innerWidth < 960` and added desktop `#fa31Side > nav.faa-nav` auto-width lock (`#fa47-tab-gate-css`), fixing `5 Payments`, `6 1099s`, and `? Help` from `928.9px` wide (`nav sw=3348px`) to normal widths (`90.1px–159.9px`, `nav sw=1366px <= viewport`, all 7 steps visible).
   - Minor: removed hidden duplicate `#clearSampleBtn` and `.faa-samp` clear button from DOM while routing `clearSample()` cleanly via `window.__FA47_1099_CLEAR`.

4. **P1-2 Hub Tax part + one-file build reachable-tab mobile nav** (`self-employed-money-system/parts/tax.html`, rebuilt into `parts/tax.js` and `Self-Employed-Money-System-one-file.html`)
   - Added `#fa47-tax-part-nav-css` + `#fa47-tax-part-nav-js`: 5-column fit-all bar (`1 Estimate | 2 Numbers | 3 Income | 4 Write-offs | More ▾`) at `<=959px` with clickable `#fa47TaxMoreMenu` popover (`5 Payments | 6 1099s | ? Help`) inside both Hub `#f-tax` iframe (`html.in-suite`) and standalone `parts/tax.html`; full 7-tab row at `>=960px`; removed hidden `#clearSampleBtn` from DOM.

5. **Suite-wide TAB GATE** (all 16 apps + Hub `parts/books.html`, `parts/owe.html`, `parts/tax.html`, and one-file build)
   - Added `#fa47-tab-gate-css` + `#fa47-tab-gate-js` rendering a flush-right high-contrast fade + circular clickable `›` swipe cue (`.fa47-swipe-cue`, `order: 9999`) on every horizontally scrolling phone tab strip (`Debt Payoff`, `First $100K`, `Freelancer`, `Bookkeeping`, `Tips & OT`, `UGC`, `Well Kept` (`sw=470`), Hub `parts/books.html`, Hub `parts/owe.html`) -> `0` TAB GATE violations across all 20 surfaces at 390 & 1366.
   - Un-pinned `First $100K`'s sticky `Help` button so it sits inline at the end of the scrollable row instead of overlapping `Charts` at 390px.

6. **Muse leftovers 1–6 + Minors**
   - **Hub Today/Home** (`self-employed-money-system/index.html` + one-file): renders full sample-contract sentence (`#fa42Contract`) directly visible on Today/Home (not hidden inside collapsed `<details>`) while preserving alert-first calm fold (`folBot=751px` @390, `877px` @1366).
   - **Hub vs Freelancer set-aside agreement** (`parts/owe.html`, `self-employed-money-system/index.html`, `freelancer-money-system/index.html`): aligned `parts/owe.html` `sampleState()` to `taxPct: 14.1` (`$1,256.79` matching Hub Tax & standalone Freelancer on `$8,913.42` profit); hardened clear-sample to restore `25%` default when `prevTaxPct == null`; added clear on-screen sample-rate note.
   - **Seller Dashboard** (`seller-dashboard/index.html`): stopped mounting retired `#arObjHero` and removed duplicate `"$185.46 kept"` text from hidden `#arPatDeck` so `$185.46` appears once in DOM and once per 844px phone screen window.
   - **LOAD-IN** (`load-in/index.html`): removed duplicate `Clear sample` button emitted inside `#fa31Samp` and `.faa-samp` so only `#fa38SampleBtn` exists on Home.
   - **Timer Suite** (`timer-suite/index.html`): hid duplicate `.faa-samp` note line inside `#fa40TimerStrip #fa31SampSlot` so the sample note prints once above the contract sentence.
   - **Debt Payoff Planner** (`debt-payoff-planner/index.html`): moved `Help` tab to the end (after `Payments` and `Print`) in both DOM and visual order.
   - **Build comments**: renamed visible `app46` shared-header comments inside `review/app47/**` to `app47`.

## Complete List of Changed Files (`review/app47/**`)

- `review/app47/APP47-CHANGED-FILES.md` (new)
- `review/app47/index.html`
- `review/app47/1099-quarterly-tax-planner/index.html`
- `review/app47/clear-wedding-planner/index.html`
- `review/app47/debt-payoff-planner/index.html`
- `review/app47/delist-alert-reseller-tracker/index.html`
- `review/app47/first-100k-banked-planner/index.html`
- `review/app47/freelancer-money-system/index.html`
- `review/app47/load-in/index.html`
- `review/app47/qr-generator/index.html`
- `review/app47/self-employed-money-system/index.html`
- `review/app47/self-employed-money-system/Self-Employed-Money-System-one-file.html`
- `review/app47/self-employed-money-system/parts/books.html`
- `review/app47/self-employed-money-system/parts/books.js`
- `review/app47/self-employed-money-system/parts/owe.html`
- `review/app47/self-employed-money-system/parts/owe.js`
- `review/app47/self-employed-money-system/parts/tax.html`
- `review/app47/self-employed-money-system/parts/tax.js`
- `review/app47/seller-dashboard/index.html`
- `review/app47/small-business-bookkeeping/index.html`
- `review/app47/timer-suite/index.html`
- `review/app47/tips-overtime-deduction-tracker/index.html`
- `review/app47/true-hourly/index.html`
- `review/app47/ugc-creator-kit/index.html`
- `review/app47/well-kept-host-kit/index.html`
