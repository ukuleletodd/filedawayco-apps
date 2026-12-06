# APP103 Changed Files

- **Build folder:** `review/app103`
- **Branch:** `neon-app103`
- **Baseline:** verbatim no-edit copy of `review/app76` (`02b08fbec657e634f257a10cfc534397c49a623b`)
- **Job:** `2026-12-06 04:17 ET — TIPS & OVERTIME TRACKER CLOSURE ROUND: SHIFTS-PANE BANNER + WHAT-IF PREVIEW + CSV COMPONENT (main's commission under the Confidence Rule, via Digital Products)`

## Changed Files (strictly inside `review/app103/**`)

1. `review/app103/tips-overtime-deduction-tracker/index.html`
   - **Item 1 — Shifts-Pane Sample Banner (`#sampleBanner`) — Propagated State-Driven Component (from `review/app97`, commit `aba8209`):**
     - Guarded `fa33FrameCss`, `fa40-s1-css`, and `fa76-tips-design-css` `#sampleBanner:not([hidden])` selectors with `:not([style*="display: none"]):not([style*="display:none"]):not([data-fa-sample-off="1"])`.
     - Strengthened `fa38-polish-css` Item 8 with matching `html:not(.faa-home)` and `html#fa-dp2#fa-dp2#fa-dp2#fa-dp2 body #sampleBanner#sampleBanner` hide rules for `[style*="display: none"]`, `[style*="display:none"]`, `[hidden]`, and `[data-fa-sample-off="1"]`.
     - Updated Tips `renderBanner()` to set `data-fa-sample-off` alongside inline `style.display`.
     - Added propagated `app97` state-driven `#sampleBanner` visibility sync inside `fa46-shell-js` `normalizeButtonRow()` (without mutating `.hidden` or touching Deduction pane's `.faa-samp` behaviour) plus `#clearSampleBtn` click synchronization to Home's `#fa38SampleBtn` and `.faa-samp`.
   - **Item 2 — What-If Slider (`#fa11WiR`) — Pure Preview (zero storage writes, zero MAGI write-through):**
     - Added pure in-memory shadow slot `__wiPreviewMagi` and `window.__TIPS.{setPreviewMagi, getRealMagi, isPreview, isSample}` used strictly by `renderSummary()` live display (`#outTotalDed`, `#outTipsDed`, `#outOtDed`, `#phaseOutLine`, `renderTaxSavings`). `#taxProPrint`, `printW2SheetBtn`, Schedule 1-A worksheet (`fa30S1aData`), `#fMagi.value`, `state.magi`, and `localStorage['fac_tips_overtime_v2']` are never mutated.
     - Reconciled `.fa4-side` children in place inside `fa4-js` `render()` so `#fa11Wi` / `#fa11WiR` never detach or lose focus when preview crosses the $150k/$300k phase-out threshold.
     - Guarded `fa11-ux` `rings()` confetti `localStorage` write during active preview.
     - Rewrote `whatIf()` / `wiReset()` for `tips-overtime-deduction-tracker` to drive `window.__TIPS.setPreviewMagi(...)` + `FAA.refresh(true)` with zero `setF('#fMagi', ...)`, zero `persist()`, and zero `localStorage.setItem` calls; resets cleanly on `blur`, `Escape`, `beforeprint`, tab switch away from `faa-home`, `pagehide`, or 2.5s idle after release/keyup.
   - **Item 3 — Shared CSV Import-Instructions Component (`FA_CSV_HELP`, verbatim per `CSV-IMPORT-INSTRUCTIONS-STANDARD-2026-12-05.md` / `review/app95/shared`):**
     - Injected `<style id="fa-csv-help-css">` in `<head>` and `<script id="fa-csv-help-js">` before `</body>` with the canonical `tips-overtime-deduction-tracker` config (`#1F5C45` accent, `#154131` heading, `0px` radius, `#EAF2EC` privacy surface).
     - Mounted `#faCsvHelpHost` in `openImportSheet()` immediately above `.fa38-imp-bar` (open by default until first completed import) and added `FA_CSV_HELP.markImported(SLUG)` in `commitImportedRows()`. Zero import-behaviour changes.
2. `review/app103/tips-overtime-deduction-tracker/sw.js`
   - Bumped cache version `v76a` -> `v103`.
3. `review/app103/sw.js`
   - Bumped Showcase cache version `v58` -> `v103`.
4. `review/app103/APP103-CHANGED-FILES.md`
   - Added this change log.

## Byte-Identical Untouched Scope

- All other apps, Showcase `index.html`, `_shots/`, `bonuses/`, and all `*/bonus/**` and `*/workbook/**` (including `Tips-and-Overtime-Deduction-Tracker-{SAMPLE,BLANK}.xlsx`) inside `review/app103/` remain byte-identical to `review/app76` (`02b08fb`).
- Zero files outside `review/app103/**` were touched.
