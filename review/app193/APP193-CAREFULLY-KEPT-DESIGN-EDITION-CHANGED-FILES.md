# APP193 Changed Files — Carefully Kept (Caregiver Organizer — Design Edition)

Base: verbatim copy of `review/app176/caregiver-medication-schedule` (verified 9.6/9.6 build, `app176` left completely untouched).
Design source: `jobs/caregiver-organizer.dc.html` (with `jobs/support.js`).
Scope: build `app193` Design Edition under `review/app193/caregiver-medication-schedule/` without modifying `review/app176/**` or any of the five Batch 5 apps in `review/app193/**` (`debt-payoff-planner`, `language-immersion-fluency-desk`, `load-in`, `reading-library-bookclub-desk`, `true-hourly`, or `APP193-CHANGED-FILES.md`).

## Modified / added files (strictly inside `review/app193/caregiver-medication-schedule/**` plus this manifest)

1. `review/app193/caregiver-medication-schedule/index.html`
   - Design Edition visual transformation from `caregiver-organizer.dc.html`:
     - Very large Atkinson Hyperlegible body/UI/time typography (`18px` base, `24px` group headers, `23px–29px` medication names, `17.5px–19px` screen times) paired with Newsreader editorial wordmark (`Carefully Kept`).
     - Warm paper ground (`#F7F4EF`), elevated warm-white rounded cards (`#FFFDF9`, `#E4DED4` hairlines), sage green primary/taken palette (`#4F7A62` / `#3F6B54` / `#2F5340` / `#E5EEE7`), soft amber Next-to-log spotlight (`#F6EAD6` / `#6B4A12` / `#B07A24`), status always uses words plus a visual mark (never color alone).
     - Medications grouped by time of day (`Morning`, `Midday`, `Evening`, `Bedtime`) matching the 4-compartment tray wells, with big `60px+` `Mark as taken` buttons on both the Next-to-log spotlight card and every unlogged dose card, plus soft sage `Taken at ...` strips with `Undo`.
     - Labeled "Design Edition" in `<title>`, `<header>` badge, print sheet kickers, and Help -> About (`SHOP_CONFIG.version`).
   - Full `app176` functional floor preserved with zero regressions:
     - 3 a.m. live-clock tray behaviour (earliest unlogged dose first, `Not yet logged` + verbatim `ROUTE_LINE`).
     - All time strings `>= 13px` across all widths (`360/390/412/1366`) and emulated print media (`.pg td.t = 13.5px`, strict 1-page Letter fit `1050 <= 1050`).
     - `FA_CSV_HELP` import with review-sheet-first + exact-batch Undo (themed in sage).
     - Backup/restore byte-equal with KEEP-primary confirmation sheet and raw byte-equal post-restore Undo (verified immediate and after reload).
     - §6 KEEP default across sample-to-own, import, restore, and delete dialogs.
     - Safety surface preserved word-for-word (14/14 safety strings verified verbatim against `app176`).
     - Exact AI disclosure sentence verbatim once in Help: `"This app was designed and built with help from AI tools and checked by a person."`
     - Zero `"FiledAway"` strings anywhere.

2. `review/app193/caregiver-medication-schedule/sw.js`
   - Bumped offline cache key from `cg176-caregiver-medication-schedule-v176a` to `cg193-caregiver-medication-schedule-v193a`.

3. `review/app193/caregiver-medication-schedule/manifest.webmanifest`
   - Updated app name to `Carefully Kept · Medication Schedule Log (Design Edition)`, `short_name` to `Carefully Kept`, `background_color` `#F7F4EF`, `theme_color` `#4F7A62`.

4. Sage PWA & favicon PNGs (`icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png`)
   - Regenerated in Carefully Kept sage (`#4F7A62`) + warm paper (`#FFFDF9`) matching the header SVG mark.

5. `review/app193/APP193-CAREFULLY-KEPT-DESIGN-EDITION-CHANGED-FILES.md`
   - This change manifest.

## Untouched companion files (byte-identical to `app176`)
- `workbook/Caregiver-Medication-Schedule-BLANK.xlsx` (§5 baked: 160/160 `<v>` elements + `fullCalcOnLoad="1"`).
- `workbook/Caregiver-Medication-Schedule-SAMPLE.xlsx` (§5 baked: 160/160 `<v>` elements + `fullCalcOnLoad="1"`, sample days left 18/5/12/29/3/16 tying to app Refills).
- `bonus/Medication-List-Import-Template.csv`, `bonus/Medication-Schedule-Log-Blank-Doctor-Visit-List.pdf`, `bonus/Medication-Schedule-Log-Blank-Fridge-Sheet.pdf`, `bonus/Medication-Schedule-Log-Start-Here.pdf`.
