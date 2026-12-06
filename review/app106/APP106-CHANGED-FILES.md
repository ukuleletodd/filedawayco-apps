# APP106 CHANGED FILES — Full Design Pass (16 of 24): Catch-Up Bookkeeping

- **Job Block:** `=== 2026-12-05 22:07 ET — FULL DESIGN PASS (16 of 24): CATCH-UP BOOKKEEPING (Todd's directive 2026-12-05 ~22:05 ET, via main + Digital Products) ===` (amended by `2026-12-05 22:42 ET — ADDENDUM TO ALL 24 FULL DESIGN PASS BLOCKS BELOW: THE BINDER PATTERN`)
- **Build of Record (Baseline):** `review/app56` (`1e6f2bd`, blind 9.7 phone / 9.7 desktop / 9.3 Showcase, FINISHED)
- **Baseline Commit:** `234e0fcf6a9215badc16c3534555dfa369b82d76` (exact 302-file copy of `review/app56`, zero edits)
- **Model / Effort:** Gemini 4 Neon, Extra High (`gemini-4-neon-xhigh`)
- **Spend Cap:** NONE

## Files Modified / Added Strictly Inside `review/app106/**` (6 files; 0 outside `review/app106/**`)

1. `review/app106/catch-up-bookkeeping/index.html`
   - Deepened Catch-Up's own Rescue-Orange (`#B34700` / `#943A00` / `#DF6211`) + Deep Slate-Navy (`#16233F`) + Warm Archival Linen (`#F7F2E8` / `#FFFDF8`) palette and Arrival square-corner stationery craft floor (`::selection`, `caret-color`, `scroll-padding-top: 120px`, `:hover` gated behind `@media (hover: hover) and (pointer: fine)`, `prefers-reduced-motion`, non-blocking `.cu-toast`, `overscroll-behavior: contain` on inner modals only, `overflow-x: clip` only on `html, body`).
   - **Binder Pattern Move 1 (Designed First Screen):** 2-column Rescue Desk (`align-items: start` fixing Muse app56 Fix #7 stretched right-card void), welcoming Fresh Rescue Desk empty state with authored folder-runway SVG and 3 plain steps, locked 64/70px Figma header and 0px-drift fixed-width 5-state sample/import bar.
   - **Binder Pattern Move 2 (Signature Element):** **The Catch-Up Rescue Runway & Gauge Plate (`#cuRescueRunway`)** — dark navy faceplate with 4px rescue-orange cornice, segmented inline SVG month gauge, live caught-up percentage pill, and interactive manila-tabbed Month Folder Runway (`Apr`..`Sep` in one symmetrical horizontal row on phone & desktop).
   - **Binder Pattern Move 3 (Emotional-Register Copy):** Replaced generic ALL-CAPS eyebrows with calm relief-first headings ("A rescue that feels like relief, not judgement — months behind, caught up kindly").
   - **Binder Pattern Move 4 (Designed Trust / Proof Element):** `#cuTrustPlaque` (authored padlock-folder SVG, on-device privacy promise, honest legal/tax scope, Save/Restore backup links, and always-visible `#cuHomeHelpLink`) promoted onto First Screen (above desktop fold), plus `#cuCsvGuide` on-device custody seal directly above the CSV file picker.
   - **4 Strictly Additive Extras (zero core calculation or `fac_catchup_bookkeeping_v1` schema changes):**
     1. Suite-Standard CSV Import Instructions Component (`#cuCsvGuide`, open before 1st import, collapsed after via UI-only key `fa_csv_imp_done_catch-up-bookkeeping`).
     2. Collapsible 10-second Guided Sample Tour (`#cuSampleTour`, closed by default, 0 extra sample/import buttons).
     3. Sort Backlog Relief Progress Bar (`#cuSortMeter`) + Quick-Pick Category Chips (`.cu-qchips`) + scroll-anchor preservation after "Apply to all" (closing Muse app56 Fix #2: `705px -> 705px`, 0px jump).
     4. Tax Top Print CTA (`#cuTaxTopPrint`) + Proportional Expense Mix Bar (`#cuExpMix`) + Deductible Expenses uncategorised clarity split (closing Muse app56 Fix #6) + 2-column Schedule C Folio + Collapsible Inline Paper Preview (`#cuTaxPreviewCard`) + upgraded `@media print` (hides unenabled `#cuPriorBox`, adds `SAMPLE FIGURES — EXAMPLE ONLY` badge on sample printouts, double-underlined Schedule C Net).
   - Closed-month archival stamp card (`.cu-closed-stamp`) and proportioned Statement Tie-Out inputs on Close tab.
2. `review/app106/catch-up-bookkeeping/sw.js`
   - Bumped offline cache key to `faa106-catch-up-bookkeeping-v106a`.
3. `review/app106/index.html`
   - Added `.card[hidden] { display: none !important; }` filter fix (closing Muse app56 Fix #1).
   - Upgraded `#catch-up-bookkeeping` Showcase card copy to Catch-Up's emotional register ("Behind on your books? Catch up kindly — bulk-sort bank CSVs, close one month at a time, and finish tax-ready."), elevated first stat tile to `Private / stays on device`, refined Rescue motif icon, kept single-line title at 360/390/412/1366.
4. `review/app106/sw.js`
   - Bumped Showcase offline cache key to `fac-showcase-v106a`.
5. `review/app106/_shots/catch-up-bookkeeping.jpg`
   - Replaced microscopic full-screen thumbnail with crisp 880x550 JPEG hero crop of the Rescue Runway + `Months behind: 6` + all 6 Month Folders unclipped (closing Muse app56 Fix #4).
6. `review/app106/APP106-CHANGED-FILES.md`
   - This manifest.

## Untouched Assets (Byte-Identical to `review/app56`)
- All 297 other files inside `review/app106/` (including `Catch-Up-Bookkeeping-System-SAMPLE.xlsx`, `Catch-Up-Bookkeeping-System-BLANK.xlsx`, all 4 static bonus PDFs, icons, manifest, and every other app in the suite).
