# APP159 Changed Files — Gig Driver Pay & Mileage (FIX-20 Scoped Charm Fix)

- **Date:** 2026-12-06
- **Branch:** `neon-app159` (local commit only; not pushed)
- **Baseline:** No-edit copy of `review/app88/gig-driver-pay/` (`64a94d7`) at baseline commit `2e33d94`
- **Model / Effort used:** Gemini 4 Neon, Extra High (`gemini-4-neon-xhigh`, `--effort xhigh`)
- **Scope:** Strictly `review/app159/gig-driver-pay/index.html`, `review/app159/gig-driver-pay/sw.js`, and `review/app159/APP159-CHANGED-FILES.md`. Zero edits outside `review/app159/`.

## Changed Files

1. `review/app159/gig-driver-pay/index.html`
   - **FIX-20 (1) Compact `Needs attention` + 44px buttons + 1-line glovebox trust footer inside signboard on phone:**
     - Compacted `.gd-alert-strip` (`y=220..314`, `h=94px` vs `h=103px` before) and raised `.gd-alert-btn` (`Open Tax ›`, `Compare apps ›`) from `38px` to `44px` (`min-height: 44px; min-width: 44px`) on phone and desktop (equal-width row on phone; single horizontal row on desktop).
     - Raised `.gd-chip` to `min-height: 44px; min-width: 44px` so desktop empty-state filter chips (`All`, `This week`, `This month`, `Deadhead >25%`) also pass the `>=44px` tap target gate (`0` `<44px` taps across 390/1366 SAMPLE and EMPTY).
     - Added `#gdSignTrust` (`.gd-sign-trust`) inside `#gdHero` on phone (`<820px`, hidden at `>=820px` where `#gdTrustPlaque` sits directly below at `y=625..706`): inline highway-green shield SVG + `"Private in your glovebox — stays on this device"` (`11.05:1` WCAG AAA contrast, `y=784..814` on 390 SAMPLE and `y=632..662` on 390 EMPTY -> `trustFullyInVp=true` at 390 and 1366 in both SAMPLE and EMPTY).
     - Tightened mobile signboard vertical rhythm (`#gdHero` starts at `y=322`, `38.2%` of 844px vs `y=367` / `43.5%` before; full signboard including 3-up strip and trust footer ends at `y=816`, wholly inside `390x844`).
     - Raised signboard micro-labels (`.gd-odo-bay-hd`, `.gd-sign-cell .k`, `.gd-sign-cell .s`) to `>=11.1px` (`0` `<11px` text hits in viewport across all 4 viewports/states).
   - **FIX-20 (2) Exact AI disclosure + compact CSV modal guide padding:**
     - Added exact mandatory AI disclosure line in `Help` -> `About & support` (`#gdAiDisclosure`): `"This app was designed and built with help from AI tools and checked by a person."` (`aiExact=YES` in source and rendered Help DOM).
     - Trimmed `#gdImportModal` and `.fa-csv-help*` vertical padding/gaps/line-height while preserving verbatim lead text, all 4 headings, lock SVG, zero emojis, above-picker order, and post-import auto-collapse. On `390x844`, `modalH` dropped `1056px -> 837px` and `Choose CSV file` (`44px` tall) moved from `y=920..956` (off-screen) to `y=673..717` (`chooseCsvInVp844=true`; `Download blank CSV template` and `Paste CSV text` also sit inside `844px`).
   - **FIX-20 (3) `TRIP ODOMETER · THIS WEEK` + interstate route-shield cue:**
     - Replaced `"WEEKLY ODOMETER"` with an inline highway route-shield SVG (`.gd-route-shield`, zero micro-SVG text) + `"TRIP ODOMETER · THIS WEEK"` on a single crisp row beside `"76¢/MI IRS"` (`#gdOdoRateTag`), plus a highway-green top bar (`#6EA82F`) on `.gd-odo-bay` to differentiate clearly from `true-net-pay-system` (`app129`, lifetime vehicle odometer).
   - **Small open Muse leftovers + 2026-12-06 save-boundary standard folded in (same file):**
     - Save-boundary modal (`#gdSaveBoundaryModal`): `KEEP` (`Keep the sample week alongside my entry (default)`) is now first and pre-checked; `Replace` (`Replace the sample with my own data`) asks an explicit `confirm(...)` before clearing sample view (Muse app88 leftover #2 & 2026-12-06 standard).
     - Sample-mode CSV exports (`exportAllShiftsCSV`, `exportMileageCSV`): added `"Data Source"` column (`"SAMPLE (made-up)"` vs `"Own"`) and `"SAMPLE-"` filename prefix when exporting in sample mode (Muse app88 leftover #1).
     - Vehicle settings (`#sDriverName`): added one-line nudge `"Add your name for your printed IRS mileage record."` (Muse app88 leftover #4).
     - CSV column auto-mapper (`MAP_FIELDS` + `loadCsvText`): added camelCase splitting (`ShiftDate`, `TipsAmt`, `MilesDriven`, `DeadheadMi`, `HoursOnline`, `GasSpent`) plus `"earned"` / `"gross earnings"` and related synonyms (Muse app88 leftover #5).
   - **Preserved intact:** dated 2020–2026 IRS mileage lookup & citations (2027 TBD, pre-2020 custom), stoplight Quick Offer Check, Quick Block & Hours Fill, Print Preview modal & US Letter `@media print` stationery, all canonical sample figures to the cent (`$20.91/hr`, `$460.00`, `318.0 mi`, `$297.92`, `$310.58`, `$77.65`, `$27.65`), `overflow-x:clip` on `html`/`body`, shared FiledAwayCo header geometry, and Highway Mile-Marker Green (`#3C5E14`) motif.

2. `review/app159/gig-driver-pay/sw.js`
   - Bumped offline cache key `faa88-gig-driver-pay-v1` -> `faa159-gig-driver-pay-v1` (2026-12-06).

3. `review/app159/APP159-CHANGED-FILES.md`
   - This change manifest.
