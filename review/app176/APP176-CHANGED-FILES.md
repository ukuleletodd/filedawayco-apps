# APP176 Changed Files — Caregiver Medication Schedule (typography + workbook bake)

Base: verbatim copy of `review/app152/caregiver-medication-schedule` (`2f7ae482a6b38ce31b1608dd7addbbf55506961e`).
Scope: close the two mechanical gate failures from `MUSE-RESULT-2026-12-06-app152-caregiver-charm-blind.txt` plus two safe one-line named non-blockers.

## Modified / added files (strictly inside `review/app176/**`)

1. `review/app176/caregiver-medication-schedule/index.html`
   - Gate 1 (13px times at 360 / 390 / 412 / 1366):
     - `.cg-nextstrip .ns-txt`: raised phone base `font-size` from `12.5px` to `13px` (`line-height: 1.34`) so tray NEXT TO LOG dose time (`.tn` inside `.ns-txt`) computes to `13px` at all widths.
     - `.grp`: raised schedule group-header time ranges from `font:700 12px/1.3` to `font:700 13px/1.3` at all widths.
     - `.pg td.t` (and `.pg.dense td.t`): set explicit `font-size:13px` so print fridge-sheet time cells compute to `13px` (up from `12.53px`).
   - Named non-blockers (safe one-line edits):
     - Help `Download the blank CSV template` button: removed inline `style="display:inline;padding:0;min-height:0"` and broke onto its own line so it inherits the standard `44px` `.btn.link` tap height (`267.4 x 44px`).
     - Sample-to-own dialogs (`boundary()` and `commitImport()` when `hasUserData()` is false): ordered `Keep sample schedule...` first (`btn pri`) and `Replace sample schedule...` second to match the suite KEEP-default form.
   - Version string updated in `SHOP_CONFIG.version` to `v1 (app176 type+bake fix, 2026-12-06)`.
   - Zero logic changes; import-mapper first-paint placeholders untouched; zero `overflow-x:hidden` on `html` or `body`.

2. `review/app176/caregiver-medication-schedule/sw.js`
   - Bumped offline cache key from `cg152-caregiver-medication-schedule-v152a` to `cg176-caregiver-medication-schedule-v176a` (activate handler purges prior `cgNN-caregiver-medication-schedule-*` caches).

3. `review/app176/caregiver-medication-schedule/workbook/Caregiver-Medication-Schedule-BLANK.xlsx`
   - Gate 2 (§5 bake): freshly baked through headless LibreOffice Calc (`soffice.com`) and set `fullCalcOnLoad="1"` on `<calcPr>` in `xl/workbook.xml`.
   - Verified via ElementTree raw-XML inspection: 4 sheets (`Start Here`, `Medications`, `Daily Log`, `Household`), `activeTab="0"`, 160/160 formula cells on `Medications` (cols J–M) carry `<v>` elements (160 empty-string guard caches `<v></v>` on blank input rows), `0` missing `<v>` elements, `0` formula errors, `0` external links, `0` `FiledAway` strings.

4. `review/app176/caregiver-medication-schedule/workbook/Caregiver-Medication-Schedule-SAMPLE.xlsx`
   - Gate 2 (§5 bake): freshly baked through headless LibreOffice Calc (`soffice.com`) and set `fullCalcOnLoad="1"` on `<calcPr>` in `xl/workbook.xml`.
   - Verified via ElementTree raw-XML inspection: 4 sheets (`Start Here`, `Medications`, `Daily Log`, `Household`), `activeTab="1"`, 160/160 formula cells on `Medications` (cols J–M) carry `<v>` elements (25 populated sample-row cached values matching the app's Refills view to the exact day + 135 empty-string guard caches `<v></v>` on PRN/empty rows), `0` missing `<v>` elements, `0` formula errors, `0` external links, `0` `FiledAway` strings.

5. `review/app176/APP176-CHANGED-FILES.md`
   - This change manifest.

## Untouched companion files (byte-identical to `app152` `2f7ae48`)
- `manifest.webmanifest`, `apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`, `bonus/Medication-List-Import-Template.csv`, `bonus/Medication-Schedule-Log-Blank-Doctor-Visit-List.pdf`, `bonus/Medication-Schedule-Log-Blank-Fridge-Sheet.pdf`, `bonus/Medication-Schedule-Log-Start-Here.pdf`.
