# APP55 Changed Files: Caregiver Medication-Schedule Tool (new app)

- **Baseline**: `review/app55` = exact copy of `review/app48` (from origin/main `2389bba`), baseline commit `1df6a95` on local branch `grok-app55` in `D:\FiledAwayCo\wt-app55`.
- **Scope**: only `review/app55/**`. No edits to other review folders, no overflow-x:hidden on html/body, none of the banned commits.
- **Brand**: SEPARATE SHOP (not FiledAwayCo). Wordmark "Medication Schedule Log" with a placeholder byline; shop name and support email are placeholders until Todd picks a name.

## New
- `caregiver-medication-schedule/index.html`: single-file offline app (Today, Meds, Refills, Print, Help), built from src parts kept in `D:\FiledAwayCo\app55-work\src`.
- `caregiver-medication-schedule/manifest.webmanifest`, `sw.js` (cache `cg55-caregiver-medication-schedule-v55a`), icons (32, 180, 192, 512, maskable 192/512).
- `caregiver-medication-schedule/workbook/Caregiver-Medication-Schedule-SAMPLE.xlsx` and `-BLANK.xlsx` (LibreOffice-baked, 0 error cells; SAMPLE run-out dates match the app).
- `caregiver-medication-schedule/bonus/`: Start Here PDF, blank fridge sheet PDF, blank doctor-visit list PDF, medication-list import template CSV.
- `_shots/caregiver-medication-schedule.jpg`: Showcase thumbnail (880x550).

## Changed
- `index.html` (staging Showcase): new card `#caregiver-medication-schedule`, new "Caregiving 1" chip, counts 16 -> 17. The card says "Separate shop, not FiledAwayCo: shown here for review staging only". It must NOT go to the public FiledAwayCo storefront.
- `sw.js` (staging Showcase): cache name bumped to `fac-showcase-v55a`.
