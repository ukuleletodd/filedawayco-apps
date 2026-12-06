# APP101 Changed Files — 1099 Tax Planner Fix Round 2

- **Commission:** `START-ANTIGRAVITY.txt` — `=== 2026-12-06 03:29 ET — 1099 TAX PLANNER NEXT FIX ROUND: ESTIMATOR STRIP + WHAT-IF SLIDER + MAPPER GUESS (main's commission under the Confidence Rule, via Digital Products) ===`
- **Base:** Verbatim no-edit copy of `review/app94` (`a2bc51c`, blind-verified 9.6/9.6 FINISHED)
- **Model:** Gemini 4 Neon, Extra High

## Files modified (strictly inside `review/app101/**`)

1. `review/app101/1099-quarterly-tax-planner/index.html` (+232 / -27 lines):
   - **Item 1 (Estimator-page sample strip):** Made `#sampleBanner` visibility strictly state-driven (matching the `app97` suite banner fix pattern: guarded `fa33FrameCss` & `fa40-s1-css` `:not([hidden])` rules, strengthened `fa38-polish-css` Item 8 hide selectors, synced `data-fa-sample-off` in `render()`, added `fa46-shell-js` state-driven sync + `#clearSampleBtn` sync). Verified hidden after Clear sample, after Reload, over restored own data, and after Back to my data across Numbers / Income / Write-offs / Payments, and visible again when re-entering sample.
   - **Item 2 (What-If slider genuinely preview-only):** Added pure in-memory preview hook (`__wiPreviewProfit` / `window.__TAX.setPreviewProfit` / `isPreview`, ignored by CSV/print/ICS exports; zero core-calculation changes), reconciled `.fa4-side` children in `fa4-js` without detaching `#fa11Wi` (preserving focus & pointer capture during keyboard/mouse drags), guarded `rings()` confetti `localStorage` writes during preview, and rewrote 1099's `whatIf()` / `wiReset()` to preview directly without calling `setF('#profit', ...)`, `leaveSampleMode()`, or `saveState()`. Zero `localStorage.setItem` writes during or after drags in sample, mixed, and own states; label ("Nothing is saved.") and behaviour agree exactly.
   - **Item 3 (CSV mapper guess):** Passed `parsed.rows` to `defaultColMap()`, replaced raw substring matching (`'payer'.indexOf('pay') >= 0`) with whole-word/phrase matching, added column value-type profiling (`colTypeOk` rejecting non-numeric text columns like `Payer` for money fields and non-date columns for `Date`), prioritized required fields with non-duplicate column assignment, and added unambiguous data-type fallback for required `gross`/`date`. Disabled-until-valid guard untouched.
2. `review/app101/APP101-CHANGED-FILES.md` (this file).

All other files under `review/app101/` (including the LibreOffice-baked `SAMPLE.xlsx` and `BLANK.xlsx` workbooks, bonus PDFs, and Showcase `index.html`) remain byte-identical to `review/app94` (`a2bc51c`).
