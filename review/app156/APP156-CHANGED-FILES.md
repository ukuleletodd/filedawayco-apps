# APP156 Changed Files — Tips & Overtime Deduction Tracker (FIX-17 Scoped Charm Fix)

- **Branch:** `neon-app156` (local commit only; not pushed)
- **Baseline:** `9289a83` — no-edit copy of `review/app103/tips-overtime-deduction-tracker/` (`48ccadb`, 16 files)
- **Model / Effort:** Gemini 4 Neon, Extra High (`xhigh`)

## Files Modified / Added

1. **`review/app156/tips-overtime-deduction-tracker/index.html`**
   - **FIX-17 (1) — Fold phone intro into Guest Check header so trust stub fits inside `390x844`:**
     - Added `<style id="fa156-charm-css">` and updated `enhanceGuestCheckHero()` in `#fa76-tips-design-js` to fold the pocket-notebook tagline cleanly inside `.tk-check-hd` on phone (`<=640px`), hide the standalone `.faa-one` above the ticket on phone, enforce `minmax(0, 1fr)` / `max-width: 100%` on mobile grid/hero wrappers (symmetric 12px margins at `360px` and `390px` in both SAMPLE and EMPTY states), and gently tighten vertical rhythm on phone (`chromePct` `41.4% -> 31.0%`; trust row `y=868..943 -> y=694..758`, `trustFullyInVp=true` at `360`, `390`, and `1366`).
     - Desktop (`>=960px`) retains standalone `.faa-one` and pulls the full trust stub including action buttons cleanly inside `1366x900` (`bottom=891 <= 900`).
   - **FIX-17 (2) — Remove redundant second inner `.tabbar` and route `Shifts` / `Paycheck check` / `W-2 check` directly:**
     - Hid `.shell .tabbar` under `html.faa-on:not(.in-suite)` via `#fa156-charm-css`.
     - Added explicit `html[data-tk-rec="shifts|pay|w2"]` section routing inside `#pane-records` and updated `#fa31-tips-overtime-deduction-tracker-js` (`GO`, `setRecSec`, `go`, `current`, `sync`, `boot`) and `switchTab()` so `Shifts`, `Overtime check`, `Paycheck check`, and `W-2 check` open directly at `scrollY=0` to their dedicated sections (header and `#sampleBanner` stay cleanly visible at top; no `scrollIntoView` scroll-off or scroll-guessed tab highlighting).
   - **FIX-17 (3) — Fix `'Pay >'` phone tab overlap and add exact AI disclosure:**
     - Made `#faa > nav.faa-nav > .in` the horizontal scroller on `<960px` with alpha edge-fade masks (`fa47-has-more-r` / `fa47-has-more-l`) and docked `.fa47-swipe-cue` outside `.in` on solid `#FFFDF7` with a Diner Green (`#1F5C45`) chevron pill (`0px` overlap between visible tab text and cue; `overflow-x: clip` on `#faa > nav.faa-nav`, zero `overflow-x: hidden` anywhere in `index.html`). Updated `syncStrip()` in `#fa47-tab-gate-js` accordingly.
     - Inserted the exact mandatory AI disclosure sentence (`This app was designed and built with help from AI tools and checked by a person.`) in `helpSheet()` (Shift Ticket Guide) and `#fa30Src`.
   - **Extra Item (FA44 chip-count click-to-measure loop, `app110` `4a88c66` pattern):**
     - Verified baseline RED: `#fa44-chip-counts` ran an active infinite loop on `Shifts` (`21` synthetic clicks and `21` DOM mutations per `2.5s` idle).
     - Computed employer filter chip counts (`All jobs (N)`, `<Employer> (N)`) directly from `state.entries` inside `renderSummary()` and replaced `#fa44-chip-counts` with a zero-click stub (`0` idle synthetic clicks, `0` idle mutations, `0` layout shift).
   - **Muse Leftover #1 (`MUSE-RESULT-2026-12-06-app103-tips-closure-blind.txt`):**
     - Wired `#draftForm` submit (manual entry / pasted pay-stub draft while sample is on, excluding Home 3-question wizard which already prompts at Q3) to `window.FA38.askKeepOrReplace()` (`#fa25Smp` with `keep` pre-checked and 2-tap `replace` guard + undo).
2. **`review/app156/tips-overtime-deduction-tracker/sw.js`**
   - Bumped offline cache key from `faa25-tips-overtime-deduction-tracker-v103` to `faa25-tips-overtime-deduction-tracker-v156` (comment `v-app156`).
3. **`review/app156/APP156-CHANGED-FILES.md`**
   - This manifest.

## Preserved Unchanged
- `app103` preview-only What-If slider (`0` storage writes, `$150k` phase-out math, `#fMagi` & `#taxProPrint` untouched).
- `app103` state-driven `#sampleBanner` across all non-Home panes and across reload/restore.
- Shared `FA_CSV_HELP` component (verbatim copy, open before first import, collapses after first import).
- IRS tips/overtime caps, 71-entry TTOC occupation table, Diner Guest Check visual identity, canonical sample totals (`$898.00` tips / `$34.38` OT / `$932.38` total), and all 14 untouched bonus/workbook/icon/manifest assets.
