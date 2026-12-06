# APP140 Changed Files — True Hourly Charm Fix (FIX-1)

- **Date:** 2026-12-06
- **Branch:** `neon-app140` (local commit only; not pushed)
- **Baseline:** `a06e57c` (`app140: baseline copy of review/app82/true-hourly (8463d22), no edits`)
- **Scope:** Strictly `review/app140/true-hourly/index.html`, `review/app140/true-hourly/sw.js`, and `review/app140/APP140-CHANGED-FILES.md`. All ported CSS/JS is inlined inside `review/app140/true-hourly/index.html` (zero references to `../shared` or any other `review/appN` folder).

## Modified Files

1. `review/app140/true-hourly/index.html`
   - **FIX-1 (1) Home CSV modal + `FA_CSV_HELP` + `app97` `#sampleBanner` guard:**
     - Ported `app95`'s `<style id="fa-csv-help-css">` with the 3-ID `#fa38ModalScrim#fa38ModalScrim#fa38ModalScrim:not([hidden])` visibility guard (beats the Home body hide rule so tapping `Import CSV / file` on Home opens a visible modal) and `#fa38ModalCard > p:first-of-type { margin-right: 52px }`.
     - Ported `app95`'s `<script id="fa-csv-help-js">` and inlined the exact indigo `true-hourly` config from `review/app95/shared/configs.json` (`#2E3B7A` / `#1B2040` / `0px` / `#EEF0F8`), wired `#faCsvHelpHost` in `openImportSheet()` and `W.FA_CSV_HELP.markImported(SLUG)` in `commitImportedRows()`.
     - Ported `app97`'s state-driven `#sampleBanner` visibility guard (`data-fa-sample-off` CSS selectors + `normalizeButtonRow()` sync + `#clearSampleBtn` refresh tick).
   - **FIX-1 (2) Phone chrome reduction (`72.7%` -> `40.0%`):**
     - Retired redundant `#arObjHero` (`95px`) in `fa33-identity-js` and CSS (`display: none !important`).
     - Hid the `"Tip-out and real shift pay"` subbar (`.fa46-subbar` / `#fa46Subbar`, `27px`) and the duplicate yellow `"Sample card"` bar (`.faa-samp`, `46px`) on Home (`html.faa-home`).
     - Added a zero-extra-height inline `SAMPLE` stamp pill (`.th-sample-pill`) in the Manila Punch Card `.fa31-k` kicker row when sample mode is active so sample state stays clearly labelled on the card itself.
     - Compacted mobile Home vertical spacing and `#thTrustRibbon` (`71px` -> `54px`) so the Manila Punch Card (`y=338`), full Honest Hour Split ruler (`bottom=736`), and trust strip (`y=280..334`) all sit completely inside `390x844` (and `1366x900`).
   - **FIX-1 (3) Exact AI disclosure + 44px tour summary:**
     - Added exact AI disclosure line (`This app was designed and built with help from AI tools and checked by a person.`) in `helpSheet()` (`#fa140AiNote`, placed visibly right above `#fa23Faq`) and in `FAQ_OWN['true-hourly']`.
     - Raised `#thSampleTour > summary` from `36px` to `min-height: 44px !important` (and `.th-tour-jumps button` from `38px` to `min-height: 44px !important`), achieving `0` tap targets `<44px` on screen one at 390 and 1366.
   - **Extra Item (`fa44-chip-counts` loop fix, `app110` `4a88c66` pattern):**
     - Replaced the click-to-measure `MutationObserver` loop (which fired 48 synthetic clicks and 240 DOM mutations per 3s idle on Shift Log) with direct read-only state computation (`logChipCounts()` / `syncLogChipCounts()` called from `renderLog()` and exposed on `window.__TH.syncLogChipCounts`), eliminating all synthetic clicks (`0`) and idle mutations (`0`) while keeping exact chip counts `(3)/(3)/(4)/(5)/(0)`.
   - **Folded-in Muse `app82` leftovers (small polish items in `index.html`):**
     - Leftover 1: Removed the delayed 260ms+650ms `countUp` rewind tween on `#faa .faa-hero .big` after one-line quick-add so the true hourly numeral lands immediately with no transient lower value.
     - Leftover 2: Added compact full-width `@media print` table rules for `#shiftPrintSheet .th-pp-tbl` (`width: 100%`, `table-layout: fixed`, compact print font/padding) so all 9 columns stay within viewport width (`0px` overflow at 390px print emulation, previously `190px` overflow) as well as US Letter portrait.
     - Leftover 3: Aligned the Bar sales input label (`Bar / alcohol sales ($)` -> `Bar sales ($)`) to match tip-out rule lines (`4% of bar sales`, `5% of bar sales`) and the dropdown option (`Bar sales`).

2. `review/app140/true-hourly/sw.js`
   - Bumped offline cache key from `faa25-true-hourly-dp20261205` to `faa25-true-hourly-dp20261206-app140`.

3. `review/app140/APP140-CHANGED-FILES.md`
   - This change manifest.

## Preserved Intact (Unchanged from `app82` Baseline)
- Full Design Pass 14 look: Manila Punch Card (`#F5E9CB`), Stamp Indigo (`#2E3B7A`), Unpaid Rust (`#9A3217`), Paid Pine (`#195B3E`), Thermal Receipt Tape, Honest Hour Split ruler, Punched Time-Card Wall, 2-column desktop layout, What-If read-only drawer, Live 1-Page Print Preview, Tip-Pool share bars, and shared FiledAwayCo header geometry (`34x34@14,15`, `h1@58,12`, `byline@58,36`, `tabRow@64,h48`).
- All calculations to the cent (`$24.00/hr`, `$30.00` paid, `$240.00` take-home, `$664.00`/`$24.59` 7-day, `$1,148.00`/`$24.69` print, `$587.00` paycheck, 3 sales-mode cases, `$468.00` tip pool `$195/$156/$117`, `$144/$36` bill split).
- Companion workbooks (`workbook/True-Hourly-SAMPLE.xlsx`, `True-Hourly-BLANK.xlsx`), bonus PDFs (`bonus/*.pdf`), icons, and `manifest.webmanifest` are byte-identical to `review/app82/true-hourly/`.
- `"100% free & private on this device"` wording kept as-is per job instructions (listed for Todd's confirmation under leftovers).
