# review/app110 — Changed Files (Delist Alert Badge Jitter Fix)

Baseline: verbatim copy of `review/app81` (commit `bc8d939`) at `a8066ea`.

## Files Changed (scoped to `review/app110/delist-alert-reseller-tracker/` only)

1. `review/app110/delist-alert-reseller-tracker/index.html`
   - Replaced `script#fa44-chip-counts` click-to-measure loop and self-retriggering `MutationObserver` with direct read-only state computation (`invChipCounts()`, `salesChipCounts()`, `decorateChipCounts()`, `syncInvChipCounts()`, exposed on `window.__DL.chipCounts` / `window.__DL.syncChipCounts`).
   - Updated `renderInventory()` and `salesChipsDraw()` to decorate filter chip counts directly from state on every render (keeping counts accurate across status filter, search, marketplace filter, sort, stale threshold, own data, Clear sample, and Back to my data) with zero programmatic chip clicks and zero idle DOM wipes.
   - Hardened Compact rows by rendering `.fa45-rack-exp` (`Actions & sites ▾` / `Hide actions ▴`) and `.fa45-open` directly inside `renderInventory()` using shared `window.__FA45_OPEN`, and updated `script#fa45-delist-js` to use delegated click handling on `#invBox` instead of re-injecting buttons on an 80 ms post-click timer.
   - Zero `overflow-x:hidden` added; zero changes to fee/profit/sample math, custom order reorder controls, or workbook/bonus assets.
2. `review/app110/delist-alert-reseller-tracker/sw.js`
   - Bumped offline cache key from `faa25-delist-alert-reseller-tracker-v81a` (`v-app81a`) to `faa25-delist-alert-reseller-tracker-v110a` (`v-app110a`).
3. `review/app110/APP110-CHANGED-FILES.md`
   - This manifest.

All other apps, bonus files, and workbooks under `review/app110/` are byte-identical to `review/app81`.
